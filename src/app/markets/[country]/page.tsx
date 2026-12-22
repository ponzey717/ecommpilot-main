import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/site/page-hero";
import { PageShell } from "@/components/site/page-shell";
import { countries, getCountry } from "@/config/countries";
import { getPublishedAcademyGuides } from "@/lib/api/seller-academy";
import { buildMetadata } from "@/lib/seo/metadata";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ country: string }> };

export function generateStaticParams() {
  return countries.map((c) => ({ country: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const country = getCountry((await params).country);
  if (!country) return buildMetadata({ title: "Not found", noIndex: true });
  return buildMetadata({
    title: `eBay Seller Tools for ${country.name}`,
    description: `Free eBay seller tools and plain guides for ${country.site}: fees, profit, shipping and how to sell. Checked against eBay's own ${country.name} pages.`,
    path: `/markets/${country.slug}`,
  });
}

export default async function CountryPage({ params }: Props) {
  const country = getCountry((await params).country);
  if (!country) notFound();
  const live = await getPublishedAcademyGuides();
  const guides = country.guideSlugs.map((s) => live.find((g) => g.slug === s)).filter((g): g is NonNullable<typeof g> => Boolean(g));
  return (
    <PageShell darkHeader>
      <PageHero eyebrow={country.site} title={`eBay seller tools for ${country.name}`} description={country.intro} />
      <section className="py-14 md:py-18">
        <div className="site-container">
          <nav aria-label="Choose your eBay site" className="mb-10 flex flex-wrap gap-3">
            {countries.map((c) => (
              <Link key={c.slug} href={`/markets/${c.slug}`} className={c.slug === country.slug ? "button button-primary" : "button button-ghost"} aria-current={c.slug === country.slug ? "page" : undefined}>
                <span className={`fi ${c.flag}`} aria-hidden="true" /> {c.name}
              </Link>
            ))}
          </nav>
          <h2 className="text-2xl font-extrabold text-[var(--navy)]">Free tools</h2>
          <ul className="mt-4 grid gap-3 md:grid-cols-3">
            {country.calculator ? (
              <li><Link className="feature-card" href="/free-tools/ebay-fee-calculator"><h3 className="font-extrabold">eBay fee calculator</h3><p className="mt-2 text-sm">Pick {country.slug.toUpperCase()} inside the tool to use this market&apos;s rules.</p></Link></li>
            ) : null}
            <li><Link className="feature-card" href="/free-tools/profit-margin-calculator"><h3 className="font-extrabold">eBay profit calculator</h3><p className="mt-2 text-sm">Enter your own fee rate and costs.</p></Link></li>
            <li><Link className="feature-card" href="/free-tools/ebay-break-even-calculator"><h3 className="font-extrabold">Break-even price calculator</h3><p className="mt-2 text-sm">Find the lowest price that still pays you.</p></Link></li>
          </ul>
          <h2 className="mt-12 text-2xl font-extrabold text-[var(--navy)]">Guides for {country.name}</h2>
          {guides.length > 0 ? (
            <ul className="mt-4 grid gap-3 md:grid-cols-2">
              {guides.map((g) => (
                <li key={g.slug}><Link className="feature-card" href={`/learn/${g.slug}`}><h3 className="font-extrabold">{g.title}</h3><p className="mt-2 text-sm">{g.description}</p></Link></li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-sm">The first {country.name} guides go live soon. The tools above already work.</p>
          )}
          <p className="mt-10 text-sm text-[var(--muted)]">Browse researched products for this market in <Link className="underline" href={`/winning-products/${country.slug}`}>Winning Products</Link>.</p>
        </div>
      </section>
    </PageShell>
  );
}
