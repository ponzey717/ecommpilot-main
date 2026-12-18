// Reserved ad space. Renders nothing until ads are switched on, so no empty boxes show today.
// Turn on later with ECOMMPILOT_ADS_ENABLED=true. The ad code itself must load only after the cookie choice allows it.
export type AdSize = "rectangle" | "tall" | "inline" | "banner";

const sizes: Record<AdSize, string> = {
  rectangle: "300x250",
  tall: "300x600",
  inline: "336x280",
  banner: "728x90",
};

export function AdSlot({ size, id }: { size: AdSize; id: string }) {
  if (process.env.ECOMMPILOT_ADS_ENABLED !== "true") return null;
  return (
    <aside className={`ad-slot ad-slot-${size}`} aria-label="Advertisement" data-ad-slot={id} data-ad-size={sizes[size]}>
      <span className="ad-slot-label">Advertisement</span>
      <div className="ad-slot-frame" />
    </aside>
  );
}
