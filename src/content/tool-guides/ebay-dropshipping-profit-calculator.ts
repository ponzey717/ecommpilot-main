import type { ToolGuide } from "./types";

// Examples: eBay.com 13.6% + $0.40 per order. Supplier price $16, supplier shipping $6, selling price $40, no buyer shipping.
export const dropshipProfitGuide: ToolGuide = {
  checked: "22 December 2026",
  shortAnswer: "A $40 dropshipped sale with a $16 supplier price and $6 supplier shipping leaves $12.16 after eBay fees on eBay.com: a 30.4% margin. Add a 5% ad rate and profit falls to $10.16. Add a 5% share of orders lost to returns and it falls again. Enter your own numbers above to see profit per sale, break-even price and profit per month.",
  shotCaption: "The calculator with an example filled in: fees, profit per sale, margin, break-even price and profit per month.",
  sections: [
    { id: "what-it-does", title: "What the dropshipping profit calculator does", paragraphs: [
      "Dropshipping looks simple: you list an item, a buyer pays you, and your supplier ships it. The money side is less simple. eBay takes fees. Your supplier takes a price and a shipping charge. You may pay for ads, and some orders come back.",
      "This calculator puts all of that in one place. You pick your marketplace, enter the selling price and your supplier costs, and it shows profit per sale, margin, return on cost, your break-even price and profit per month.",
      "It uses the reviewed official fee rules for eBay US, UK and Australia, so the fee line follows eBay's published structure instead of a rough percentage.",
    ] },
    { id: "policy", title: "First, check that your model is allowed", paragraphs: [
      "eBay's dropshipping policy allows dropshipping from a wholesale supplier or of items you own. It does not allow buying an item from another retailer after your buyer pays and having it sent to your buyer. Read eBay's policy page before you list, because policies change.",
      "A calculator cannot tell you whether a supplier is suitable. It can only tell you whether the money works. Do both checks.",
    ] },
    { id: "inputs", title: "What to enter, field by field", paragraphs: [
      "Accuracy depends on the inputs. Use the real amounts you pay, not estimates from memory.",
    ], list: [
      "Selling price: the item price on your listing.",
      "Shipping charged to buyer: zero if you offer free shipping. If you charge it, the fee is calculated on the total.",
      "Supplier price: what you pay your supplier for one unit.",
      "Supplier shipping: what the supplier charges to send it to your buyer.",
      "Other cost per order: packing, payment fees outside eBay, currency conversion or tax you cannot reclaim.",
      "Ad rate: the percentage you pay on promoted sales. Leave zero if you do not advertise.",
      "Orders lost to returns: the share of orders where you refund the buyer and cannot recover the item.",
      "Orders per month: how many sales you expect, to estimate monthly profit.",
    ] },
    { id: "example", title: "Worked example", paragraphs: [
      "A $40 sale with free shipping. The supplier price is $16 and supplier shipping is $6, so landed cost is $22. On eBay.com the fee is 13.6% of $40, which is $5.44, plus $0.40. Fees are $5.84. Profit is $40 − $5.84 − $22 = $12.16, a 30.4% margin and a 55.3% return on cost.",
      "Now layer on the extras. A 5% ad rate costs $2.00, leaving $10.16. If 5% of orders are lost completely, the average cost is 5% of $22, which is $1.10, leaving about $9.06. The same product now earns 22.7% of the sale instead of 30.4%.",
    ], table: { caption: "One $40 sale, adding costs one at a time (eBay.com US)", headers: ["Step", "Profit per sale", "Margin"], rows: [
      ["Fees and landed cost only", "$12.16", "30.4%"],
      ["Plus 5% ad rate", "$10.16", "25.4%"],
      ["Plus 5% of orders lost to returns", "$9.06", "22.7%"],
    ] }, after: ["Each extra looks small. Together they take almost a third of the profit. That is why this calculator has fields for them."] },
    { id: "monthly", title: "Profit per month", paragraphs: [
      "Profit per sale only matters when you multiply it by volume. At $9.06 a sale and 50 orders a month, profit is $453. At $3.00 a sale it is $150. The calculator shows this so you can compare products by what they earn in a month, not only by margin.",
      "Use it to decide where to spend your time. A product that earns $9 a sale and sells 50 a month beats one that earns $20 a sale and sells 5 a month.",
    ] },
    { id: "break-even", title: "Your break-even price", paragraphs: [
      "The break-even price is the lowest price at which profit is zero after fees, ads, returns and costs. The calculator finds it by testing prices until profit reaches zero, which also handles the per-order fee tiers correctly.",
      "Compare it with sold prices for the same item. If the normal selling price is well above break-even, you have room. If it is close or below, the product does not work at this supplier price.",
    ] },
    { id: "supplier", title: "How to check a supplier before you trust the numbers", paragraphs: [
      "The calculator is only as good as your supplier's price and shipping. Check them before you rely on them.",
    ], list: [
      "Order a sample and note the real delivery time.",
      "Confirm the shipping charge for your buyer's country, not just the first quote.",
      "Ask how often prices and stock change, and how you will hear about it.",
      "Ask about returns: who pays, where the item goes, and how long a refund takes.",
      "Keep the supplier's price on the day you list, and re-run the calculator when it changes.",
    ] },
    { id: "returns", title: "How to estimate the returns allowance", paragraphs: [
      "Start with your own history if you have any. Count orders in the last three months where you refunded the buyer and did not get the item back in saleable condition. Divide by total orders. That is your rate.",
      "If you are new, use a cautious number such as 3% to 5% and adjust after a few months. Categories with fit or size problems tend to have more returns than plain standard goods. Treat any figure as a starting point, not a fact.",
    ] },
    { id: "improve", title: "Five ways to raise dropshipping profit", paragraphs: [
      "If the result is thin, these levers usually help more than a price rise alone.",
    ], list: [
      "Negotiate supplier price at higher volumes.",
      "Compare supplier shipping options for the same item.",
      "Test a slightly higher price, especially on items with few competitors.",
      "Improve the title and photos so you need less ad spend.",
      "Drop products whose profit per month is lowest.",
    ] },
    { id: "pricing-rules", title: "A simple pricing routine you can repeat", paragraphs: [
      "Good dropshipping sellers do not guess prices. They follow the same short routine for every product, so the numbers can be compared.",
      "First, find the normal sold price for the exact item. Second, enter your real supplier price and shipping. Third, add your usual ad rate and a cautious returns share. Fourth, read the profit per sale and the break-even price. Fifth, decide whether the gap between the normal sold price and break-even is wide enough to be worth your time.",
    ], list: [
      "Write down your minimum profit per sale before you start. For many sellers this is a fixed amount, not only a percentage.",
      "Skip any product where the normal sold price is within a few percent of break-even.",
      "Re-run the numbers when the supplier changes price or shipping.",
      "Review each live product once a month and end the ones that no longer clear your minimum.",
    ] },
    { id: "free-shipping", title: "Free shipping or buyer pays?", paragraphs: [
      "Most dropshippers fold supplier shipping into the item price and offer free shipping, because buyers tend to favour it. The trade-off is that the eBay fee is then charged on the full amount, which is the same fee base as when shipping is charged separately.",
      "Try both in the calculator. Enter the shipping charged to the buyer in one run and leave it at zero in the other, adjusting the item price so the buyer's total is the same. You will usually find the profit is almost the same, so choose the layout that converts better for your category.",
    ] },
    { id: "markets", title: "US, UK and Australia differ", paragraphs: [
      "Each marketplace has its own fee rates, fixed fees and tax rules, and the calculator uses the reviewed official figures for each. Switching the marketplace at the top also switches the currency symbol.",
      "In the UK and Australia, sales tax on your supplier purchase may or may not be reclaimable depending on whether you are registered. If it is not reclaimable, include it in the supplier price or the other cost field. Ask an accountant if you are unsure, because tax rules are outside what a calculator can decide.",
    ] },
    { id: "scale", title: "What changes when you grow", paragraphs: [
      "As volume rises, small percentages become real money. A returns share of 2% on 500 orders a month is ten lost orders. An ad rate of 8% on a $40 product is $3.20 a sale. The calculator multiplies profit by your monthly orders, so you can see how much a one-point change in ad rate or returns is worth over a month.",
      "It also shows the opposite risk. If your margin is thin, a rise in supplier price of a dollar can remove most of your profit. Keep a note of the last price you checked for each product, and check again before you scale up.",
    ] },
    { id: "mistakes", title: "Mistakes that make dropshipping profit look better than it is", paragraphs: [
      "The most common is leaving out supplier shipping. The second is ignoring ads and returns. The third is using the item price as the fee base when shipping or tax is part of it. The fourth is using last month's supplier price.",
      "Finally, avoid pricing only to match the lowest competitor. If the lowest price is below your break-even, you cannot match it without losing money.",
    ] },
  ],
  faq: [
    { question: "How do I calculate dropshipping profit on eBay?", answer: "Add the item price and any shipping charged to the buyer. Subtract eBay fees, any ad fee, the supplier price, supplier shipping and other costs. What remains is profit per sale." },
    { question: "Does eBay allow dropshipping?", answer: "eBay allows dropshipping from a wholesale supplier or of items you own. Check eBay's current policy before you list." },
    { question: "What margin should I aim for?", answer: "There is no official figure. Many sellers aim for at least 15% to 20% after fees, adjusted for returns and volume." },
    { question: "How is the break-even price worked out?", answer: "The calculator tests prices until profit is zero after fees, ads, returns and costs." },
    { question: "What does orders lost to returns mean?", answer: "The share of orders where you refund the buyer and cannot recover the item. Its cost is spread across all orders." },
    { question: "Does it work for UK and Australia?", answer: "Yes. Choose the marketplace at the top. Each uses its own reviewed fee rules and currency." },
    { question: "Is my data saved?", answer: "No. The calculation runs in your browser." },
    { question: "Why is my real profit different?", answer: "Common reasons are category rates, seller-level surcharges, currency conversion and supplier price changes. Compare your eBay statement with the calculator." },
  ],
  related: ["profit-margin-calculator", "ebay-break-even-calculator", "ebay-return-cost-calculator", "ebay-promoted-listings-calculator"],
  sources: [
    { label: "eBay dropshipping policy", url: "https://www.ebay.com/help/selling/posting-items/setting-postage-options/drop-shipping?id=4176" },
    { label: "eBay.com selling fees (official)", url: "https://www.ebay.com/help/selling/fees-credits-invoices/selling-fees?id=4822" },
    { label: "Dropified: eBay dropshipping profit calculator", url: "https://www.dropified.com/ebay-dropshipping-profit-calculator/" },
  ],
};
