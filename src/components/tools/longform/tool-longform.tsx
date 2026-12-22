import Link from "next/link";
import { ComparisonTable, Faq } from "@/components/learn/content-blocks";
import { AdSlot } from "@/components/ads/ad-slot";
import { toolScreenshotPath } from "@/components/tools/tool-cover";
import { getTool, toolPath } from "@/config/tools";
import type { ToolGuide } from "@/content/tool-guides/types";

// Data-driven long-form guide shown under a tool. Content lives in src/content/tool-guides/<slug>.ts.
export function ToolLongform({ slug, guide }: { slug: string; guide: ToolGuide }) {
  const tool = getTool(slug);
  return (
    <article className="tool-longform ac-prose" id="guide">
      <p className="tool-longform-intro"><strong>Short answer:</strong> {guide.shortAnswer}</p>
      <figure className="tool-shot">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={toolScreenshotPath(slug)} alt={`${tool?.title ?? "Tool"} with a worked example filled in`} loading="lazy" decoding="async" />
        <figcaption>{guide.shotCaption}</figcaption>
      </figure>
      {guide.sections.map((section, index) => (
        <section className="ac-section" id={section.id} key={section.id}>
          <h2>{section.title}</h2>
          {section.paragraphs.map((text, i) => <p key={i}>{text}</p>)}
          {section.list ? <ul className="ac-checks">{section.list.map((item, i) => <li key={i}>{item}</li>)}</ul> : null}
          {section.table ? <ComparisonTable caption={section.table.caption} headers={section.table.headers} rows={section.table.rows} /> : null}
          {section.after?.map((text, i) => <p key={`a${i}`}>{text}</p>)}
          {index === 2 ? <AdSlot size="inline" id={`${slug}-inline`} /> : null}
        </section>
      ))}
      <section className="ac-section" id="faq"><h2>{tool?.title} FAQ</h2><Faq items={guide.faq} /></section>
      <section className="ac-section" id="related"><h2>Related free tools</h2>
        <ul className="ac-checks">{guide.related.map((r) => { const t = getTool(r); return t ? <li key={r}><Link href={toolPath(r)}>{t.title}</Link>: {t.summary}</li> : null; })}</ul>
      </section>
      <section className="ac-section" id="sources"><h2>Sources and update date</h2>
        <p>Facts on this page were checked on {guide.checked}. eBay changes its rules, so confirm anything that affects money on eBay&apos;s own pages. Worked examples are plain arithmetic using the stated inputs.</p>
        <ul className="ac-checks">{guide.sources.map((s) => <li key={s.url}><a href={s.url} rel="noopener noreferrer" target="_blank">{s.label}</a></li>)}</ul>
      </section>
    </article>
  );
}
