import type { ToolGuide } from "./types";

// Worked examples use eBay.com US standard rates: 13.6% final value fee on the total sale amount and a $0.40 per-order fee on orders over $10.
// Checked 22 December 2026. Example: price $40, product cost $18, delivery cost $4, buyer pays no shipping.
export const profitMarginGuide: ToolGuide = {
  checked: "22 December 2026",
  shortAnswer: "Net profit on eBay is what the buyer pays, minus eBay fees, minus what the item and its delivery cost you. On a $40 sale that cost $18 plus $4 delivery, eBay.com takes $5.84 and you keep $12.16. That is a 30.4% margin and a 55.3% return on your $22 spend. Enter your own numbers in the calculator above to see yours.",
  shotCaption: "The calculator with the $40 example filled in. Fees, profit, margin and return on cost update as you type.",
  sections: [
    {
      id: "what-it-does",
      title: "What an eBay profit calculator tells you",
      paragraphs: [
        "A sale price is not profit. Between the buyer's payment and your bank balance there are three kinds of cost. eBay takes selling fees. A supplier or a shop took the money you paid for the item. A carrier took the delivery cost. Only what is left after all three is profit.",
        "This calculator puts those three costs on one screen. You enter the selling price, what the buyer pays for delivery, what the item cost you and what delivery costs you. It then shows your eBay fees, your net profit, your profit margin and your return on cost. If any one of them is negative, you are paying to make the sale.",
        "Use it at three moments. Use it before you buy stock, to check the product can make money at all. Use it when you set a price, so you do not guess. Use it again when a buyer sends an offer, so you know how low you can go. The break-even, best offer and promoted listings calculators on this site handle those two last cases in more detail.",
      ],
    },
    {
      id: "formulas",
      title: "The formulas behind the numbers",
      paragraphs: [
        "There are only a few formulas. Knowing them lets you check any result yourself, and spot a wrong number from a tool that hides its maths.",
      ],
      list: [
        "Order total = item price + shipping the buyer pays.",
        "eBay fees = (final value fee rate × order total) + per-order fee + any extra fees you chose, such as an ad rate.",
        "Landed cost = what you paid for the item + what you pay to deliver it + any import tax or duty you could not claim back.",
        "Net profit = order total − eBay fees − landed cost.",
        "Profit margin = net profit ÷ order total × 100.",
        "Return on cost (ROI) = net profit ÷ landed cost × 100.",
        "Markup = (price − landed cost) ÷ landed cost × 100. This ignores fees, so it always looks better than real profit.",
      ],
      after: [
        "Margin and return on cost answer different questions. Margin tells you how much of each sale you keep. Return on cost tells you how hard your money works. A $2 profit on a $5 item is a 40% return on a small amount. A $20 profit on a $400 item is a 5% return on a large amount. Both can be good or bad for you, depending on how fast the stock turns over.",
      ],
    },
    {
      id: "worked-example",
      title: "A worked example, step by step",
      paragraphs: [
        "Take a product you sell for $40 with free shipping. You paid $18 for it. Delivery costs you $4. The buyer pays no shipping, so the order total is $40.",
        "The eBay.com final value fee for most categories is 13.6% of the total sale amount. That is $5.44. Because the order is over $10, the per-order fee is $0.40. Total eBay fees are $5.84.",
        "Your landed cost is $18 + $4 = $22. Net profit is $40 − $5.84 − $22 = $12.16. Margin is 12.16 ÷ 40 = 30.4%. Return on cost is 12.16 ÷ 22 = 55.3%.",
        "Now see what happens when the price drops. The table shows the same item at different prices, with the same costs.",
      ],
      table: {
        caption: "Same item, same costs, different selling prices (eBay.com US, 13.6% + $0.40, no buyer shipping)",
        headers: ["Selling price", "eBay fees", "Net profit", "Margin"],
        rows: [
          ["$40.00", "$5.84", "$12.16", "30.4%"],
          ["$35.00", "$5.16", "$7.84", "22.4%"],
          ["$30.00", "$4.48", "$3.52", "11.7%"],
          ["$26.00", "$3.94", "$0.06", "0.2%"],
        ],
      },
      after: [
        "A $10 drop in price cut profit by more than 70%. The reason is simple. Your costs stay the same, and only the fee shrinks a little. Every dollar you cut comes almost entirely out of your profit. This is why sellers who discount without checking the numbers end up busy but poor.",
      ],
    },
    {
      id: "what-is-good",
      title: "What counts as a good profit margin on eBay?",
      paragraphs: [
        "There is no official number. A good margin depends on what you sell, how fast it sells and how much work each order takes. Treat any figure below as a starting point, not a rule.",
        "Many dropshippers and resellers aim for a margin of at least 15% to 20% after fees. Thin margins work only if you sell a lot of stock and rarely get returns. High-priced items can run on a smaller percentage because the dollar profit is larger. Cheap items need a higher percentage, because the fixed per-order fee and delivery eat a large share.",
        "Ask three questions instead. First, is the dollar profit worth the time it takes to list, pack and answer messages? Second, can one return or one refund wipe out the profit of several sales? Third, will the margin survive if the supplier raises the price or eBay changes a fee? If the answers are yes, no and yes, the margin is probably fine.",
      ],
    },
    {
      id: "hidden-costs",
      title: "Costs people forget to enter",
      paragraphs: [
        "The calculator is only as good as the numbers you give it. These are the costs sellers leave out most often. Leaving them out makes profit look better than it is.",
      ],
      list: [
        "Returns and refunds. Even a small return rate takes a real slice of profit. Add a safety buffer to the item cost, or reduce your target price.",
        "Promoted Listings fees. If you pay an ad rate on a sale, it comes on top of the normal fees. The ad rate is charged on the total sale amount.",
        "Packing materials, labels and printer ink. Small amounts add up across hundreds of orders.",
        "Currency conversion. If you buy in one currency and sell in another, the exchange rate and bank charges change your real cost.",
        "Tax. Sales tax or VAT collected by eBay is part of the fee base in some markets. Import tax on stock you bring in is part of your landed cost.",
        "Your own time. This is not a cash cost, but if a sale takes 20 minutes and earns $3, it is a poor use of an hour.",
      ],
    },
    {
      id: "improve",
      title: "Five ways to raise your profit without raising your price",
      paragraphs: [
        "Raising prices is the obvious lever, but it can slow sales. These other levers often work better.",
      ],
      list: [
        "Negotiate with the supplier. Ask for a lower price at higher volumes. A 5% cut in product cost often adds more profit than a 5% price rise, and it does not affect buyers.",
        "Compare delivery options. Two carriers can differ by several dollars on the same parcel. The shipping profit calculator on this site compares free shipping with buyer-paid shipping.",
        "Fix the title and photos. A better listing converts more visitors, so you may not need Promoted Listings at all.",
        "Drop the lowest-profit products. Sort your sales by profit per order. The bottom of the list usually costs more time than it earns.",
        "Check your fee rate. Some categories have different rates, and a Store subscription can lower fees for sellers with enough volume. Run the fee calculator with each option.",
      ],
    },
    {
      id: "mistakes",
      title: "Common mistakes when working out eBay profit",
      paragraphs: [
        "The most common mistake is working from the item price instead of the order total. eBay calculates its percentage fee on the total sale amount, which includes shipping and, in some markets, sales tax. A seller who charges $5 shipping on a $40 item pays fees on $45, not $40.",
        "The second mistake is confusing margin with markup. A 50% markup sounds healthy, but once fees are deducted it can be a margin under 20%. Always use net profit after fees.",
        "The third is using one average margin for every product. Fees are a percentage but the per-order fee and delivery are fixed amounts. Low-priced items carry a bigger share of fixed costs, so their margin is lower than your average.",
        "The fourth is ignoring the date of the fee data. eBay changes fees from time to time. Check eBay's own fee page before you make a big stock purchase.",
      ],
    },
    {
      id: "how-to-use",
      title: "How to use this calculator in four steps",
      paragraphs: [
        "Enter the selling price you plan to charge. Then enter what the buyer will pay for shipping, or zero if you offer free shipping. Next, enter the cost of the item and the cost of delivery. Finally pick the marketplace so the right fee rates apply.",
        "Read the net profit first. Then look at the margin and the return on cost. If the profit is below your minimum, change the price and watch the result move. The Try example button fills in sample values so you can see how the results look before you add your own.",
        "Save a note of the result in your own sheet if you want to track it. The calculator runs in your browser, and your inputs are not stored on our servers.",
      ],
    },
  ],
  faq: [
    { question: "How do I calculate profit on an eBay sale?", answer: "Add the item price and the shipping the buyer pays. Subtract eBay's fees. Then subtract what the item cost you and what delivery cost you. What remains is net profit. Divide it by the order total to get margin." },
    { question: "Is profit margin or return on cost more useful?", answer: "Use both. Margin shows how much of each sale you keep. Return on cost shows how hard your money works. Margin helps you price. Return on cost helps you decide where to spend stock money." },
    { question: "What is a good profit margin for eBay dropshipping?", answer: "There is no official figure. Many sellers aim for at least 15% to 20% after fees. Your own number depends on return rates, volume and how much time each order takes." },
    { question: "Does eBay charge fees on shipping?", answer: "eBay says its final value fee is a percentage of the total sale amount. That includes shipping you charge the buyer. In some markets it also includes sales tax. See eBay's fee page for your market." },
    { question: "Why is my profit lower than the calculator shows?", answer: "Common reasons are returns, Promoted Listings fees, a different category fee rate, a Below Standard surcharge, currency conversion and packing costs. Add each one to the calculator to match your real result." },
    { question: "Does this calculator include Promoted Listings?", answer: "The ad rate is an optional extra. Use the Promoted Listings calculator to see profit before and after an ad cost, and the highest rate you can pay before you lose money." },
    { question: "Can I use it for UK and Australia?", answer: "Yes. Choose the marketplace in the calculator. Each has its own fee schedule, currency and tax treatment." },
    { question: "Are my numbers saved?", answer: "No. The calculation runs in your browser. We do not store what you enter." },
  ],
  related: ["ebay-fee-calculator", "ebay-break-even-calculator", "ebay-shipping-profit-calculator", "ebay-promoted-listings-calculator"],
  sources: [
    { label: "eBay.com selling fees (official)", url: "https://www.ebay.com/help/selling/fees-credits-invoices/selling-fees?id=4822" },
    { label: "eBay Seller Center: preparing your shipment", url: "https://www.ebay.com/sellercenter/shipping/preparing-your-shipment" },
  ],
};
