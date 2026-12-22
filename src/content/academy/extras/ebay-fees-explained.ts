import type { GrowthGuide } from "@/content/growth-guides";

type Section = GrowthGuide["sections"][number];

// Four seller profiles, all on eBay.com at 13.6% + $0.40 (or $0.30 up to $10). Arithmetic checked by script.
export const feesExtra: Section[] = [
  { heading: "Four sellers, four very different results", paragraphs: [
    "Fees feel abstract until you see them on real sales. Here are four typical sellers on eBay.com. None of them is special. They only differ in what they sell and what it costs them.",
    "The casual seller clears a wardrobe. They sell a used jacket for $60 and paid nothing for it, so the item cost is zero. Fees are $8.16 plus $0.40, a total of $8.56. They keep $51.44. For them, fees are a cost of doing business, and the work is the only other cost.",
    "The thrift reseller buys items cheaply and sells them on. They sell a $35 item with free shipping that cost $8, with $6 to deliver. Fees are $4.76 plus $0.40, a total of $5.16. Profit is $35 − $5.16 − $14 = $15.84, a 45.3% margin. Cheap sourcing makes fees easy to carry.",
    "The dropshipper sells a $28 item with a landed cost of $17. Fees are $3.81 plus $0.40, about $4.21. Profit is about $6.79, a 24.3% margin. A few small mistakes, such as a $2 ad fee or a return, would cut that sharply.",
    "The high-value seller sells a $1,200 camera that cost $900, with $20 delivery. Fees are $163.20 plus $0.40, a total of $163.60. Profit is $116.40, a 9.7% margin. The dollar profit is large, but the percentage is thin, so one return could erase it.",
  ], table: { caption: "Four sellers on eBay.com (13.6% plus per-order fee)", headers: ["Seller", "Sale price", "Total fees", "Costs", "Profit", "Margin"], rows: [
    ["Casual (used jacket)", "$60.00", "$8.56", "$0.00", "$51.44", "85.7%"],
    ["Thrift reseller", "$35.00", "$5.16", "$14.00", "$15.84", "45.3%"],
    ["Dropshipper", "$28.00", "$4.21", "$17.00", "$6.79", "24.3%"],
    ["High-value (camera)", "$1,200.00", "$163.60", "$920.00", "$116.40", "9.7%"],
  ] } },
  { heading: "How to read your eBay statement", paragraphs: [
    "Your statement shows each order and the fees taken from it. You do not need to be an accountant to read it. Look for four things: the order total, the final value fee, the per-order fee and any other line, such as an ad fee or a surcharge.",
    "Check one order each month by hand. Take the order total, multiply by your category rate, add the per-order fee and compare with the statement. If the numbers match, your model is right. If they do not, the difference tells you what you missed. Common causes are an ad fee, a surcharge, a different category rate or shipping and tax in the fee base.",
    "Keep a simple spreadsheet with a row per order: sale total, fees, item cost, delivery cost and profit. After a month you will know your real margin, not an estimate.",
  ] },
  { heading: "A fee checklist before you list", paragraphs: [
    "Use this short checklist when you price a new product. It takes two minutes and prevents most surprises.",
  ], bullets: [
    "Which marketplace am I selling on, and which fee page applies?",
    "What is the final value fee rate for my category?",
    "What is the per-order fee for this price?",
    "Does the fee base include shipping I charge and tax eBay collects?",
    "Will I run ads on this item? If so, at what rate?",
    "Is my seller level safe, or could a surcharge apply?",
    "What is my break-even price, and is it below the sold price?",
  ] },
  { heading: "Words you will see on fee pages", paragraphs: [
    "Fee pages use a few terms that are easy to confuse. These are the plain meanings.",
  ], bullets: [
    "Final value fee: the percentage eBay takes from the total sale amount when an item sells.",
    "Per-order fee: a fixed amount added to each order.",
    "Insertion fee: a fee to list an item, charged after your free listings are used up.",
    "Total sale amount: item price plus shipping charged to the buyer, plus tax where eBay collects it.",
    "Ad rate: the percentage you choose to pay on sales that come through Promoted Listings.",
    "Seller level: eBay's rating of your account health, such as Top Rated, Above Standard or Below Standard.",
    "Surcharge: an extra percentage added to the fee when your seller level or a defect rate is poor.",
  ] },
  { heading: "Fees across currencies and sites", paragraphs: [
    "If you sell on more than one eBay site, remember that each has its own fee schedule, currency and tax treatment. A rate that is right for eBay.com is wrong for eBay UK. The calculator lets you pick the marketplace, so use it each time instead of reusing numbers.",
    "Currency matters too. If you buy stock in one currency and sell in another, the exchange rate and any bank charge change your real cost. Add them to your landed cost, or your profit will look better than it is.",
  ] },
];
