import type { AcademyTopic } from "@/content/growth-guides";
import type { ToolCategory } from "@/config/tools";
import { CoverArt } from "@/components/learn/cover-art";

const topicFor: Record<ToolCategory, AcademyTopic> = {
  "Profit & Fees": "Fees",
  "Pricing & Offers": "Economics",
  Shipping: "Operations",
  "Product Demand": "Research",
  "Listings & Images": "Listings",
};

// Featured image for a tool: eBay seller scene plus the tool name.
export function ToolCover({ category, title, className = "" }: { category: ToolCategory; title: string; className?: string }) {
  return (
    <div className={`tool-cover ${className}`}>
      <CoverArt topic={topicFor[category]} className="tool-cover-art" title={`${title} featured image`} />
      <span className="tool-cover-name">{title.replace(/^eBay /, "")}</span>
    </div>
  );
}
