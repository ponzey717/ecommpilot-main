import type { Metadata } from "next";
import { PageShell } from "@/components/site/page-shell";
import { EbayFeeEstimator } from "@/components/tools/ep11-calculators";
import { AdSlot } from "@/components/ads/ad-slot";
import { ToolRail } from "@/components/tools/tool-rail";
import { EbayFeeCalculatorLongform } from "@/components/tools/longform/ebay-fee-calculator-longform";
import { ToolGuide } from "@/components/tools/tool-guide";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema, softwareApplicationSchema } from "@/lib/seo/schema";
import { buildMetadata } from "@/lib/seo/metadata";
import { toolImagePath } from "@/components/tools/tool-cover";
import { ToolPageIntro } from "@/components/tools/tool-page-intro";
import { toolSeo } from "@/config/tool-seo";

const path = "/free-tools/ebay-fee-calculator";

export const metadata: Metadata = buildMetadata({ title: toolSeo["ebay-fee-calculator"].title, description: toolSeo["ebay-fee-calculator"].description, path, image: toolImagePath("ebay-fee-calculator") });

export default function Page() {
  return (
    <PageShell darkHeader>
      <JsonLd
        data={[
          softwareApplicationSchema({
            name: "eBay Fee Estimator",
            description:
              "A free user-input tool for estimating eBay marketplace fees.",
            path,
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Free Tools", path: "/free-tools" },
            { name: "eBay Fee Estimator", path },
          ]),
        ]}
      />
      <ToolPageIntro title="eBay Fee Calculator" description="Estimate marketplace fees and seller payout using the assumptions for your market, category and account." />
      <section className="tool-page-body">
        <div className="site-container tool-layout"><div className="tool-main">
          <EbayFeeEstimator />
          <AdSlot size="banner" id="tool-under-result" />
          <ToolGuide slug="ebay-fee-calculator" />
          <EbayFeeCalculatorLongform />
        </div><ToolRail slug="ebay-fee-calculator" />
        </div>
      </section>
    </PageShell>
  );
}
