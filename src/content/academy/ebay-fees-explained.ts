import type { GrowthGuide } from "@/content/growth-guides";

// Fee figures: eBay.com, UK and Australia official fee pages, checked 22 December 2026. Examples are plain arithmetic.
export const ebayFeesExplained: GrowthGuide = {
  slug: "ebay-fees-explained", title: "eBay Seller Fees Explained (2026): What You Pay and Keep",
  description: "eBay seller fees in plain words: final value fee, per-order fee, insertion fees, surcharges and ad costs for US, UK and AU, with worked examples and a calculator.",
  primaryKeyword: "ebay seller fees", region: "US, UK and Australia", status: "published", datePublished: "2026-12-23T06:00:00Z", dateModified: "2026-12-22",
  topic: "Fees", readingMinutes: 14,
  lead: "eBay seller fees look complicated, but most sales on eBay.com come down to two charges: 13.6% of the total sale amount plus a small per-order fee. This guide explains every fee in plain words, shows what changes in other categories, the UK and Australia, and works through real examples so you know what you keep.",
  introSummary: "eBay seller fees on eBay.com for a typical sale in most categories are 13.6% of the total sale amount (up to $7,500) plus $0.30 or $0.40 per order. The total includes shipping you charge the buyer. Other fees apply only when you choose extras, such as ads, or when your seller level drops. UK and Australian fees follow different rules.",
  processFlowTitle: "How to work out what you keep",
  processFlow: ["Order total", "Final value fee", "Per-order fee", "Extra fees", "Your costs", "Profit"],
  sections: [
    { heading: "1. eBay seller fees: the two charges almost every sale pays", paragraphs: [
      "Nearly every sale on eBay.com carries two fees. The first is the final value fee, a percentage of the total sale amount. For most categories it is 13.6% on the part of the sale up to $7,500, and 2.35% on any part above that.",
      "The second is the per-order fee. It is a fixed amount added to each order: $0.30 for orders of $10.00 or less, and $0.40 for orders above $10.00.",
      "Both fees are charged only when an item sells. If it does not sell, you do not pay them. That is why many new sellers feel that eBay is cheap to try: you can list and wait without a bill for the sale fees.",
      "Try the calculator below with your own numbers. It uses the same official-rate rules as our full fee calculator.",
    ], widget: "fee-check" },
    { heading: "2. How eBay seller fees are calculated: the total sale amount", paragraphs: [
      "eBay calculates the percentage on the total sale amount. That is more than the item price. It includes the shipping you charge the buyer and, where eBay collects it, sales tax.",
      "This surprises new sellers. If you sell an item for $40 and charge $5 shipping, the fee base is $45, not $40. The final value fee is then $6.12 instead of $5.44, a difference of $0.68 on one small order.",
      "The reverse also matters. What you pay to ship the parcel does not reduce the fee base. If you buy a label for $7 and charge the buyer $5, eBay still charges its percentage on the $5 you collected, and you absorb the $2 gap.",
    ], bullets: ["Item price counts.", "Shipping charged to the buyer counts.", "Sales tax collected by eBay counts in many markets.", "What you pay to ship the parcel does not reduce the fee base.", "Discounts you give reduce the sale amount, so they also reduce the fee."] },
    { heading: "3. A worked example of eBay seller fees", paragraphs: [
      "You sell an item for $40 with free shipping. The final value fee is 13.6% of $40, which is $5.44. The per-order fee is $0.40 because the order is over $10. Total fees are $5.84, and eBay pays you $34.16.",
      "If the item cost you $18 and delivery cost $4, your profit is $34.16 − $22 = $12.16. That is a 30.4% margin on the sale, and a 55.3% return on the $22 you spent.",
      "Read the screenshot below. It shows the same logic on a $100 sale: $15.36 in total fees, which leaves a payout of $94.64 before your own costs.",
    ], figure: { src: "/images/tools/ebay-fee-calculator-screenshot.png", alt: "eBay fee calculator showing a $100 sale with $15.36 in fees", caption: "The eBay fee calculator on a $100 example sale: $15.36 in total fees, so the seller payout is $94.64." } },
    { heading: "4. How eBay seller fees change with the price", paragraphs: [
      "Because part of the fee is fixed, the effective rate is higher on cheap items and settles near 13.6% on expensive ones. The table shows eBay.com fees on sales with no shipping charged and no extras.",
      "The lesson is simple. A $8 item loses more than 17% to fees. A $200 item loses about 13.8%. If you sell low-priced items, the per-order fee is a bigger part of your cost than it looks.",
    ], table: { caption: "eBay.com fees at different sale prices (13.6% up to $7,500, then 2.35%; per-order $0.30 up to $10, $0.40 above)", headers: ["Sale price", "Final value fee", "Per-order fee", "Total fees", "Effective rate"], rows: [
      ["$8.00", "$1.09", "$0.30", "$1.39", "17.4%"],
      ["$20.00", "$2.72", "$0.40", "$3.12", "15.6%"],
      ["$50.00", "$6.80", "$0.40", "$7.20", "14.4%"],
      ["$200.00", "$27.20", "$0.40", "$27.60", "13.8%"],
      ["$1,000.00", "$136.00", "$0.40", "$136.40", "13.6%"],
      ["$8,000.00", "$1,031.75", "$0.40", "$1,032.15", "12.9%"],
    ] } },
    { heading: "5. Other eBay seller fees that only some sellers pay", paragraphs: [
      "Several charges apply only in certain cases. It helps to know them so a statement never surprises you.",
    ], bullets: [
      "Insertion fees. eBay.com includes a number of free listings each month, then charges per listing above that.",
      "International fee. On eBay.com it is 1.65% of the total sale amount, when the buyer's address is outside the US and you are not using eBay International Shipping.",
      "Promoted Listings ad fee. This is optional and is charged on sales that came through the ad. It is on top of other fees.",
      "Below Standard surcharge. If your seller level drops to Below Standard, eBay adds a surcharge to your final value fee. On eBay.com it is 6% extra, rising to 7% after several months.",
      "Item-not-as-described surcharge. A separate extra charge can apply for sales with this defect.",
      "Store subscription. A monthly subscription is optional. It changes some rates and the number of free listings.",
    ] },
    { heading: "6. eBay seller fees in the UK and Australia", paragraphs: [
      "UK fees depend on whether you sell as a private or a business seller. For business sellers, most categories pay a final value fee of 12.9% plus a fixed per-order fee of £0.30 or £0.40, and a regulatory operating fee of 0.35%. International fees on the UK site vary by region.",
      "In Australia, selling is free for Australia-based sellers without a Pro plan and with up to A$25,000 in sales over the past 12 months. They pay no transaction fees when items sell. Above that, the Pro Starter plan applies, with a 13.4% final value fee in most categories and a A$0.30 fixed fee per order, GST included. International sales add a 3% fee, GST included. Pro sellers have their own tiers. The Below Standard surcharge also exists in Australia.",
      "Rates change. Always check eBay's own fee page for your site, and choose your marketplace in the calculator. If you sell on more than one site, do not copy one site's numbers to another.",
    ] },
    { heading: "7. Why your eBay seller fees may differ from a calculator", paragraphs: [
      "The most common causes are the category rate, shipping and tax in the fee base, ad fees, a seller-level surcharge, and currency conversion. Add each of these to your estimate before you trust the profit figure.",
      "A calculator is an estimate. Your real fees are on your eBay statement and in Seller Hub. When the two differ, find the line on the statement that explains the gap and add it to your own model.",
    ] },
    { heading: "8. Five common mistakes", paragraphs: [
      "Most fee mistakes are small, but they repeat on every order, so they add up.",
    ], bullets: [
      "Working from the item price instead of the order total.",
      "Forgetting the per-order fee on very cheap items.",
      "Treating the fee as a flat 10% or 15% for every category.",
      "Ignoring an ad fee on sales that came from a promoted listing.",
      "Using last year's rates. Fees change, and the date on your source matters.",
    ] },
    { heading: "9. How to lower your eBay seller fees", paragraphs: [
      "You cannot negotiate eBay's rates, but you can control the parts that vary. Keep your seller level high to avoid surcharges. Choose ad rates with the break-even calculator, not by habit. Check whether a Store subscription lowers the rate for your category and volume. Sell where the fee is lower for your type of seller.",
      "Most of all, price with the fees in mind. A price that ignores the fee on shipping is often the price that loses money. Use the break-even calculator to find the lowest price that still pays everything.",
    ] },
    { heading: "10. Frequently asked questions", paragraphs: [
      "Does eBay charge a fee if my item does not sell? The final value fee and per-order fee are charged only when an item sells. Listing fees are separate.",
      "Is the fee charged on shipping? eBay says the final value fee is a percentage of the total sale amount, which includes shipping you charge the buyer.",
      "Are eBay fees tax deductible? In many places selling fees count as a business expense, but rules differ. Ask an accountant.",
      "Where do I see my real fees? In Seller Hub and on your eBay statement.",
      "Is the per-order fee the same on every site? No. The amounts differ by marketplace, so check the fee page for your site.",
      "Do I pay the fee again on a refund? Fee treatment on refunds depends on eBay's current rules. Check your statement and eBay's help page.",
    ] },
  ],
  tools: [{ label: "eBay fee calculator", href: "/free-tools/ebay-fee-calculator" }, { label: "Profit calculator", href: "/free-tools/profit-margin-calculator" }, { label: "Break-even calculator", href: "/free-tools/ebay-break-even-calculator" }],
  sources: [
    { label: "eBay.com selling fees", url: "https://www.ebay.com/help/selling/fees-credits-invoices/selling-fees?id=4822", checkedAt: "2026-12-22" },
    { label: "eBay Australia selling fees", url: "https://www.ebay.com.au/help/selling/fees-credits-invoices/selling-fees?id=4822", checkedAt: "2026-12-22" },
    { label: "eBay UK selling fees", url: "https://www.ebay.co.uk/help/selling/fees-credits-invoices/selling-fees?id=4809", checkedAt: "2026-12-22" },
  ],
  screenshotRequirements: [],
};
