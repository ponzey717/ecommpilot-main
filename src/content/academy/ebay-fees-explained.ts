import type { GrowthGuide } from "@/content/growth-guides";

export const ebayFeesExplained: GrowthGuide = {
  slug: "ebay-fees-explained", title: "eBay Fees Explained: What You Pay and What You Keep",
  description: "A plain guide to eBay selling fees: the final value fee, the per-order fee, extra charges and a worked example, with a calculator you can try.",
  primaryKeyword: "ebay fees", region: "US, UK and Australia", status: "published", datePublished: "2026-12-23T06:00:00Z", dateModified: "2026-12-22",
  topic: "Fees", readingMinutes: 9,
  lead: "On eBay.com, most sales cost 13.6% of the total sale amount plus a small per-order fee. That total includes shipping you charge. Here is every fee in plain words, with a worked example.",
  introSummary: "On eBay.com a typical sale in most categories costs 13.6% of the total sale amount (up to $7,500) plus $0.30 or $0.40 per order. The total includes shipping you charge the buyer. Other fees apply only when you choose extras, such as ads, or when your seller level drops. UK and Australian fees follow different rules.",
  processFlowTitle: "How to work out what you keep",
  processFlow: ["Order total", "Final value fee", "Per-order fee", "Extra fees", "Your costs", "Profit"],
  sections: [
    { heading: "1. The two fees almost every sale pays", paragraphs: [
      "Nearly every sale on eBay.com carries two fees. The first is the final value fee, a percentage of the total sale amount. For most categories it is 13.6% on the part of the sale up to $7,500, and 2.35% on any part above that.",
      "The second is the per-order fee. It is a fixed amount added to each order: $0.30 for orders of $10.00 or less, and $0.40 for orders above $10.00.",
      "Both fees are charged only when an item sells. If it does not sell, you do not pay them.",
    ], widget: "fee-check" },
    { heading: "2. What counts as the total sale amount", paragraphs: [
      "eBay calculates the percentage on the total sale amount. That is more than the item price. It includes the shipping you charge the buyer and, where eBay collects it, sales tax.",
      "This surprises new sellers. If you sell an item for $40 and charge $5 shipping, the fee base is $45, not $40. The calculator above lets you change both and see the difference.",
    ], bullets: ["Item price counts.", "Shipping charged to the buyer counts.", "Sales tax collected by eBay counts in many markets.", "What you pay to ship the parcel does not reduce the fee base."] },
    { heading: "3. A worked example", paragraphs: [
      "You sell an item for $40 with free shipping. The final value fee is 13.6% of $40, which is $5.44. The per-order fee is $0.40 because the order is over $10. Total fees are $5.84, and eBay pays you $34.16.",
      "If the item cost you $18 and delivery cost $4, your profit is $34.16 − $22 = $12.16. That is a 30.4% margin on the sale.",
    ], figure: { src: "/images/tools/ebay-fee-calculator-screenshot.png", alt: "eBay fee calculator showing a $100 sale with $15.36 in fees", caption: "The eBay fee calculator on a $100 example sale: $15.36 in total fees, so the seller payout is $94.64." } },
    { heading: "4. Fees that only some sellers pay", paragraphs: [
      "Several charges apply only in certain cases. It helps to know them so a statement never surprises you.",
    ], bullets: [
      "Insertion fees. eBay.com includes a number of free listings each month, then charges per listing above that.",
      "International fee. On eBay.com it is 1.65% of the total sale amount, when the buyer's address is outside the US and you are not using eBay International Shipping.",
      "Promoted Listings ad fee. This is optional and is charged on sales that came through the ad. It is on top of other fees.",
      "Below Standard surcharge. If your seller level drops to Below Standard, eBay adds a surcharge to your final value fee. On eBay.com it is 6% extra, rising to 7% after several months.",
      "Item-not-as-described surcharge. A separate extra charge can apply for sales with this defect.",
    ] },
    { heading: "5. eBay UK and eBay Australia", paragraphs: [
      "UK fees depend on whether you sell as a private or a business seller. For business sellers, most categories pay a final value fee of 12.9% plus a fixed per-order fee of £0.30 or £0.40, and a regulatory operating fee of 0.35%.",
      "In Australia, eligible non-Pro sellers can sell without a final value fee on many sales, and a fixed fee of A$0.30 applies, GST included. International sales add a 3% fee, GST included. Pro sellers have their own tiers.",
      "Rates change. Always check eBay's own fee page for your site, and choose your marketplace in the calculator.",
    ] },
    { heading: "6. Why your statement may differ from a calculator", paragraphs: [
      "The most common causes are the category rate, shipping and tax in the fee base, ad fees, a seller-level surcharge, and currency conversion. Add each of these to your estimate before you trust the profit figure.",
      "A calculator is an estimate. Your real fees are on your eBay statement and in Seller Hub.",
    ] },
    { heading: "7. How to lower what you pay", paragraphs: [
      "You cannot negotiate eBay's rates, but you can control the parts that vary. Keep your seller level high to avoid surcharges. Choose ad rates with the break-even calculator, not by habit. Check whether a Store subscription lowers the rate for your category and volume. Sell where the fee is lower for your type of seller.",
      "Most of all, price with the fees in mind. A price that ignores the fee on shipping is often the price that loses money.",
    ] },
    { heading: "8. Frequently asked questions", paragraphs: [
      "Does eBay charge a fee if my item does not sell? The final value fee and per-order fee are charged only when an item sells. Listing fees are separate.",
      "Is the fee charged on shipping? eBay says the final value fee is a percentage of the total sale amount, which includes shipping you charge the buyer.",
      "Are eBay fees tax deductible? In many places selling fees count as a business expense, but rules differ. Ask an accountant.",
      "Where do I see my real fees? In Seller Hub and on your eBay statement.",
    ] },
  ],
  tools: [{ label: "eBay fee calculator", href: "/free-tools/ebay-fee-calculator" }, { label: "Profit calculator", href: "/free-tools/profit-margin-calculator" }, { label: "Break-even calculator", href: "/free-tools/ebay-break-even-calculator" }],
  sources: [
    { label: "eBay.com selling fees", url: "https://www.ebay.com/help/selling/fees-credits-invoices/selling-fees?id=4822", checkedAt: "2026-12-22" },
    { label: "eBay UK selling fees", url: "https://www.ebay.co.uk/help/selling/fees-credits-invoices/selling-fees?id=4809", checkedAt: "2026-12-22" },
  ],
  screenshotRequirements: [],
};
