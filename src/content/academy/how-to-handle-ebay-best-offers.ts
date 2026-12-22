import type { GrowthGuide } from "@/content/growth-guides";

export const handleBestOffers: GrowthGuide = {
  slug: "how-to-handle-ebay-best-offers", title: "eBay Best Offer Calculator: Accept, Counter or Decline",
  description: "Use an eBay best offer calculator to find your break-even and lowest profitable offer, set auto-accept and auto-decline limits and write counteroffers.",
  primaryKeyword: "ebay best offer calculator", region: "US, UK and Australia", status: "published", datePublished: "2027-01-10T06:00:00Z", dateModified: "2026-12-22",
  topic: "Economics", readingMinutes: 17,
  lead: "An eBay best offer calculator turns a stressful decision into a sum. A buyer offers less than your price. Should you accept? The answer is a number you can work out before the offer arrives: the lowest price that still leaves the profit you need.",
  introSummary: "An eBay best offer calculator finds the lowest offer you can accept. Before you answer a Best Offer, know your break-even price and your target-profit price. On a $50 listing that cost $20 plus $5 delivery, any offer under $29.40 loses money, and you need $35.19 to make $5. Set auto-decline near break-even and auto-accept near your target.",
  processFlowTitle: "Answering an offer",
  processFlow: ["Know break-even", "Know target", "Compare offer", "Accept", "Counter", "Decline"],
  sections: [
    { heading: "1. How eBay Best Offer works", paragraphs: [
      "Best Offer lets a buyer suggest a price instead of paying the listed price. When you add Best Offer to a listing, you invite buyers to negotiate. After a buyer sends an offer, you can accept it, decline it or send a counteroffer.",
      "eBay tells you about each offer by email, and offers also show in the Active section of My eBay and in Seller Hub. You can also send an offer yourself to buyers who are watching your listing, as long as they have not already sent you one.",
      "On eBay.com, eBay says most buyers who send a Best Offer now have to give a payment method before they submit. That is meant to reduce accepted offers that are never paid.",
    ] },
    { heading: "2. Why you need a number before you answer", paragraphs: [
      "Offers arrive when you are busy, and they are easy to accept on instinct. A buyer offers $40 on a $50 item and it sounds fine. But if your costs are high, $40 might be a thin profit.",
      "eBay's own seller pages say to take your margins into account, including eBay fees, advertising fees and other costs such as postage, before you make or accept an offer. A calculator does this in seconds, and removes emotion. A low offer feels insulting and a polite offer feels like a favour. The number does not care.",
    ] },
    { heading: "3. Worked example", paragraphs: [
      "You list an item at $50. It cost $20 and delivery costs $5. On eBay.com the fee is 13.6% plus $0.40 per order. The table shows what each offer leaves you.",
      "A buyer who offers $35 is asking you to give up about 73% of your profit for a 30% price cut. Your costs stay fixed, so each dollar off the price comes almost entirely out of profit.",
    ], table: { caption: "Profit at different offers on a $50 listing (cost $20, delivery $5)", headers: ["Offer", "eBay fees", "Net profit", "Margin"], rows: [["$50.00", "$7.20", "$17.80", "35.6%"], ["$45.00", "$6.52", "$13.48", "30.0%"], ["$40.00", "$5.84", "$9.16", "22.9%"], ["$35.00", "$5.16", "$4.84", "13.8%"], ["$30.00", "$4.48", "$0.52", "1.7%"]] },
      figure: { src: "/images/tools/ebay-best-offer-calculator-screenshot.png", alt: "Best offer calculator checking an offer against a profit target", caption: "The Best Offer calculator checks an offer against your minimum profit." } },
    { heading: "4. Find your two thresholds with the best offer calculator", paragraphs: [
      "The break-even offer is landed cost plus fixed fees, divided by one minus the fee rate: (25 + 0.40) ÷ 0.864 = $29.40. The target-profit offer adds your profit goal to the top: for $5 it is (25 + 0.40 + 5) ÷ 0.864 = $35.19.",
      "Everything below $29.40 is a loss. Everything above $35.19 meets your goal. Between the two is the zone where you counter.",
    ], widget: "fee-check" },
    { heading: "5. Set three limits", paragraphs: [
      "Most sellers do well with three numbers, worked out once per product and reused.",
      "eBay lets you set automatic responses on a listing, so that offers at or above your upper limit are accepted and offers below your lower limit are declined, with an email to you and the buyer.",
    ], bullets: ["Auto-accept: at or near your target-profit price.", "Auto-decline: at or just above your break-even price.", "Counter zone: offers between the two, answered by hand."] },
    { heading: "6. How to write a counteroffer", paragraphs: [
      "A counteroffer keeps the conversation alive. Pick a price between the buyer's offer and your target, and make it clear that you are meeting them part of the way.",
      "A simple rule: counter at about the midpoint between the offer and your listing price, then stop. If the offer is $35 on a $50 listing, counter at $43 or $44. Check that the counter clears your minimum.",
      "Offers apply to the item price only. eBay notes that an offer does not include shipping, and you can adjust the offer price to offset shipping cost.",
    ] },
    { heading: "7. Build room for offers into your price", paragraphs: [
      "If you plan to accept Best Offer, list above the price you really want. Decide your lowest acceptable price (your target-profit price), then add 10% to 15% for the listing price. Check that it is still in line with sold prices for the same item. If it is far above the market, fewer buyers will offer at all.",
    ] },
    { heading: "8. Repeat buyers and bundles", paragraphs: [
      "eBay marks repeat buyers with an indicator on Best Offers. A repeat buyer may be worth a smaller discount, because you save on marketing and they are likely to buy again. Use judgment, and still check the number.",
      "For bundles, calculate profit on the whole order. The per-order fee and delivery may be shared across both items, so profit per item can be better than it looks.",
    ] },
    { heading: "9. Mistakes to avoid", paragraphs: [
      "Accepting offers without checking fees is the main one. Another is setting the auto-decline too low and accepting a string of low-margin sales. Others set it so high that buyers with reasonable offers get an instant decline and leave.",
      "Re-check your limits every month, and whenever your cost changes. A short, polite reply with a counteroffer converts better than silence or a flat decline.",
    ] },
    { heading: "10. Frequently asked questions", paragraphs: [
      "How do I decide whether to accept? Work out profit at that price. Accept if it meets your minimum, counter if close, decline if at or below break-even.",
      "Can I set automatic responses? Yes, eBay lets you set price limits for automatic accept and decline.",
      "Do offers include shipping? No. An offer applies to the item price only.",
      "Does Best Offer lower my profit? It can, if you list at your lowest acceptable price. List a little higher.",
      "How long do I have to respond to a Best Offer? eBay's help page says sellers have 24 hours. Offers also end when the listing ends.",
      "How many times can a buyer make an offer? eBay's help page says buyers can make up to three offers per item in most categories.",
      "Can I counteroffer? Yes. A counteroffer must be lower than your Buy It Now price and higher than the buyer's offer, and each one expires after 96 hours.",
      "What is the lowest offer I should accept? Your break-even offer is landed cost plus the per-order fee, divided by one minus the fee rate. Add your profit goal to the top to get your minimum.",
    ] },
  ],
  tools: [{ label: "Best offer calculator", href: "/free-tools/ebay-best-offer-calculator" }, { label: "Break-even calculator", href: "/free-tools/ebay-break-even-calculator" }, { label: "Profit calculator", href: "/free-tools/profit-margin-calculator" }],
  sources: [
    { label: "eBay: adding Best Offer", url: "https://www.ebay.com/help/selling/listings/selling-buy-now/adding-best-offer-listing?id=4144", checkedAt: "2026-12-22" },
    { label: "eBay Seller Center: offers to buyers", url: "https://www.ebay.com/sellercenter/growth/seller-hub-discounts/offers-to-buyers-best-offer", checkedAt: "2026-12-22" },
    { label: "eBay Export: Best Offer", url: "https://export.ebay.com/en/services-tools/best-offer", checkedAt: "2026-12-22" },
  ],
  screenshotRequirements: [],
};
