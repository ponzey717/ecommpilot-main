import Link from "next/link";
import { getTool, toolPath, liveTools } from "@/config/tools";
import { AdSlot } from "@/components/ads/ad-slot";

// Right column for tool pages: related tools, a guides link, and ad space (off until ads are enabled).
export function ToolRail({ slug }: { slug: string }) {
  const live = liveTools();
  const tool = getTool(slug);
  const related = (tool?.related ?? []).flatMap((item) => live.filter((t) => t.slug === item));
  const others = live.filter((item) => item.slug !== slug && !related.some((r) => r.slug === item.slug)).slice(0, 3);
  const list = [...related, ...others].slice(0, 5);
  return (
    <aside className="tool-rail" aria-label="Related tools and guides">
      <AdSlot size="rectangle" id="tool-rail-top" />
      <div className="ac-rail-block">
        <h2>More free tools</h2>
        <ul>{list.map((item) => <li key={item.slug}><Link href={toolPath(item.slug)}>{item.title}</Link></li>)}</ul>
      </div>
      <div className="ac-rail-cta"><strong>New to eBay selling?</strong><p>Read plain guides on fees, listings and suppliers.</p><Link href="/learn" className="button button-cyan">Open Seller Academy</Link></div>
      <AdSlot size="tall" id="tool-rail-sticky" />
    </aside>
  );
}
