import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdvancedCalculator } from "@/components/tools/advanced-calculator";
import { HtmlCleaner } from "@/components/tools/html-cleaner";
import { DropshipProfitCalculator } from "@/components/tools/dropship-profit-calculator";
import { ReturnCostCalculator } from "@/components/tools/return-cost-calculator";
import { ImageResizer } from "@/components/tools/image-resizer";
import { PageShell } from "@/components/site/page-shell";
import { ToolPageIntro } from "@/components/tools/tool-page-intro";
import { AdSlot } from "@/components/ads/ad-slot";
import { ToolRail } from "@/components/tools/tool-rail";
import { ToolGuide } from "@/components/tools/tool-guide";
import { ToolLongform } from "@/components/tools/longform/tool-longform";
import { toolGuides } from "@/content/tool-guides";

import { JsonLd } from "@/components/seo/json-ld";
import { getLiveTool, newToolSlugs, toolPath } from "@/config/tools";
import { toolSeo } from "@/config/tool-seo";
import { buildMetadata } from "@/lib/seo/metadata";
import { toolImagePath } from "@/components/tools/tool-cover";
import { breadcrumbSchema, softwareApplicationSchema } from "@/lib/seo/schema";

type Props = { params: Promise<{ slug: string }> };
// Rendered per request so a scheduled tool appears as soon as its publishAt date passes.
export const dynamic = "force-dynamic";
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const tool = getLiveTool(slug);
  if (!tool || !newToolSlugs.includes(slug)) return {};
  return buildMetadata({ title: toolSeo[slug].title, description: toolSeo[slug].description, path: toolPath(slug), image: toolImagePath(slug) });
}

export default async function ToolPage({ params }: Props) {
  const { slug } = await params;
  const tool = getLiveTool(slug);
  if (!tool || !newToolSlugs.includes(slug)) notFound();
  const path = toolPath(slug);
  return <PageShell darkHeader>
    <JsonLd data={[softwareApplicationSchema({ name: tool.title, description: tool.summary, path }), breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Free Tools", path: "/free-tools" }, { name: tool.title, path }])]} />
    <ToolPageIntro title={tool.title} description={tool.summary} />
    <section className="tool-page-body"><div className="site-container tool-layout"><div className="tool-main">
      {slug === "ebay-dropshipping-profit-calculator" ? <DropshipProfitCalculator /> : slug === "ebay-return-cost-calculator" ? <ReturnCostCalculator /> : slug === "ebay-image-resizer" ? <ImageResizer /> : slug === "ebay-html-description-cleaner" ? <HtmlCleaner /> : <AdvancedCalculator slug={slug as Parameters<typeof AdvancedCalculator>[0]["slug"]} />}
      <AdSlot size="banner" id="tool-under-result" />
      <ToolGuide slug={slug} />
      {toolGuides[slug] ? <ToolLongform slug={slug} guide={toolGuides[slug]} /> : null}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-[20px] bg-[#0b2a5c] p-6 text-white"><p className="max-w-2xl text-sm leading-6">Use the tool with your own evidence, then explore current Winning Products for your market.</p><Link href="/winning-products" className="button button-primary">Browse Winning Products</Link></div>
    </div><ToolRail slug={slug} /></div></section>
  </PageShell>;
}
