import type { ToolGuide } from "./types";

// Example: $40 sale, item $18, delivery $4, 13.6% + $0.40 fees, 5% return rate, $4 return shipping, 50% of returned items resold, 0% fees credited back.
export const returnCostGuide: ToolGuide = {
  checked: "22 December 2026",
  shortAnswer: "A return costs more than the refund. On a $40 sale that cost $18 plus $4 delivery, a returned order can cost you about $22.84 once return shipping, an unsellable item and fees are counted. At a 5% return rate, average profit falls from $12.16 to about $10.41 per order. The return rate that wipes out profit is about 34.7%. Enter your own numbers above.",
  shotCaption: "The calculator with an example filled in: loss per returned order, average profit and the return rate that wipes out profit.",
  sections: [
    { id: "what-it-does", title: "What the return cost calculator does", paragraphs: [
      "Every seller deals with returns. Most underestimate what they cost. A refund is only the start. You may have paid delivery out, you may pay return shipping, and the item may come back damaged or not at all.",
      "This calculator adds those costs together. It shows your profit on a kept order, your loss on a returned order, your average profit across both at your return rate, and the return rate at which profit falls to zero.",
      "It runs in your browser and stores nothing.",
    ] },
    { id: "formula", title: "The formulas", paragraphs: [
      "The logic is simple. A kept order earns its normal profit. A returned order loses money. The average blends the two by your return rate.",
    ], list: [
      "Profit on a kept order = price − fees − item cost − delivery you paid.",
      "Loss on a returned order = delivery you paid + return shipping + the share of item cost you cannot recover + fees you do not get back.",
      "Average profit per order = (1 − return rate) × kept profit − return rate × returned loss.",
      "Return rate that wipes out profit = kept profit ÷ (kept profit + returned loss).",
    ], after: ["Notice that a returned order's loss is not the same as the profit you gave up. You give up the profit and also pay extra costs. That is why a small return rate does more damage than it seems."] },
    { id: "example", title: "Worked example", paragraphs: [
      "A $40 sale. The item cost $18 and delivery cost $4. On eBay.com the fees are $5.84. Profit on a kept order is $40 − $5.84 − $18 − $4 = $12.16.",
      "Now a return. You paid $4 delivery out and $4 return shipping. You can resell half the returned items, so you lose half the $18 item cost, which is $9. You get none of the fees back in this example, so you lose $5.84. The loss on a returned order is $4 + $4 + $9 + $5.84 = $22.84.",
      "At a 5% return rate, average profit is 0.95 × $12.16 − 0.05 × $22.84 = $11.55 − $1.14 = $10.41. Returns take $1.75 per order, about 14% of your profit.",
      "The return rate that wipes out profit is $12.16 ÷ ($12.16 + $22.84) = 34.7%. Most sellers will never reach it. But the 14% cut at 5% is real money.",
    ], table: { caption: "Same product at different return rates", headers: ["Return rate", "Average profit per order", "Profit lost to returns"], rows: [["0%", "$12.16", "$0.00"], ["2%", "$11.46", "$0.71"], ["5%", "$10.41", "$1.75"], ["10%", "$8.66", "$3.50"], ["20%", "$5.16", "$7.00"]] } },
    { id: "recover", title: "What share of returned items can you resell?", paragraphs: [
      "This field has a big effect. If you can resell every returned item, the item cost is not lost. If returned items come back damaged, used or missing parts, you lose most of it.",
      "Think about your category. Sealed new items in good packaging are easier to resell than clothing, electronics with opened boxes or anything that can be used once. Look at your own returns for a few months, count how many you resold at full price, and use that share.",
      "For dropshipping, the answer is often low, because the item goes back to the buyer's address, not to you. If your supplier takes returns and refunds you, your recovery is higher. Ask them before you list.",
    ] },
    { id: "fees", title: "Fees on a refund", paragraphs: [
      "What happens to eBay's fees when you refund a sale can vary by situation and time. Because of that, this calculator does not assume anything. It has a field for the share of fees that eBay credits back, and it starts at zero, which is the cautious choice.",
      "Check your own statement after a refund to see what was credited. Then enter that share. Do not rely on a figure from a forum post: rules change.",
    ] },
    { id: "reduce", title: "Ways to reduce returns", paragraphs: [
      "The cheapest return is the one that never happens. Most returns come from a gap between what the buyer expected and what they received.",
    ], list: [
      "Write accurate titles and descriptions, including size, colour and compatibility.",
      "Show every angle and any flaw in the photos.",
      "Answer buyer questions before the sale.",
      "Pack items so they arrive undamaged.",
      "Be honest about delivery time. Late items lead to cancellations and returns.",
      "Read your return reasons every month and fix the most common one.",
    ] },
    { id: "policy", title: "Your return policy and your costs", paragraphs: [
      "Your return policy sets who pays return shipping. If you offer free returns, you pay it. If buyers pay, your cost is lower, but some buyers may hesitate to order. There is no single right answer. Use the calculator to compare: enter return shipping as your cost, then as zero, and see how average profit changes at your return rate.",
      "Whatever you choose, make sure your price covers it. A policy you cannot afford is a policy that eats your profit.",
    ] },
    { id: "pricing", title: "Build returns into your price", paragraphs: [
      "Once you know the cost of returns per order, add it to your costs when you set a price. In the example, returns cost $1.75 per order at 5%. Add that to your landed cost and run the break-even calculator again.",
      "This is not pessimism. It is the difference between a price that looks profitable and a price that is.",
    ] },
    { id: "dropship-returns", title: "Returns when you dropship", paragraphs: [
      "Dropshipping makes returns harder. The item usually goes back to the buyer's address, not to you, and the supplier may not accept it. That is why the resell share in this calculator is often low or zero for dropshippers.",
      "Before you list a product, ask your supplier three questions. Do they accept returns? Who pays the return shipping? How long do refunds take? If the answers are no, expect to take the full loss on every return and set the resell share to zero.",
    ] },
    { id: "seller-level", title: "Returns and your seller level", paragraphs: [
      "eBay measures seller performance, and a high rate of returns or cases can lower your level. A lower level can bring extra fees or less visibility. That cost is not in this calculator, because it depends on your own account, but it is a good reason to take returns seriously even when the direct cost looks small.",
      "Check your seller dashboard for the metrics eBay shows you, and treat a rising return rate as a warning before it becomes a fee problem.",
    ] },
    { id: "compare", title: "Compare two return policies", paragraphs: [
      "Run the calculator twice. In the first run, enter the return shipping you pay under a free-returns policy. In the second run, set return shipping to zero to represent a policy where the buyer pays. Compare the average profit per order.",
      "The difference is the most you should be willing to give up in sales to keep the stricter policy. If a free-returns policy lifts your sales by more than that difference, it can pay for itself. If it does not, the stricter policy is safer.",
    ] },
    { id: "rate", title: "Measuring your own return rate", paragraphs: [
      "Use at least three months of orders. Count every order that ended in a refund or return, divide by total orders and enter that percentage. Separate the products if you can, because one problem product can hide behind a good average.",
      "If a single item has a much higher rate than the rest, run the calculator for that item alone. It will often show that the item loses money on average, which is a clear signal to fix the listing or end it.",
    ] },
    { id: "mistakes", title: "Mistakes to avoid", paragraphs: [
      "The biggest is counting only the refund. Next is assuming every returned item can be resold. Third is using a guess for the return rate, instead of your own history.",
      "Also avoid ignoring return shipping when you offer free returns, and forgetting that returns can lower your seller level, which can lead to higher fees.",
    ] },
  ],
  faq: [
    { question: "How much do eBay returns cost sellers?", answer: "More than the refund. You may lose delivery out, return shipping, the value of items you cannot resell and fees that are not credited back. The calculator adds them up." },
    { question: "What is a normal return rate?", answer: "It depends on the category. Use your own history. If you have none, start with a cautious estimate such as 3% to 5% and adjust." },
    { question: "Does eBay refund its fees on a returned order?", answer: "It can vary. Check your statement and eBay's help page, then enter the share you see. The calculator starts at 0% to be cautious." },
    { question: "Who pays return shipping?", answer: "That depends on your return policy and the reason for the return. Enter the amount you pay in the calculator." },
    { question: "What does the break-even return rate mean?", answer: "It is the return rate at which your average profit per order falls to zero." },
    { question: "How can I reduce returns?", answer: "Write accurate listings, show clear photos, pack well, be honest about delivery times and fix the most common return reason." },
    { question: "Is my data stored?", answer: "No. Everything runs in your browser." },
    { question: "Does it work for dropshipping?", answer: "Yes. For dropshipping, the share of returned items you can resell is often low, so set it carefully." },
  ],
  related: ["ebay-dropshipping-profit-calculator", "profit-margin-calculator", "ebay-shipping-profit-calculator", "ebay-break-even-calculator"],
  sources: [
    { label: "eBay.com selling fees (official)", url: "https://www.ebay.com/help/selling/fees-credits-invoices/selling-fees?id=4822" },
    { label: "eBay Seller Center: preparing your shipment", url: "https://www.ebay.com/sellercenter/shipping/preparing-your-shipment" },
  ],
};
