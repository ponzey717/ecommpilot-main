import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/site/page-shell";
import { CoverArt } from "@/components/learn/cover-art";
import { AdSlot } from "@/components/ads/ad-slot";
import { academyTopics, topicLabel } from "@/config/academy";
import { liveTools, toolPath } from "@/config/tools";
import { buildMetadata } from "@/lib/seo/metadata";
import { getPublishedAcademyGuides } from "@/lib/api/seller-academy";
import type { AcademyTopic } from "@/content/growth-guides";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildMetadata({
  title: "eBay Seller Academy | Plain Guides for eBay Sellers",
  description: "Plain, step-by-step eBay seller guides: fees, finding products, suppliers, listings and fixing common problems.",
  path: "/learn",
});

type Props = { searchParams: Promise<{ q?: string; topic?: string }> };

const path = [
  { step: "Know your fees", text: "See what eBay takes from each sale.", href: "/free-tools/ebay-fee-calculator" },
  { step: "Check your profit", text: "Work out margin and return.", href: "/free-tools/profit-margin-calculator" },
  { step: "Find a product", text: "Browse researched products.", href: "/winning-products" },
  { step: "Write the title", text: "Stay inside the 80-character limit.", href: "/free-tools/title-length-checker" },
] as const;

export default async function LearnPage({ searchParams }: Props) {
  const { q = "", topic = "" } = await searchParams;
  const guides = await getPublishedAcademyGuides();
  const query = q.trim().toLowerCase().slice(0, 80);
  const activeTopic = academyTopics.find((item) => item.topic === topic)?.topic;
  const filtered = guides.filter((guide) => (!activeTopic || guide.topic === activeTopic) && (!query || `${guide.title} ${guide.description}`.toLowerCase().includes(query)));
  const filtering = Boolean(query || activeTopic);
  const featured = !filtering ? filtered[0] : undefined;
  const list = featured ? filtered.slice(1) : filtered;
  const count = (t: AcademyTopic) => guides.filter((guide) => guide.topic === t).length;

  return (
    <PageShell darkHeader>
      <section className="ac-hero">
        <div className="site-container ac-hero-inner">
          <div>
            <h1>Learn to sell on eBay, one clear step at a time.</h1>
            <p>Fees, finding products, suppliers, listings and fixes for common seller problems. Written in plain words.</p>
            <form action="/learn" method="get" role="search" className="ac-search">
              <label htmlFor="academy-q" className="sr-only">Search guides</label>
              <input id="academy-q" name="q" type="search" defaultValue={q} placeholder="Search: fees, returns, titles…" maxLength={80} />
              <button type="submit" className="button button-cyan">Search</button>
            </form>
          </div>
          <ul className="ac-hero-stats" aria-label="What you will find">
            {guides.length > 0 ? <li><b>{guides.length}</b><span>{guides.length === 1 ? "guide" : "guides"}</span></li> : null}
            <li><b>{liveTools().length}</b><span>free tools</span></li>
            <li><b>US · UK · AU</b><span>eBay markets</span></li>
          </ul>
        </div>
      </section>

      <nav className="ac-topics" aria-label="Guide topics">
        <div className="site-container ac-topics-row">
          <Link href="/learn" className={!activeTopic ? "is-active" : undefined} aria-current={!activeTopic ? "page" : undefined}>All guides</Link>
          {academyTopics.map((item) => (
            <Link key={item.topic} href={`/learn?topic=${encodeURIComponent(item.topic)}`} className={activeTopic === item.topic ? "is-active" : undefined} aria-current={activeTopic === item.topic ? "page" : undefined}>
              {item.label}{count(item.topic) > 0 ? <i>{count(item.topic)}</i> : null}
            </Link>
          ))}
        </div>
      </nav>

      <section className="ac-library">
        <div className="site-container ac-library-grid">
          <div className="ac-library-main">
            {filtering ? <h2 className="ac-section-title">{filtered.length} {filtered.length === 1 ? "guide" : "guides"}{activeTopic ? ` in ${topicLabel(activeTopic)}` : ""}{query ? ` for “${q.trim().slice(0, 80)}”` : ""}</h2> : null}

            {featured ? (
              <Link href={`/learn/${featured.slug}`} className="ac-featured">
                <CoverArt topic={featured.topic} slug={featured.slug} className="ac-featured-art" />
                <div>
                  <span className="ac-tag">{topicLabel(featured.topic)}</span>
                  <h2>{featured.title}</h2>
                  <p>{featured.description}</p>
                  <span className="ac-meta">{featured.readingMinutes} min read</span>
                </div>
              </Link>
            ) : null}

            {list.length > 0 ? (
              <div className="ac-cards">
                {list.map((guide) => (
                  <Link key={guide.slug} href={`/learn/${guide.slug}`} className="ac-card">
                    <CoverArt topic={guide.topic} slug={guide.slug} className="ac-card-art" />
                    <div className="ac-card-body">
                      <span className="ac-tag">{topicLabel(guide.topic)}</span>
                      <h3>{guide.title}</h3>
                      <p>{guide.description}</p>
                      <span className="ac-meta">{guide.readingMinutes} min read</span>
                    </div>
                  </Link>
                ))}
              </div>
            ) : filtering ? (
              <p className="ac-empty"><strong>No guides match.</strong> Try another word, or <Link href="/learn">see all guides</Link>.</p>
            ) : guides.length === 0 ? (
              <div className="ac-empty ac-empty-first">
                <h2>The first guides are being written.</h2>
                <p>Each guide is checked against eBay&apos;s own pages before it goes live. Until then, the free tools already work.</p>
              </div>
            ) : null}

            <AdSlot size="banner" id="academy-home-banner" />

            <section className="ac-path" aria-labelledby="path-title">
              <h2 id="path-title" className="ac-section-title">New to eBay selling? Follow this path.</h2>
              <ol>
                {path.map((item, index) => (
                  <li key={item.href}>
                    <Link href={item.href}>
                      <span className="ac-path-num" aria-hidden="true">{index + 1}</span>
                      <span><b>{item.step}</b><small>{item.text}</small></span>
                    </Link>
                  </li>
                ))}
              </ol>
            </section>
          </div>

          <aside className="ac-library-side" aria-label="Tools and ads">
            <div className="ac-side-tools">
              <h2>Free tools</h2>
              <ul>
                {liveTools().slice(0, 6).map((tool) => (
                  <li key={tool.slug}><Link href={toolPath(tool.slug)}><span aria-hidden="true">{tool.icon}</span>{tool.title}</Link></li>
                ))}
              </ul>
              <Link href="/free-tools" className="ac-side-all">All free tools</Link>
            </div>
            <AdSlot size="rectangle" id="academy-home-side" />
          </aside>
        </div>
      </section>
    </PageShell>
  );
}
