import "server-only";
import mysql, { type Pool } from "mysql2/promise";
import nodemailer from "nodemailer";
import { siteConfig } from "@/config/site";
import { createToken, type TokenPurpose } from "./core";

type Config = {
  secret: string;
  db: { host: string; user: string; password: string; database: string; port: number };
  smtp: { host: string; port: number; user: string; password: string; from: string };
};

export function newsletterConfig(): Config | null {
  const env = process.env;
  const secret = env.NEWSLETTER_SECRET;
  const { NEWSLETTER_DB_USER: user, NEWSLETTER_DB_PASSWORD: password, NEWSLETTER_DB_NAME: database } = env;
  const { NEWSLETTER_SMTP_USER: smtpUser, NEWSLETTER_SMTP_PASSWORD: smtpPassword } = env;
  if (!secret || secret.length < 32 || !user || !password || !database || !smtpUser || !smtpPassword) return null;
  return {
    secret,
    db: { host: env.NEWSLETTER_DB_HOST || "127.0.0.1", port: Number(env.NEWSLETTER_DB_PORT) || 3306, user, password, database },
    smtp: {
      host: env.NEWSLETTER_SMTP_HOST || "smtp.hostinger.com",
      port: Number(env.NEWSLETTER_SMTP_PORT) || 465,
      user: smtpUser,
      password: smtpPassword,
      from: env.NEWSLETTER_FROM || `eCommPilot <${smtpUser}>`,
    },
  };
}

let pool: Pool | undefined;
let ready: Promise<void> | undefined;

async function db(config: Config) {
  pool ??= mysql.createPool({ ...config.db, waitForConnections: true, connectionLimit: 3, connectTimeout: 8000 });
  ready ??= pool.query(
    `CREATE TABLE IF NOT EXISTS newsletter_subscribers (
      email VARCHAR(254) NOT NULL PRIMARY KEY,
      status ENUM('pending','confirmed','unsubscribed') NOT NULL DEFAULT 'pending',
      created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      confirmed_at DATETIME NULL,
      unsubscribed_at DATETIME NULL,
      last_confirmation_sent_at DATETIME NULL
    ) CHARACTER SET utf8mb4`,
  ).then(() => undefined).catch((error) => { ready = undefined; throw error; });
  await ready;
  return pool;
}

export function tokenUrl(config: Config, action: TokenPurpose, email: string) {
  const token = createToken(config.secret, action, email);
  return `${siteConfig.url}/api/newsletter/${action}?token=${encodeURIComponent(token)}`;
}

/** Records a pending signup and sends the confirmation email. Resends are limited to one per 10 minutes. */
export async function startSubscription(config: Config, email: string) {
  const pool = await db(config);
  const [rows] = await pool.query("SELECT status, last_confirmation_sent_at, (last_confirmation_sent_at > NOW() - INTERVAL 10 MINUTE) AS recent FROM newsletter_subscribers WHERE email = ?", [email]);
  const existing = (rows as { status: string; recent: number | null }[])[0];
  if (existing?.status === "confirmed") return; // do not reveal or re-mail an existing subscriber
  if (existing?.recent) return;
  await pool.query(
    `INSERT INTO newsletter_subscribers (email, status, last_confirmation_sent_at) VALUES (?, 'pending', NOW())
     ON DUPLICATE KEY UPDATE status = 'pending', last_confirmation_sent_at = NOW()`,
    [email],
  );
  const link = tokenUrl(config, "confirm", email);
  const transport = nodemailer.createTransport({ host: config.smtp.host, port: config.smtp.port, secure: config.smtp.port === 465, auth: { user: config.smtp.user, pass: config.smtp.password } });
  await transport.sendMail({
    from: config.smtp.from,
    to: email,
    subject: "Confirm your eCommPilot newsletter signup",
    text: `Please confirm that you want the eCommPilot newsletter (weekly eBay fee changes and seller tips).\n\nConfirm: ${link}\n\nIf you did not ask for this, ignore this email and you will not be added. The link works for 3 days.\n\neCommPilot is not affiliated with eBay Inc.`,
  });
}

export async function setStatus(config: Config, email: string, status: "confirmed" | "unsubscribed") {
  const pool = await db(config);
  const column = status === "confirmed" ? "confirmed_at" : "unsubscribed_at";
  const [result] = await pool.query(`UPDATE newsletter_subscribers SET status = ?, ${column} = NOW() WHERE email = ?`, [status, email]);
  return (result as { affectedRows: number }).affectedRows > 0;
}
