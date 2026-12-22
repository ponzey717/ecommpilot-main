import type { ToolGuide } from "./types";

// Examples: eBay.com US 13.6% final value fee on the total sale amount, $0.40 per-order fee over $10. Product cost $18, delivery cost $4, no shipping charged to the buyer.
export const breakEvenGuide: ToolGuide = {
  checked: "22 December 2026",
  shortAnswer: "Your break-even price is the lowest price where profit is exactly zero. With a $18 item, $4 delivery, a 13.6% fee and a $0.40 per-order fee, it is $25.93. Sell below that and you lose money on every order. Enter your own costs above to find yours.",
  shotCaption: "The calculator with an example filled in. It shows the break-even price and the price needed for a target profit.",
  sections: [
    {
      id: "what-is",
      title: "What a break-even price is",
      paragraphs: [
        "The break-even price is the selling price at which you neither make nor lose money. Every cost is covered: the item, the delivery, eBay's fees and any other cost you entered. One cent lower and you are in loss.",
        "It is the most useful single number for a seller, because it turns a vague feeling (\"is this too cheap?\") into a floor. You can keep it in mind when you set prices, accept offers and run a sale.",
        "Break-even is not the price to aim for. It is the line you should not cross. Your selling price should sit above it by enough to pay for your time and to absorb returns.",
      ],
    },
    {
      id: "formula",
      title: "The break-even formula",
      paragraphs: [
        "On eBay, the percentage fee is charged on the whole order, so the price appears on both sides of the equation. The formula below solves it for you.",
        "Break-even order total = (landed cost + fixed fees) ÷ (1 − fee rate).",
        "Here, landed cost is what the item and its delivery cost you, fixed fees are amounts such as the per-order fee, and fee rate is the percentage fee as a decimal (13.6% is 0.136). If the buyer pays shipping, subtract that shipping from the result to get the item price.",
        "The reason for dividing by (1 − fee rate) is that each dollar of order total gives you only (1 − fee rate) dollars after the percentage fee. To collect a certain number of dollars after fees, you need to charge more than that number.",
      ],
    },
    {
      id: "example",
      title: "Worked example",
      paragraphs: [
        "You pay $18 for an item and $4 to deliver it. The buyer pays no shipping. On eBay.com the fee is 13.6% plus $0.40 per order for orders over $10.",
        "Landed cost is $22. Add the $0.40 fixed fee for $22.40. Divide by 1 − 0.136 = 0.864. The result is $25.93.",
        "Check it. At $25.93, the percentage fee is $3.53 and the fixed fee is $0.40, so eBay takes $3.93. The buyer pays $25.93, so $25.93 − $3.93 = $22.00, which is exactly your cost. Profit is zero.",
        "Now add a goal. To make $5, add it to the cost side: (22.40 + 5) ÷ 0.864 = $31.71. To keep a 30% margin you need a different formula, because the margin is a share of the price: price = 22.40 ÷ (1 − 0.136 − 0.30) = $39.72.",
      ],
      table: {
        caption: "Same costs, three goals (eBay.com US, no buyer shipping)",
        headers: ["Goal", "Price to charge", "Profit", "Margin"],
        rows: [
          ["Break even", "$25.93", "$0.00", "0%"],
          ["Make $5 profit", "$31.71", "$5.00", "15.8%"],
          ["Keep a 30% margin", "$39.72", "$11.92", "30.0%"],
        ],
      },
      after: [
        "Notice that doubling the profit goal does not double the price. Because eBay takes a percentage of everything, each extra dollar of profit needs a little more than a dollar of price.",
      ],
    },
    {
      id: "inputs",
      title: "What to enter in the calculator",
      paragraphs: [
        "Accuracy depends on the inputs. Use the real cost of everything that leaves your account for this sale.",
      ],
      list: [
        "Product cost: what you pay the supplier for one unit, including any tax you cannot claim back.",
        "Delivery cost: what you pay to send the parcel, including supplier shipping if you dropship.",
        "Selling fee rate: the final value fee percentage for your category and marketplace.",
        "Fixed fee: the per-order fee. On eBay.com it is $0.30 for orders up to $10 and $0.40 above.",
        "Shipping charged to the buyer: if you charge it, it is part of the order total.",
        "Extra costs: packaging, ad rate, expected returns. Add them as a percentage or a fixed amount.",
      ],
    },
    {
      id: "tier",
      title: "The per-order fee changes the answer for cheap items",
      paragraphs: [
        "The per-order fee is a step, not a smooth curve. An order of $10.00 or less pays $0.30 and an order over $10.00 pays $0.40. For low-priced items this matters, because break-even can land near the $10 line. A good calculator tests both tiers and picks the one that holds. If your break-even is close to $10, check it by hand.",
        "Other marketplaces use different fixed fees and different rates. Pick the right marketplace in the calculator so the numbers match.",
      ],
    },
    {
      id: "use-cases",
      title: "Five ways sellers use break-even",
      paragraphs: [
        "These are the situations where the number saves money.",
      ],
      list: [
        "Setting a minimum price before you list. If competitors sell below your break-even, skip the product.",
        "Accepting or declining offers. Any offer below break-even is a loss, no matter how nicely it is worded. The best offer calculator uses the same logic with accept and decline thresholds.",
        "Running a sale. Check the discounted price against break-even before you launch it.",
        "Checking a supplier price rise. When your cost moves, so does break-even. Re-run the number.",
        "Deciding on ads. If your break-even is already close to the market price, there is no room for an ad rate.",
      ],
    },
    {
      id: "mistakes",
      title: "Mistakes that make break-even too low",
      paragraphs: [
        "The first is leaving out the fee on shipping. eBay's fee applies to the total sale amount, so shipping you charge the buyer increases the fee. The second is leaving out returns. If a small share of orders come back, you refund the sale but may not get the delivery cost back. Add a buffer.",
        "The third is using last month's cost. Supplier prices and carrier rates move. The fourth is forgetting that a seller level below standard adds a surcharge to the fee. If you have been below standard, include that surcharge in the fee rate.",
        "Finally, remember that break-even excludes your time. A price that pays exactly your costs still pays you nothing for the hours you worked.",
      ],
    },
    {
      id: "next",
      title: "What to do after you know your number",
      paragraphs: [
        "Compare break-even with the market. Search sold listings for the same item and see the price range that sells. If the normal selling price is well above your break-even, there is room. If it is at or below, the product is not worth listing at your cost.",
        "Then set a price that gives your target margin, not just a break-even. Use the profit calculator to see margin and return on cost at that price. If the numbers work, list it. If not, look for a lower supplier cost or a cheaper delivery method.",
      ],
    },
  ],
  faq: [
    { question: "What is the break-even price on eBay?", answer: "The lowest selling price at which profit is zero after eBay fees, item cost, delivery and other costs you entered." },
    { question: "How do I calculate break-even price?", answer: "Add landed cost and fixed fees, then divide by one minus the fee rate. If the buyer pays shipping, subtract it from the result." },
    { question: "Is break-even the same as the price I should charge?", answer: "No. It is the floor. Charge more so that you earn a profit and can absorb returns." },
    { question: "Why does the fee rate go in the denominator?", answer: "Because eBay takes a percentage of the total. Each dollar you charge keeps only one minus the fee rate after the percentage fee, so you need to charge more to cover costs." },
    { question: "Does break-even include shipping charged to the buyer?", answer: "Yes if you enter it. Shipping you collect is part of the order total, and the fee is calculated on it." },
    { question: "Does it include Promoted Listings?", answer: "You can add an ad rate as an extra cost. Use the Promoted Listings calculator to find the highest rate you can pay before a sale makes a loss." },
    { question: "How often should I re-check break-even?", answer: "Whenever your supplier price, carrier rate or fee level changes, and before a sale." },
    { question: "Is the result saved?", answer: "No. It runs in your browser and nothing you enter is stored on our servers." },
  ],
  related: ["profit-margin-calculator", "ebay-best-offer-calculator", "ebay-promoted-listings-calculator", "ebay-fee-calculator"],
  sources: [
    { label: "eBay.com selling fees (official)", url: "https://www.ebay.com/help/selling/fees-credits-invoices/selling-fees?id=4822" },
    { label: "Dropified: eBay dropshipping profit calculator (break-even definition)", url: "https://www.dropified.com/ebay-dropshipping-profit-calculator/" },
    { label: "Doba: eBay fees and profit calculator (tiered per-order fee)", url: "https://www.doba.com/free-tools/ebay-fees-calculator" },
  ],
};
