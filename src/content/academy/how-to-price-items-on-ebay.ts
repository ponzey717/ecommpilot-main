import type { GrowthGuide } from "@/content/growth-guides";

export const priceItems: GrowthGuide = {
  slug: "how-to-price-items-on-ebay", title: "How to Price Items on eBay So You Always Make a Profit",
  description: "A simple pricing method: find your break-even price, check sold prices, set a target profit and decide how low you can go on offers.",
  primaryKeyword: "how to price items on ebay", region: "US, UK and Australia", status: "published", datePublished: "2026-12-29T06:00:00Z", dateModified: "2026-12-22",
  topic: "Economics", readingMinutes: 8,
  lead: "Good pricing has three numbers: your break-even price, the price buyers actually pay, and the profit you want. Here is how to find each and set a price with confidence.",
  introSummary: "Work out your break-even price first. Check sold prices for the same item. Then choose a price above break-even that still sits inside what buyers pay. On eBay.com with a $18 item, $4 delivery and 13.6% plus $0.40 in fees, break-even is $25.93, and $31.71 earns $5.",
  processFlowTitle: "A pricing routine",
  processFlow: ["Landed cost", "Break-even", "Sold prices", "Target profit", "Set price", "Offer limits"],
  sections: [
    { heading: "1. Start with your landed cost", paragraphs: [
      "Landed cost is everything you spend to get one item to the buyer: the item, the delivery, and any tax you cannot claim back. Add packing materials if they are not trivial.",
      "If you leave a cost out, your profit looks bigger than it is. Write the number down before you look at any competitor price.",
    ] },
    { heading: "2. Find your break-even price", paragraphs: [
      "Break-even is the price where profit is exactly zero. The formula is landed cost plus fixed fees, divided by one minus the fee rate.",
      "Example: an $18 item with $4 delivery. On eBay.com the fee is 13.6% plus $0.40 per order. So (22 + 0.40) ÷ 0.864 = $25.93. Below that price you lose money on every sale.",
    ], figure: { src: "/images/tools/ebay-break-even-calculator-screenshot.png", alt: "Break-even calculator showing a break-even selling price", caption: "The break-even calculator with an example filled in." } },
    { heading: "3. Check what buyers actually pay", paragraphs: [
      "Search for the exact item, tick Sold Items, and look at the middle of the price range. Compare like with like: same condition, same pack size, similar shipping.",
      "If sold prices sit well above your break-even, you have room. If they sit at or below it, the product does not work for you at this cost.",
    ] },
    { heading: "4. Choose a target profit", paragraphs: [
      "Decide the dollar profit that makes the effort worthwhile, or the margin you want. To make $5 on the example, the price is (22.40 + 5) ÷ 0.864 = $31.71. For a 30% margin it is 22.40 ÷ (1 − 0.136 − 0.30) = $39.72.",
      "Many sellers aim for at least 15% to 20% after fees. Your own number depends on returns, volume and time.",
    ], widget: "fee-check" },
    { heading: "5. Decide free shipping or buyer pays", paragraphs: [
      "If the order total is the same, profit is the same, because the fee applies to the total. eBay says buyers often prefer free shipping even when the total cost is equal. So many sellers fold delivery into the price.",
      "Never offer free shipping without raising the price. On the example, doing so cuts profit by more than half.",
    ] },
    { heading: "6. Plan for offers", paragraphs: [
      "If you accept Best Offer, list above your target so you can negotiate. Set an auto-decline at or just above break-even and an auto-accept at your target profit price. Offers apply to the item price, not shipping.",
    ] },
    { heading: "7. Review your prices", paragraphs: [
      "Prices go stale. Re-check when your supplier price, delivery cost or fee level changes, and before any sale. A quick monthly review of your slowest and your thinnest-margin listings pays for itself.",
    ] },
  ],
  tools: [{ label: "Break-even calculator", href: "/free-tools/ebay-break-even-calculator" }, { label: "Best offer calculator", href: "/free-tools/ebay-best-offer-calculator" }, { label: "Profit calculator", href: "/free-tools/profit-margin-calculator" }],
  sources: [{ label: "eBay.com selling fees", url: "https://www.ebay.com/help/selling/fees-credits-invoices/selling-fees?id=4822", checkedAt: "2026-12-22" }, { label: "eBay Seller Center: preparing your shipment", url: "https://www.ebay.com/sellercenter/shipping/preparing-your-shipment", checkedAt: "2026-12-22" }],
  screenshotRequirements: [],
};
