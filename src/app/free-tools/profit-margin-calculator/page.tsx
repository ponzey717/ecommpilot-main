import type { Metadata } from "next";
import { PageShell } from "@/components/site/page-shell";
import { ProfitMarginCalculator } from "@/components/tools/ep11-calculators";
import { AdSlot } from "@/components/ads/ad-slot";
import { ToolRail } from "@/components/tools/tool-rail";
import { ToolGuide } from "@/components/tools/tool-guide";
import { ToolLongform } from "@/components/tools/longform/tool-longform";
import { toolGuides } from "@/content/tool-guides";

import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema, softwareApplicationSchema } from "@/lib/seo/schema";
import { buildMetadata } from "@/lib/seo/metadata";
import { toolImagePath } from "@/components/tools/tool-cover";
import { ToolPageIntro } from "@/components/tools/tool-page-intro";
import { toolSeo } from "@/config/tool-seo";

const path = "/free-tools/profit-margin-calculator";

export const metadata: Metadata = buildMetadata({ title: toolSeo["profit-margin-calculator"].title, description: toolSeo["profit-margin-calculator"].description, path, image: toolImagePath("profit-margin-calculator") });

export default function Page() {
  return (
    <PageShell darkHeader>
      <JsonLd
        data={[
          softwareApplicationSchema({
            name: "eBay Profit Margin Calculator",
            description:
              "A free calculator for estimating eBay selling margin from user-entered costs and fees.",
            path,
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Free Tools", path: "/free-tools" },
            { name: "Profit Margin Calculator", path },
          ]),
        ]}
      />
      <ToolPageIntro title="eBay Profit Calculator" description="Estimate net profit, margin, ROI and break-even price from your own costs and fee assumptions." />
      <section className="tool-page-body">
        <div className="site-container tool-layout"><div className="tool-main">
          <ProfitMarginCalculator />
          <AdSlot size="banner" id="tool-under-result" />
          <ToolGuide slug="profit-margin-calculator" />
          <ToolLongform slug="profit-margin-calculator" guide={toolGuides["profit-margin-calculator"]} />
        </div><ToolRail slug="profit-margin-calculator" />
        </div>
      </section>
    </PageShell>
  );
}
