import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/site/page-hero";
import { PageShell } from "@/components/site/page-shell";
import { routes } from "@/config/routes";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildMetadata({ title: "Newsletter", description: "eCommPilot newsletter signup status.", path: "/newsletter", noIndex: true });

const messages: Record<string, [string, string]> = {
  confirmed: ["You are subscribed.", "Thanks. You will get the weekly eBay fee changes and seller tips. Every email has an unsubscribe link."],
  unsubscribed: ["You are unsubscribed.", "We will not email you again. You can sign up again at any time from the footer of any page."],
  invalid: ["That link did not work.", "It may be expired or already used. Sign up again from the footer and we will send a fresh link."],
  unavailable: ["Something went wrong.", "Please try again in a few minutes."],
};

export default async function NewsletterPage({ searchParams }: { searchParams: Promise<{ state?: string }> }) {
  const { state } = await searchParams;
  const [title, text] = messages[state ?? ""] ?? messages.invalid;
  return (
    <PageShell darkHeader>
      <PageHero eyebrow="Newsletter" title={title} description={text} />
      <section className="py-14"><div className="site-container"><Link href={routes.freeTools} className="button button-primary">Explore Free Tools</Link></div></section>
    </PageShell>
  );
}
