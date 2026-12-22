import type { ToolGuide } from "./types";

// Examples: listed at $50, product cost $20, delivery cost $5, buyer pays no shipping. eBay.com 13.6% + $0.40 per order.
export const bestOfferGuide: ToolGuide = {
  checked: "22 December 2026",
  shortAnswer: "Before you answer a Best Offer, work out the lowest offer that still leaves the profit you need. On a $50 listing that cost you $20 plus $5 delivery, any offer under $29.40 loses money, and you need $35.19 to make $5. Enter the listing price and your costs above, then compare each offer with your limits.",
  shotCaption: "The calculator with an example filled in: it shows whether an offer meets your minimum profit.",
  sections: [
    {
      id: "what-is",
      title: "How Best Offer works",
      paragraphs: [
        "Best Offer lets a buyer suggest a price instead of paying the listed price. When you add Best Offer to a listing, you invite buyers to negotiate. After a buyer sends an offer, you can accept it, decline it or send a counteroffer.",
        "eBay tells you about each offer by email, and offers also show in the Active section of My eBay and in Seller Hub. You can also send an offer yourself to buyers who are watching your listing, as long as they have not already sent you one.",
        "On eBay.com, eBay now asks most buyers who send a Best Offer to give a payment method before they submit. That is meant to reduce the number of accepted offers that are never paid.",
      ],
    },
    {
      id: "why-calc",
      title: "Why you need a number before you answer",
      paragraphs: [
        "Offers arrive when you are busy, and they are easy to accept on instinct. A buyer offers $40 on a $50 item and it sounds fine. But if your costs are high, $40 might be a thin profit or no profit at all.",
        "eBay's own seller pages say to take your margins into account, including eBay fees, advertising fees and other costs such as postage, before you make or accept an offer. The calculator does this for you in a few seconds.",
        "It also removes emotion. A low offer feels insulting, and a polite offer feels like a favour. The number does not care. Either the offer clears your minimum or it does not.",
      ],
    },
    {
      id: "example",
      title: "Worked example",
      paragraphs: [
        "You list an item at $50. It cost $20 and delivery costs $5. On eBay.com the fee is 13.6% plus $0.40 per order. The table shows what each offer leaves you with.",
      ],
      table: {
        caption: "Profit at different offers on a $50 listing (cost $20, delivery $5, buyer pays no shipping)",
        headers: ["Offer", "eBay fees", "Net profit", "Margin"],
        rows: [
          ["$50.00 (full price)", "$7.20", "$17.80", "35.6%"],
          ["$45.00", "$6.52", "$13.48", "30.0%"],
          ["$40.00", "$5.84", "$9.16", "22.9%"],
          ["$35.00", "$5.16", "$4.84", "13.8%"],
          ["$30.00", "$4.48", "$0.52", "1.7%"],
        ],
      },
      after: [
        "A buyer who offers $35 is asking you to give up about 73% of your profit for a 30% price cut. That is the pattern: because your costs stay fixed, each dollar off the price comes almost entirely out of profit.",
        "The two thresholds you need are the break-even offer and the target-profit offer. Break-even is (25 + 0.40) ÷ 0.864 = $29.40. For a $5 profit it is (25 + 0.40 + 5) ÷ 0.864 = $35.19.",
      ],
    },
    {
      id: "thresholds",
      title: "Set three thresholds",
      paragraphs: [
        "Most sellers do well with three numbers, worked out once per product and then reused.",
      ],
      list: [
        "Auto-accept: an offer at or above this is a sale you are happy with. Set it at or near your target profit price.",
        "Auto-decline: an offer at or below this is a no. Set it at or just above your break-even price.",
        "Counter zone: offers between the two. Answer with a counteroffer closer to your target.",
      ],
      after: [
        "eBay lets you set automatic responses on a listing, so that offers at or above your upper limit are accepted and offers below your lower limit are declined, with an email to you and the buyer. Use the calculator to pick both limits instead of guessing, then set them in your listing.",
      ],
    },
    {
      id: "counter",
      title: "How to write a counteroffer",
      paragraphs: [
        "A counteroffer keeps the conversation alive. Pick a price between the buyer's offer and your target, and make it clear that you are meeting them part of the way.",
        "A simple rule: counter at about the midpoint between the offer and your listing price, then stop. If the buyer's offer is $35 on a $50 listing, you might counter at $43 or $44. Your calculator will tell you whether that clears your minimum.",
        "Offers apply to the item price only. eBay notes that an offer does not include shipping, and you can adjust the offer price to offset shipping cost. So decide first whether you charge shipping or build it into the price.",
      ],
    },
    {
      id: "pricing-in",
      title: "Build room for offers into the price",
      paragraphs: [
        "If you plan to accept Best Offer, list above the price you really want. A buyer expects some discount, and sellers who list at the lowest price they would accept leave no room to negotiate.",
        "To do this, decide your lowest acceptable price (your target-profit price). Then add a margin of 10% to 15% for the listing price. Check that the listing price is still in line with sold prices for the same item. If it is much higher than the market, fewer buyers will offer at all.",
      ],
    },
    {
      id: "repeat",
      title: "Repeat buyers and bundles",
      paragraphs: [
        "eBay marks repeat buyers with an indicator on Best Offers. A repeat buyer may be worth a smaller discount, because you save on marketing and they are likely to buy again. Use judgment, not a fixed rule, and still check the number.",
        "For bundles, calculate profit on the whole order. If a buyer asks for two items for a lower price, the per-order fee and delivery may be shared across both, and the profit per item can be better than it looks. Enter the combined price and costs in the calculator.",
      ],
    },
    {
      id: "mistakes",
      title: "Mistakes to avoid",
      paragraphs: [
        "Accepting offers without checking fees is the main one. Another is using the item price as if it were the total: if you charge shipping, the fee is on the total, which is higher.",
        "Some sellers set the auto-decline too low and then discover that they accepted a string of low-margin sales. Others set it so high that buyers with reasonable offers get an instant decline and leave. Re-check your limits every month, and when your cost changes.",
        "Last, do not forget the buyer. A short, polite reply with a counteroffer converts better than silence or a flat decline. The calculator gives you the floor. The message is up to you.",
      ],
    },
  ],
  faq: [
    { question: "How do I decide whether to accept a Best Offer?", answer: "Work out your profit at that price after eBay fees and costs. Accept if it meets your minimum profit, counter if it is close, and decline if it is at or below break-even." },
    { question: "What is the lowest offer I can accept without losing money?", answer: "Your break-even price: landed cost plus fixed fees, divided by one minus the fee rate. Use the calculator to find it." },
    { question: "Can I set automatic responses to offers?", answer: "Yes. eBay lets you set price limits so that offers at or above your upper limit are accepted and offers below your lower limit are declined." },
    { question: "Do offers include shipping?", answer: "No. eBay says an offer applies to the item price only and does not include shipping." },
    { question: "Should I counter every low offer?", answer: "Not always. If the offer is far below break-even, a decline is fine. If it is within reach, a counter often closes the sale." },
    { question: "Does Best Offer lower my profit?", answer: "It can, if you list at your lowest acceptable price. List a little higher so you can accept offers and still make your target profit." },
    { question: "Are buyers required to pay when an offer is accepted?", answer: "eBay says most buyers who send a Best Offer on eBay.com now have to give a payment method before submitting, to reduce unpaid items." },
    { question: "Is this tool connected to my eBay account?", answer: "No. It is a calculator that runs in your browser. You enter the numbers and make the decision yourself." },
  ],
  related: ["ebay-break-even-calculator", "profit-margin-calculator", "ebay-shipping-profit-calculator", "ebay-fee-calculator"],
  sources: [
    { label: "eBay: adding Best Offer to your listing", url: "https://www.ebay.com/help/selling/listings/selling-buy-now/adding-best-offer-listing?id=4144" },
    { label: "eBay Seller Center: offers to buyers", url: "https://www.ebay.com/sellercenter/growth/seller-hub-discounts/offers-to-buyers-best-offer" },
    { label: "eBay Canada Seller Centre: offers and shipping", url: "https://www.ebay.ca/sellercentre/growth/seller-hub-discounts/offers-to-buyers-best-offer" },
    { label: "eBay Export: Best Offer help", url: "https://export.ebay.com/en/services-tools/best-offer" },
  ],
};
