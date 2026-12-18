# Environment Configuration

Copy `.env.example` to `.env.local` for local-only values.

```bash
cp .env.example .env.local
```

Never commit `.env.local` or production secrets.

## Variables

### NEXT_PUBLIC_SITE_URL

Public website URL.

Production:

```text
https://ecommpilot.net
```

### NEXT_PUBLIC_APP_URL

Authenticated app URL.

Production:

```text
https://app.ecommpilot.net
```

### ECOMMPILOT_API_BASE_URL

Server-side base URL for the allowlisted public catalog API.

Production:

```text
https://app.ecommpilot.net
```

The V1 public catalog endpoints are deliberately anonymous and field-allowlisted. Do not add app session cookies, bearer tokens or database credentials to these public reads.

### ECOMMPILOT_PUBLIC_IMAGE_HOSTS

Comma-separated hostnames that are allowed to render approved public product images.

Example:

```text
media.ecommpilot.net,project-storage.example.com
```

Rules:

- hostnames only; do not include `https://` or a path;
- images still require an approved `listing_builder_images.hosted_url` from the app publication pipeline;
- source/supplier image URLs are not automatically trusted;
- the public site accepts HTTPS only;
- configure the actual production storage/CDN host before launch;
- rebuild the public site after changing this variable because Next.js remote-image configuration is created at build time.

If the variable is blank, the safe default is only `media.ecommpilot.net`.

### ECOMMPILOT_PUBLIC_INDEXING_ENABLED

Fail-closed search-engine indexing switch.

Local and staging:

```text
ECOMMPILOT_PUBLIC_INDEXING_ENABLED=false
```

Approved production launch only:

```text
ECOMMPILOT_PUBLIC_INDEXING_ENABLED=true
```

When it is not exactly `true`:

- metadata emits noindex/nofollow;
- `robots.txt` disallows the entire site;
- the public website can still be tested normally by humans.

Enable this only after the production domain, redirects, sitemap, public API connection and launch checklist are approved. Then rebuild/redeploy the public site so the production metadata and robots output are generated with indexing enabled.

### GOOGLE_SITE_VERIFICATION

Optional Google Search Console meta verification value.

Add only the verification token value, not full HTML.

### NEXT_PUBLIC_GA_MEASUREMENT_ID

Optional analytics measurement ID after analytics is approved.

## Deployment

Production values should be stored in the hosting platform's environment/secret manager.

Do not commit:

- passwords;
- OAuth client secrets;
- database service-role keys;
- payment keys;
- supplier API secrets;
- eBay production secrets.

### Newsletter (all server-side, never `NEXT_PUBLIC_`)

The footer signup stores subscribers in a Hostinger MySQL database (table is created
on first use) and sends the confirmation email from a Hostinger mailbox. Without these
variables the form answers "unavailable" and nothing is stored.

| Variable | Meaning |
| --- | --- |
| `NEWSLETTER_SECRET` | 32+ random characters used to sign confirm and unsubscribe links |
| `NEWSLETTER_DB_USER`, `NEWSLETTER_DB_PASSWORD`, `NEWSLETTER_DB_NAME` | MySQL credentials. Host defaults to `127.0.0.1`, port `3306` |
| `NEWSLETTER_SMTP_USER`, `NEWSLETTER_SMTP_PASSWORD` | Mailbox login. Host defaults to `smtp.hostinger.com`, port `465` |
| `NEWSLETTER_FROM` | Optional sender, default `eCommPilot <mailbox>` |
