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
  { heading: "Category rates: why 13.6% is not the whole story", paragraphs: [
    "The 13.6% rate is the standard rate on eBay.com, but eBay sets different rates for some categories. If you sell in one of them, using 13.6% will give the wrong profit. Always read the category line on eBay's fee page before you price.",
    "These rates come from eBay's own US fee page, checked on 22 December 2026. Books, Magazines, Movies, TV and Music pay 15.3% up to $7,500. Women's Bags and Handbags pay 15% up to $2,000 and 9% above that. Jewelry (except watches) pays 15% up to $5,000 and 9% above that. Watches, parts and accessories pay 15% up to $1,000, 6.5% from $1,000 to $7,500 and 3% above that. Coins and Paper Money (not bullion) pay 13.25% up to $7,500. Guitars and Basses pay 6.7% up to $7,500. Some categories change the fee structure, so read the full line for yours.",
    "Here is a plain example. A $20 book with no shipping charged pays 15.3% ($3.06) plus $0.40, a total of $3.46. The same $20 in a standard category pays $2.72 plus $0.40, a total of $3.12. On a thin-margin item, that difference of $0.34 matters.",
    "A handbag that sells for $2,500 pays 15% on the first $2,000 ($300.00) and 9% on the remaining $500 ($45.00), plus $0.40. The final value fee is $345.00. That is lower than a flat 15% would suggest.",
  ], table: { caption: "Selected eBay.com category rates (per eBay fee page, checked 22 December 2026)", headers: ["Category", "Rate on the lower band", "Rate above the band"], rows: [
    ["Most categories", "13.6% up to $7,500", "2.35%"],
    ["Books, Magazines, Movies, TV, Music", "15.3% up to $7,500", "2.35%"],
    ["Women's Bags and Handbags", "15% up to $2,000", "9%"],
    ["Jewelry (except watches)", "15% up to $5,000", "9%"],
    ["Watches, parts and accessories", "15% up to $1,000", "6.5% to $7,500, then 3%"],
    ["Coins and Paper Money (not bullion)", "13.25% up to $7,500", "2.35%"],
    ["Bullion", "13.6% up to $7,500", "7%"],
    ["Guitars and Basses", "6.7% up to $7,500", "2.35%"],
  ] } },
  { heading: "Special case: athletic shoes", paragraphs: [
    "Athletic shoes have their own rule on eBay.com. If the sale total is $150 or more, the final value fee is 8% and the per-order fee does not apply. If the sale total is under $150, the standard 13.6% applies.",
    "This creates a cliff. A pair that sells for $149 pays $20.26 plus $0.40, a total of $20.66, and the seller keeps $128.34. A pair that sells for $150 pays $12.00, and the seller keeps $138.00. Always check the current rule on eBay's page before you rely on this, because eBay can change it.",
  ] },
  { heading: "Surcharges and penalty fees", paragraphs: [
    "Two surcharges can raise your fee rate. Both depend on how your account performs, so they are the fees you control most.",
    "The Below Standard surcharge on eBay.com adds 6% to the final value fee for the following month. It rises to 7% after four or more months in a row. The item not as described surcharge adds 5% on final value fees in the affected categories when your rate is Very High, rising to 6% after four or more months.",
    "Here is what that does to a $40 order with free shipping. At the normal 13.6%, fees are $5.84. With the 6% surcharge, the rate is 19.6%, and fees are $8.24. That is $2.40 more on one order. If your margin was $6, you lost most of it.",
    "The fix is not a fee trick. It is service. Ship on time, describe items accurately and answer buyers fast. Check your seller level in Seller Hub each month so you are never surprised.",
  ] },
  { heading: "International sales", paragraphs: [
    "On eBay.com, the international fee is 1.65% of the total sale amount. It applies when you are not using eBay International Shipping and either the delivery address or the buyer's registered address is outside the US. eBay says it does not apply to eligible items if your registered address is in the US and you use eBay International Shipping.",
    "On a $40 order shipped abroad, 1.65% is $0.66. Fees become $6.50 instead of $5.84. It looks small, but add it to the price of cross-border shipping and customs risk before you offer worldwide delivery.",
  ] },
  { heading: "Ads, shipping labels and other costs outside the sale fees", paragraphs: [
    "Promoted Listings is optional, and its rate is your choice. If you set a 5% ad rate and the sale came through the ad, a $40 order adds $2.00. Total fees become $7.84 instead of $5.84. Our Promoted Listings calculator shows what that does to your profit.",
    "Shipping labels bought through eBay can carry their own cost. eBay says these appear on your monthly financial statement. Treat the label price as a cost of the order, separate from the fees.",
    "Insertion fees apply only when you go past your free listings. On eBay.com, non-Store sellers get 250 free listings a month and then pay $0.35 per listing. Insertion fees past the free allowance are not refunded if the item does not sell. Store subscribers have different fees and more free listings, so check eBay's Store fees page against your volume.",
    "eBay also says you do not need to worry about separate third-party payment processing fees. They are covered by the final value fee. You will still see taxes: local sales tax, VAT or GST may apply to eBay fees, shown on your tax invoice.",
  ] },
  { heading: "Insertion fees and listing upgrades on eBay.com", paragraphs: [
    "Insertion fees are the fees you pay to list, before anything sells. eBay's page says the first 250 listings each month are free. After that, most categories charge $0.35 per listing. Store subscribers get more free listings.",
    "Here is a simple example. You list 300 items in a month without a Store. The first 250 are free. The other 50 cost $0.35 each, so the bill is $17.50. If none of those 50 sell, you still pay it, because insertion fees are not refunded when an item does not sell.",
    "Some details catch new sellers out. The fee is charged per listing and per category. A relist is a new listing, so it is charged again. A Good Til Cancelled listing renews every month, and insertion and upgrade fees are charged on each renewal once you are past your free allowance. A variation listing counts once, not once per variation.",
    "A few categories are different. eBay lists Guitars and Basses as free to list, and Athletic Shoes as free when the starting price is $150 or more. Real Estate and some Business and Industrial categories have much higher listing fees, so read your category line before you list.",
    "Optional upgrades cost extra. For fixed-price listings, eBay lists Bold at $4.00, Gallery Plus at $1.00 and Subtitle at $2.00 for items up to $150, or $6.00 above that. Auction-style listings have their own prices, and a reserve price costs the greater of $5.00 or 7.5% of the reserve, charged whether or not the item sells. Most sellers do not need upgrades. Add one only if you can show it pays for itself.",
    "Adding a second category is also an upgrade. You pay another insertion fee, and if the item sells, the higher final value fee of the two categories applies. Free extras include up to 24 photos and scheduled start times.",
  ] },
  { heading: "How the per-order fee works when a buyer buys several items", paragraphs: [
    "The per-order fee is charged per order, not per item. eBay defines an order as the items one buyer buys from you with the same shipping method. That helps you when buyers combine items.",
    "Take three $8 items bought together as one order of $24. The final value fee is 13.6% of $24, which is $3.26. The order is over $10, so the per-order fee is $0.40. Total fees are $3.66. If the same three items sold in three separate orders, each would pay $1.09 plus $0.30, and the total would be $4.16. Combined orders save $0.50 here.",
    "This is a good reason to offer combined shipping on low-priced items. The buyer saves on delivery, and you save on the fixed fee. It also means your fee for a small item can look different on each order, depending on what else the buyer added.",
  ] },
  { heading: "Which shipping amounts are inside the fee base", paragraphs: [
    "Earlier we said shipping you charge counts toward the fee. eBay's page lists exceptions, and they matter if you offer fast or international delivery.",
    "If you offer free domestic shipping, there is no final value fee on shipping, because you charged none. If you offer one-day or international shipping and also a cheaper domestic option, the fee is based on the cheapest domestic option. For eBay International Shipping, the fee is based on your cost to ship to the US hub. Sneakers with a free Authenticity Guarantee label also pay no final value fee on shipping.",
    "The sale total also includes handling charges, sales tax collected and other applicable fees. Read your own sale in Seller Hub to see what eBay counted. Do not assume that the rule you remember is the one in force. Check the date on the fee page.",
  ] },
  { heading: "Tiered rates worked out: watches, bullion and handbags", paragraphs: [
    "Tiered rates look harder than they are. You apply each rate only to its own slice of the price.",
    "A watch that sells for $500 pays 15% on all of it, which is $75.00, plus $0.40. Fees are $75.40. A watch that sells for $2,000 pays 15% on the first $1,000 ($150.00) and 6.5% on the next $1,000 ($65.00), plus $0.40. Fees are $215.40, an effective rate of about 10.8%. The higher the price, the lower the effective rate.",
    "Bullion works in the opposite way to most categories. eBay lists 13.6% up to $7,500 and 7% above. On a $8,000 sale, the fee is $1,020.00 plus $35.00 on the extra $500, a total of $1,055.00 before the per-order fee. In a standard category the same sale would cost $1,031.75.",
    "The lesson: never apply one rate to a whole price. Find your category, find the bands, and work slice by slice. Our fee calculator does this for you.",
  ] },
  { heading: "Charges many sellers forget: disputes, off-eBay deals and currency conversion", paragraphs: [
    "Some charges appear only when something goes wrong, so they are easy to leave out of a plan. On eBay.com, a dispute fee of $20.00 applies each time you are found responsible for a dispute, such as a chargeback. On eBay Australia it is $24.20 including GST.",
    "Taking a sale outside eBay is also costly. eBay says that if you buy or sell outside the platform, it can charge the final value fee on the total sale amount even if the item does not sell through eBay. It is against the rules, and the fee is the smaller problem. Your account is at risk.",
    "Currency conversion is another line. eBay's pages list a 3.25% seller currency conversion charge for sellers registered in the US and in Australia. Read the page for when it applies to your account. If you do not sell in your home currency, add it to your plan.",
    "Finally, if you refund a buyer or cancel a sale, eBay says you may be able to get fee credits under its fee credits policy. The page does not give exact amounts, so check your statement after a refund and ask eBay if a credit is missing. Do not assume that fees come back automatically.",
  ] },
  { heading: "Australia: GST and what is shown on the fee page", paragraphs: [
    "On eBay Australia, fees are shown including GST unless you hold tax-exempt status. GST is 10% on eBay fees. That is why the international fee shows as 3% including GST and the Below Standard surcharge as 5.5%.",
    "If you are registered for GST, you may be able to claim it back on fees. Ask an accountant, because the rules depend on your business. Separate pages cover Pro seller rates, so check which plan you are on before you copy a number.",
  ] },
  { heading: "A monthly routine to keep your eBay seller fees in check", paragraphs: [
    "Fees are not a one-time lesson. Rates, free-listing allowances and surcharges change, and so does your own mix of sales. A short routine each month keeps you ahead.",
  ], bullets: [
    "Open the fee page for each marketplace you sell on and note the date you checked.",
    "Pick one order and recalculate its fees by hand. Compare with your statement.",
    "Count your listings. Are you close to the free allowance?",
    "Check your seller level in Seller Hub, so a surcharge never takes you by surprise.",
    "Review your ad rate against the profit left on each product.",
    "Look at your lowest-margin products. Do the fees still leave a profit?",
    "Update your spreadsheet or calculator with any new rate.",
  ] },
  { heading: "eBay UK fees in more detail", paragraphs: [
    "On eBay UK, business sellers pay a final value fee that depends on category. eBay's page lists 9.9% for Books and Music, 10.9% for Antiques, Art and Baby, 11.9% for Clothes, Shoes and Accessories and 12.9% for Everything Else and Crafts. Jewellery and Watches use a tiered rate of 14.9% up to GBP 1,000 and 4% above that.",
    "A per-order fee of GBP 0.30 applies to orders of GBP 10 or less and GBP 0.40 to orders above that. eBay also lists a regulatory operating fee of 0.35% of the total sale, including item price, postage and taxes. The page says fees are shown excluding VAT.",
    "Example: a GBP 40 sale in a 12.9% category pays GBP 5.16, plus GBP 0.14 regulatory fee, plus GBP 0.40, a total of GBP 5.70 before VAT on fees. Insertion fees depend on your Shop plan: with no Shop, listings cost 30p each. International fees depend on the buyer's region: 1.05% for the Eurozone and Northern Europe, 1.8% for the US and Canada and 2.0% elsewhere, when you do not use eBay International Shipping.",
    "The UK Below Standard surcharge adds 6 percentage points, rising to 7 after four months. Private sellers have a different fee page, so confirm which account type you have.",
  ] },
  { heading: "eBay Australia fees in more detail", paragraphs: [
    "On eBay Australia, the rules depend on where you are registered and whether you have a Pro plan. For Australia-registered sellers without Pro, eBay's page says there is no final value fee while you are eligible, and free selling applies if you sold AU$25,000 or less in the past 12 months. Listing fees are free up to 250,000 listings a month. An international sales fee of 3% including GST applies when the delivery address is outside Australia.",
    "GST of 10% applies to eBay fees for Australia-registered sellers. Pro seller rates are on a separate eBay page, so we do not state them here. The Below Standard surcharge is 5.5% including GST, rising to 6.6% after four months.",
  ] },
];
