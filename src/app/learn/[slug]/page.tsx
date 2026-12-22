/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { Fragment } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/site/page-shell";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema, articleSchema } from "@/lib/seo/schema";
import { buildMetadata } from "@/lib/seo/metadata";
import { coverPath, coverSlugs } from "@/content/covers";
import { getPreviewAcademyGuide, getPublishedAcademyGuide, getPublishedAcademyGuides } from "@/lib/api/seller-academy";
import { ArticleToc } from "@/components/learn/article-toc";
import { ArticleDecisionCheck } from "@/components/learn/article-decision-check";
import { Callout, ComparisonTable, Faq, ProcessFlow } from "@/components/learn/content-blocks";
import { CoverArt } from "@/components/learn/cover-art";
import { QuickFeeCheck } from "@/components/home/quick-fee-check";
import { AdSlot } from "@/components/ads/ad-slot";
import { topicLabel } from "@/config/academy";

type Props = { params: Promise<{ slug: string }>; searchParams: Promise<{ preview?: string }> };
export const dynamic = "force-dynamic";

function displayDate(value: string): string {
  const date = new Date(value);
  return Number.isFinite(date.getTime()) ? new Intl.DateTimeFormat("en", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(date) : "DATE PENDING";
}

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { slug } = await params;
  const token = (await searchParams).preview;
  if (token) {
    const preview = await getPreviewAcademyGuide(slug, token);
    return buildMetadata({ title: preview?.title ?? "Article unavailable", path: `/learn/${slug}`, noIndex: true });
  }
  const guide = await getPublishedAcademyGuide(slug);
  if (!guide) return buildMetadata({ title: "Article unavailable", path: `/learn/${slug}`, noIndex: true });
  return buildMetadata({ title: guide.title, description: guide.description, path: `/learn/${slug}`, ...(coverSlugs.has(slug) ? { image: coverPath(slug) } : {}) });
}

export default async function GrowthGuidePage({ params, searchParams }: Props) {
  const { slug } = await params;
  const token = (await searchParams).preview;
  const guide = token ? await getPreviewAcademyGuide(slug, token) : await getPublishedAcademyGuide(slug);
  if (!guide) notFound();
  const path = `/learn/${guide.slug}`;
  const related = (await getPublishedAcademyGuides()).filter((item) => item.slug !== guide.slug).slice(0, 3);
  const entries = guide.sections.flatMap((section, index) => [{ id: `section-${index + 1}`, label: section.heading, level: 2 as const }, ...(section.subsections ?? []).map((subsection, subIndex) => ({ id: `section-${index + 1}-${subIndex + 1}`, label: subsection.heading, level: 3 as const }))]);
  return <PageShell darkHeader>
    {!token && <JsonLd data={[articleSchema({ headline: guide.title, description: guide.description, path, datePublished: guide.publicationAt ?? guide.datePublished ?? "", dateModified: guide.dateModified }), breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Seller Academy", path: "/learn" }, { name: guide.title, path }])]} />}
    <article id="article-top" className="ac-article">
      {token && <p className="site-container rounded-xl border border-amber-500 bg-amber-50 p-4 font-bold text-amber-950">Private editorial preview. This article is not public.</p>}
      <header className="ac-article-hero">
        <div className="site-container ac-article-hero-grid">
          <div>
            <nav aria-label="Breadcrumb" className="ac-crumbs"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/learn">Seller Academy</Link><span aria-hidden="true">/</span><span>{topicLabel(guide.topic)}</span></nav>
            <span className="ac-tag ac-tag-dark">{topicLabel(guide.topic)}</span>
            <h1>{guide.title}</h1>
            <p className="ac-article-lead">{guide.lead}</p>
            <p className="ac-article-meta">{guide.readingMinutes} min read · Updated {displayDate(guide.dateModified)} · {guide.region}</p>
          </div>
          <CoverArt topic={guide.topic} slug={guide.slug} className="ac-article-cover" title={guide.title} />
        </div>
      </header>
      <div className="site-container ac-article-layout" id="guide-start">
        <ArticleToc entries={entries} />
        <div className="ac-prose min-w-0">
          <div className="ac-short"><strong>Short answer</strong><p>{guide.introSummary ?? guide.lead}</p></div>
          {guide.sections.map((section, index) => <Fragment key={section.heading}><section id={`section-${index + 1}`} className="ac-section">
            <h2>{section.heading.replace(/^\d+\.\s*/, "")}</h2>
            {/frequently asked questions/i.test(section.heading) ? <Faq items={section.paragraphs.map((paragraph) => {
              const at = paragraph.indexOf("?");
              return at > 0 ? { question: paragraph.slice(0, at + 1), answer: paragraph.slice(at + 1).trim() } : { question: paragraph, answer: "Review the source notes and the preceding sections for the relevant evidence." };
            })} /> : section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {section.subsections?.map((subsection, subIndex) => <div key={subsection.heading}><h3 id={`section-${index + 1}-${subIndex + 1}`}>{subsection.heading}</h3>{subsection.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>)}
            {section.table ? <ComparisonTable caption={section.table.caption} headers={section.table.headers} rows={section.table.rows} /> : null}
            {section.figure ? <figure className="tool-shot"><img src={section.figure.src} alt={section.figure.alt} loading="lazy" decoding="async" /><figcaption>{section.figure.caption}</figcaption></figure> : null}
            {section.widget === "fee-check" ? <div className="ac-widget"><p className="ac-widget-title">Try it with your numbers</p><QuickFeeCheck /></div> : null}
            {section.bullets ? <ul className="ac-checks">{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul> : null}
          </section>{index === 1 ? <AdSlot size="inline" id="article-in-content" /> : null}{index === 2 ? <ArticleDecisionCheck topic={guide.topic} title={guide.decisionCheckTitle} checks={guide.decisionChecks} /> : null}</Fragment>)}
          <ProcessFlow title={guide.processFlowTitle ?? `${topicLabel(guide.topic)} steps`} stages={guide.processFlow} />
          <Callout kind="warning" title="Check the date">Fees, prices and rules change. Check the official eBay page for your market before you act.</Callout>
          {guide.sources.length > 0 ? <section className="ac-sources"><h2>Sources</h2><ul>{guide.sources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noopener noreferrer">{source.label}</a><small> checked {source.checkedAt}</small></li>)}</ul></section> : null}
          <AdSlot size="banner" id="article-end" />
        </div>
        <aside className="ac-rail" aria-label="Tools and related guides">
          <div className="ac-rail-cta"><strong>Check your numbers</strong><p>Work out what you keep from a sale.</p><Link href="/free-tools/ebay-fee-calculator" className="button button-cyan">Open fee calculator</Link></div>
          {guide.tools.length > 0 ? <div className="ac-rail-block"><h2>Tools for this guide</h2><ul>{guide.tools.map((tool) => <li key={tool.href}><Link href={tool.href}>{tool.label}</Link></li>)}</ul></div> : null}
          <AdSlot size="rectangle" id="article-rail-top" />
          {related.length > 0 ? <div className="ac-rail-block"><h2>Related guides</h2><ul className="ac-rail-related">{related.map((item) => <li key={item.slug}><Link href={`/learn/${item.slug}`}><CoverArt topic={item.topic} slug={item.slug} className="ac-rail-thumb" /><span><b>{item.title}</b><small>{item.readingMinutes} min read</small></span></Link></li>)}</ul></div> : null}
          <AdSlot size="tall" id="article-rail-sticky" />
        </aside>
      </div>
    </article>
  </PageShell>;
}
