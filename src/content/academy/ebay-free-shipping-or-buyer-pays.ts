import type { GrowthGuide } from "@/content/growth-guides";

export const freeShipping: GrowthGuide = {
  slug: "ebay-free-shipping-or-buyer-pays", title: "eBay Free Shipping or Buyer Pays? How to Choose With Real Numbers",
  description: "Does free shipping cost you more on eBay? A clear comparison of free shipping, buyer-paid shipping and calculated shipping, with worked examples.",
  primaryKeyword: "ebay free shipping", region: "US, UK and Australia", status: "published", datePublished: "2027-01-07T06:00:00Z", dateModified: "2026-12-22",
  topic: "Operations", readingMinutes: 11,
  lead: "Free shipping is not free for you. You pay for delivery either way. The real choice is how you show the price to the buyer, and whether you raise it enough to cover delivery.",
  introSummary: "If the total the buyer pays is the same, your profit is the same, because eBay's fee is on the total sale amount. Free shipping only costs you when you do not raise the item price to cover delivery. Buyers often prefer free shipping, so many sellers fold delivery into the price.",
  processFlowTitle: "Choosing a shipping setup",
  processFlow: ["Delivery cost", "Item cost", "Target total", "Compare setups", "Check buyers", "Test"],
  sections: [
    { heading: "1. The three shipping setups", paragraphs: [
      "You can set shipping in three ways. Free shipping means the buyer pays one price and you cover delivery. Flat-rate shipping means you charge a fixed amount, whatever the destination. Calculated shipping means eBay works out a price for each buyer based on the parcel and the buyer's location.",
      "Each has a place. The aim of this guide is to help you pick with numbers instead of habit.",
    ] },
    { heading: "2. How eBay fees treat shipping", paragraphs: [
      "eBay's final value fee is a percentage of the total sale amount. The total includes the shipping you charge the buyer, and in some markets it includes sales tax too. So shipping you collect is not extra money. eBay takes a percentage of it.",
      "This has a surprising result. Sell an item for $30 and charge $6 shipping, and the total is $36. Sell it for $36 with free shipping, and the total is $36 again. The fee is the same, so your profit is the same.",
    ] },
    { heading: "3. Worked example: three ways to sell the same item", paragraphs: [
      "An item costs you $15. Delivery costs you $6. The table compares three setups on eBay.com, where the fee is 13.6% plus $0.40 per order.",
      "The first two rows match, because the total is the same. The third row is the mistake that costs sellers money: free shipping without raising the price takes $5.18 out of profit.",
    ], table: { caption: "Same item, three shipping setups (cost $15, delivery $6)", headers: ["Setup", "Item price", "Shipping charged", "Order total", "eBay fees", "Net profit"], rows: [["Buyer pays shipping", "$30.00", "$6.00", "$36.00", "$5.30", "$9.70"], ["Free shipping, price raised", "$36.00", "$0.00", "$36.00", "$5.30", "$9.70"], ["Free shipping, price not raised", "$30.00", "$0.00", "$30.00", "$4.48", "$4.52"]] },
      figure: { src: "/images/tools/ebay-shipping-profit-calculator-screenshot.png", alt: "Shipping profit calculator comparing free shipping and buyer-paid shipping", caption: "The shipping profit calculator compares both setups with the same fee logic." } },
    { heading: "4. What buyers prefer", paragraphs: [
      "If profit is equal, the decision comes down to buyers. eBay says in its seller guidance that buyers often expect free shipping, and that they are more likely to choose an item with free shipping over one with a shipping fee, even if the total cost is the same.",
      "On the other side, free shipping makes your item price look higher when buyers sort search results by item price. Your $36 sits beside someone else's $30 plus $6. Think about which view your buyers use, and test.",
    ] },
    { heading: "5. When charging the buyer is better", paragraphs: [
      "Charging for shipping is not always worse. It can be the better option in these cases.",
    ], bullets: ["Heavy or bulky items, where delivery cost varies a lot by distance.", "International orders, where cost is high and difficult to fold into one price.", "Low-priced items, where a large delivery cost makes the item look expensive.", "When you want a low item price for search while still covering delivery."] },
    { heading: "6. When free shipping is better", paragraphs: [
      "These cases usually favour free shipping.",
    ], bullets: ["Light items with a predictable delivery cost.", "Categories where competitors offer free shipping.", "Listings where you want the simplest buyer experience.", "Multi-quantity listings where cost per unit is stable."] },
    { heading: "7. How to lower delivery cost", paragraphs: [
      "Delivery is a cost sellers can often cut without hurting sales. Compare carriers for the same parcel, because rates differ for the same weight and size. Use the smallest packaging that protects the item, since size and weight both set the price.",
      "Package size matters as much as weight. Two boxes of the same weight can price very differently, so a good estimate accounts for both. A saving of $1 per parcel on a few hundred orders a month is worth more than most price changes.",
    ] },
    { heading: "8. Mistakes to avoid", paragraphs: [
      "The biggest is offering free shipping without raising the price. The second is using one fixed shipping charge for items whose delivery cost varies, so distant buyers cost you money. The third is forgetting that returns can cost you delivery both ways.",
      "Finally, do not compare revenue only. A listing with free shipping may show higher revenue per order because the price is higher, but what counts is profit after fees and delivery.",
    ] },
    { heading: "9. Frequently asked questions", paragraphs: [
      "Is free shipping better on eBay? If the total is the same, profit is the same. Free shipping may help sales, so test it.",
      "Does eBay charge a fee on shipping? eBay says the final value fee is a percentage of the total sale amount, which includes shipping you charge.",
      "How do I price for free shipping? Add your delivery cost to the price you would otherwise charge, then check profit in the calculator.",
      "What if delivery cost depends on location? Consider calculated shipping so each buyer pays the real cost.",
    ] },
  ],
  tools: [{ label: "Shipping profit calculator", href: "/free-tools/ebay-shipping-profit-calculator" }, { label: "Profit calculator", href: "/free-tools/profit-margin-calculator" }, { label: "Fee calculator", href: "/free-tools/ebay-fee-calculator" }],
  sources: [
    { label: "eBay Seller Center: preparing your shipment", url: "https://www.ebay.com/sellercenter/shipping/preparing-your-shipment", checkedAt: "2026-12-22" },
    { label: "eBay: postage rates", url: "https://www.ebay.com/help/selling/posting-items/postage-rates?id=4087", checkedAt: "2026-12-22" },
    { label: "SaleHoo: free shipping on eBay", url: "https://www.salehoo.com/learn/reduce-shipping-costs", checkedAt: "2026-12-22" },
  ],
  screenshotRequirements: [],
};
