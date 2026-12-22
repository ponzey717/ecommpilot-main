import type { GrowthGuide } from "@/content/growth-guides";

// Fee figures: eBay.com selling fees and store selling fees help pages, checked 22 December 2026. All examples are plain arithmetic computed by script.
export const guide: GrowthGuide = {
  slug: "ebay-final-value-fees-by-category",
  title: "eBay Final Value Fee Calculator: Rates by Category",
  description: "Use this eBay final value fee calculator guide to find your rate by category, add the per-order fee, and work out your price and profit with worked examples.",
  primaryKeyword: "ebay final value fee calculator",
  region: "US (eBay.com)",
  status: "published",
  datePublished: "2027-01-16T06:00:00Z",
  dateModified: "2026-12-22",
  topic: "Fees",
  readingMinutes: 17,
  lead: "The final value fee is the biggest fee on most eBay sales. On eBay.com it is a percentage of the total sale amount, plus a small fee per order. The percentage changes by category. This guide gives you the rates, the formula, a table of worked examples and the reverse formula, so you can check any calculator and set prices with confidence.",
  introSummary: "To calculate the eBay final value fee, take the total sale amount (item price, shipping you charge and tax eBay collects), multiply it by your category rate, then add the per-order fee. In most US categories that is 13.6% up to $7,500, plus $0.30 on orders of $10 or less or $0.40 above $10.",
  processFlowTitle: "How to calculate the final value fee",
  processFlow: ["Find the total sale amount", "Find your category rate", "Multiply total by rate", "Add the per-order fee", "Subtract fees from the total"],
  sections: [
    {
      heading: "1. What the final value fee is",
      paragraphs: [
        "The final value fee is what eBay charges you when an item sells. You do not pay it when an item sits unsold. It is the main selling fee for almost every seller.",
        "On eBay.com the fee has two parts. The first is a percentage of the total sale amount. The second is a fixed per-order fee. Together they make up what most people mean by eBay fees.",
        "The percentage depends on the category you list in. Most categories use 13.6%. Some use more and some use less. Heavy equipment, guitars and a few other categories have much lower rates. Books, movies and music have a higher one.",
        "Use the calculator below to try your own numbers. Then read on, because the rest of this guide shows how the fee is built, so you can check any calculator and not just trust it.",
      ],
      widget: "fee-check",
    },
    {
      heading: "2. The formula, step by step",
      paragraphs: [
        "Here is the whole calculation for a normal sale in a category with a flat rate.",
        "Step one: find the total sale amount. This is the item price plus any shipping you charge the buyer, plus sales tax where eBay collects it.",
        "Step two: multiply the total by the category rate. For most categories the rate is 0.136.",
        "Step three: add the per-order fee. It is $0.30 if the order total is $10.00 or less, and $0.40 if the order total is above $10.00.",
        "Step four: subtract the result from the total sale amount to see what eBay leaves you before your own costs.",
        "In short: final value fee = total sale amount x category rate. Total eBay fee = final value fee + per-order fee.",
        "eBay's own help page lists these two parts as the final value fee and the per-order fee. We use the same names in this guide.",
      ],
    },
    {
      heading: "3. What counts as the total sale amount",
      paragraphs: [
        "This is where most new sellers go wrong. The fee is not charged on the item price alone. eBay says the final value fee is calculated on the total amount of the sale. That includes the item price, the shipping and handling you charge, and sales tax where it applies.",
        "Here is why it matters. You sell an item for $40 and offer free shipping. The total is $40. The fee at 13.6% is $5.44. Now you sell the same item for $40 and charge $5 shipping. The total is $45. The fee is $6.12. The extra $0.68 is the percentage on your shipping charge.",
        "The reverse is also true. What you pay for the shipping label does not reduce the total. If you charge $5 and the label costs $7, the fee is still based on the $5 you charged. You pay the $2 gap yourself.",
        "Discounts you give reduce the total sale amount, so they also reduce the fee. A discount of $5 on a $40 item takes the total to $35 before shipping.",
        "There is one shipping detail worth knowing. eBay says that if you offer a cheaper domestic shipping option, the fee is based on that option. It also says that if you offer free domestic shipping, there is no final value fee on shipping for eBay International Shipping. If you sell internationally, read that part of the eBay help page before you price.",
      ],
      bullets: [
        "Item price counts.",
        "Shipping and handling you charge the buyer count.",
        "Sales tax collected by eBay counts.",
        "Your own label cost does not reduce the fee base.",
        "Discounts lower the order total, so they usually lower the fee.",
      ],
    },
    {
      heading: "4. Final value fee rates by category on eBay.com",
      paragraphs: [
        "The table below lists the rates shown on eBay's US selling fees page when we checked it on 22 December 2026. It is for sellers without a Store subscription, or with a Starter Store. Rates can change, so always compare with the live page before you rely on a figure.",
        "Most categories fall in the first row. If your item is in a special category, find it in the table. If it is not listed, it is most likely in the first row, but check the live page for your exact category.",
        "In the table, the per-order fee is added on top of every row except where it says otherwise.",
      ],
      table: {
        caption: "eBay.com final value fee rates (no Store subscription). Source: eBay selling fees page, checked 22 December 2026.",
        headers: ["Category", "Rate on the total sale amount"],
        rows: [
          ["Most categories", "13.6% up to $7,500 per item, then 2.35% on the part above"],
          ["Books & Magazines; Movies & TV; Music (not vinyl records or NFTs)", "15.3% up to $7,500, then 2.35% above"],
          ["Coins & Paper Money (not bullion); Comic Books & Memorabilia; Non-Sport Trading Cards; Sports Trading Cards; Collectible Card Games", "13.25% up to $7,500, then 2.35% above"],
          ["Coins & Paper Money: Bullion", "13.6% if the sale is $7,500 or less; 7% if over $7,500"],
          ["Women's Bags & Handbags", "15% if $2,000 or less; 9% if over $2,000"],
          ["Jewelry & Watches (not Watches, Parts & Accessories)", "15% if $5,000 or less; 9% if over $5,000"],
          ["Watches, Parts & Accessories", "15% up to $1,000; 6.5% from $1,000 to $7,500; 3% above $7,500"],
          ["Guitars & Basses", "6.7% up to $7,500, then 2.35% above"],
          ["Men's and Women's Athletic Shoes", "13.6% if under $150; 8% with no per-order fee if $150 or more"],
          ["Heavy Equipment, Commercial Printing Presses, Food Trucks, Trailers and Carts", "3% up to $15,000, then 0.5% above"],
          ["NFT categories (Art, CCG, Emerging, Movie, Music, Non-Sport and Sport Trading Card NFTs)", "5%"],
        ],
      },
    },
    {
      heading: "5. How tiered rates work above $7,500",
      paragraphs: [
        "Most categories have two rates. The main rate applies up to $7,500 per item. A lower rate of 2.35% applies to the part above $7,500. The rate drops only on the extra part. It does not apply to the whole sale.",
        "Here is a worked example. You sell one item for a total of $9,000 in a category with the standard rates. The first $7,500 pays 13.6%, which is $1,020.00. The remaining $1,500 pays 2.35%, which is $35.25. The final value fee is $1,055.25. Add the $0.40 per-order fee and the total is $1,055.65. That is 11.73% of the sale.",
        "eBay states these tiers are calculated per item. For a multi-quantity order, check the help page for how the tiers apply, because we do not want to guess at it.",
        "Some categories in the table use a different kind of wording, such as 15% if the sale is $2,000 or less and 9% if it is over $2,000. Read those rows on the live page before you work out a sale above the threshold. The examples in this guide stay below those thresholds, so they do not depend on how the higher tier is applied.",
      ],
    },
    {
      heading: "6. The per-order fee",
      paragraphs: [
        "The per-order fee is a small fixed amount added to every order. It is $0.30 for orders of $10.00 or less. It is $0.40 for orders above $10.00.",
        "It is charged per order, not per item. If a buyer buys two items from you in one order, you pay the fee once for that order.",
        "The fee has a clear effect on cheap items. Here is the effect on small orders at the standard 13.6% rate.",
      ],
      table: {
        caption: "Total eBay fee on small orders at 13.6% (computed by script)",
        headers: ["Order total", "13.6% fee", "Per-order fee", "Total fee", "Fee as % of order"],
        rows: [
          ["$5.00", "$0.68", "$0.30", "$0.98", "19.60%"],
          ["$8.00", "$1.09", "$0.30", "$1.39", "17.38%"],
          ["$10.00", "$1.36", "$0.30", "$1.66", "16.60%"],
          ["$10.01", "$1.36", "$0.40", "$1.76", "17.58%"],
          ["$15.00", "$2.04", "$0.40", "$2.44", "16.27%"],
          ["$25.00", "$3.40", "$0.40", "$3.80", "15.20%"],
        ],
      },
    },
    {
      heading: "7. Worked examples at ten price points",
      paragraphs: [
        "These examples use the standard 13.6% rate, the 2.35% rate above $7,500 and the per-order fee. We computed every figure by script. The order total includes any shipping you charge. We did not add sales tax here. Section 8 shows how tax changes the answer.",
        "Read the last column. It shows what eBay leaves you before you pay for the item, the label or anything else.",
      ],
      table: {
        caption: "Final value fee at the standard rate, by order total (computed by script)",
        headers: ["Order total", "Final value fee", "Per-order fee", "Total eBay fee", "Fee as % of order", "Left after eBay fees"],
        rows: [
          ["$8.00", "$1.09", "$0.30", "$1.39", "17.38%", "$6.61"],
          ["$10.00", "$1.36", "$0.30", "$1.66", "16.60%", "$8.34"],
          ["$10.01", "$1.36", "$0.40", "$1.76", "17.58%", "$8.25"],
          ["$25.00", "$3.40", "$0.40", "$3.80", "15.20%", "$21.20"],
          ["$50.00", "$6.80", "$0.40", "$7.20", "14.40%", "$42.80"],
          ["$100.00", "$13.60", "$0.40", "$14.00", "14.00%", "$86.00"],
          ["$250.00", "$34.00", "$0.40", "$34.40", "13.76%", "$215.60"],
          ["$1,000.00", "$136.00", "$0.40", "$136.40", "13.64%", "$863.60"],
          ["$7,500.00", "$1,020.00", "$0.40", "$1,020.40", "13.61%", "$6,479.60"],
          ["$9,000.00", "$1,055.25", "$0.40", "$1,055.65", "11.73%", "$7,944.35"],
        ],
      },
      subsections: [
        {
          heading: "What the table shows",
          paragraphs: [
            "The effective rate is highest on cheap orders. A $5 order loses 19.6% to fees. A $100 order loses 14%. The reason is the fixed per-order fee. It matters less as the order grows.",
            "Look at the jump between $10.00 and $10.01. The order is one cent larger, but the fee goes up by ten cents, because the per-order fee moves from $0.30 to $0.40. If you can price an item at exactly $10.00 total, you pay less. This is a small edge, but on a high-volume cheap item it adds up.",
            "Above about $7,500 the effective rate falls, because the 2.35% rate takes over on the extra part.",
          ],
        },
      ],
    },
    {
      heading: "8. A worked example with shipping and sales tax",
      paragraphs: [
        "Now a more realistic order. You sell a $50 item and charge $5 shipping. The buyer is in a state where sales tax applies. We assume 8% tax on the full $55, which is $4.40. That tax rate is only an assumption for this example. Real rates depend on the buyer's location.",
        "The total sale amount is $59.40. eBay's fee page says the fee is based on the total amount, including shipping and sales tax. So the final value fee is 13.6% of $59.40, which is $8.08. The per-order fee is $0.40. The total eBay fee is $8.48.",
        "Notice that you did not keep the $4.40 of tax. eBay collects it for the tax authority. But you did pay a fee on it. This is a hidden cost that many calculators leave out. Our eBay fee calculator lets you enter the tax paid by the buyer so you can see the effect.",
        "Compare the same order without tax. The total is $55. The fee is 13.6% of $55, which is $7.48, plus $0.40, a total of $7.88. The tax added $0.60 to your fees.",
        "The lesson is simple. Always start from the total the buyer pays, not the price on your listing. If your calculator only asks for item price, it is leaving out part of the fee base.",
      ],
    },
    {
      heading: "9. How your category changes the fee on a $100 sale",
      paragraphs: [
        "The same $100 order costs different fees in different categories. This table uses a $100 order total and adds the $0.40 per-order fee. It does not include the athletic shoe case, because that row works differently.",
      ],
      table: {
        caption: "Fee on a $100 order total by category rate (computed by script)",
        headers: ["Category", "Rate", "Final value fee", "Plus $0.40 per order", "You keep before costs"],
        rows: [
          ["Most categories", "13.6%", "$13.60", "$14.00", "$86.00"],
          ["Books & Magazines, Movies & TV, Music", "15.3%", "$15.30", "$15.70", "$84.30"],
          ["Coins & Paper Money (not bullion), trading cards", "13.25%", "$13.25", "$13.65", "$86.35"],
          ["Women's Bags & Handbags; Jewelry & Watches", "15%", "$15.00", "$15.40", "$84.60"],
          ["Watches, Parts & Accessories (up to $1,000)", "15%", "$15.00", "$15.40", "$84.60"],
          ["Guitars & Basses", "6.7%", "$6.70", "$7.10", "$92.90"],
          ["Heavy Equipment and similar", "3%", "$3.00", "$3.40", "$96.60"],
        ],
      },
      subsections: [
        {
          heading: "The athletic shoe rule",
          paragraphs: [
            "Athletic shoes follow a special rule on eBay.com. If the sale is $150 or more, the rate is 8% and there is no per-order fee. On a $150 sale that is $12.00. If the sale is under $150, the rate is 13.6% plus the per-order fee. On a $120 sale that is $16.32 plus $0.40, a total of $16.72.",
            "This means a $120 pair of shoes pays more in fees than a $150 pair. The threshold is on the sale, so check how your total is built before you rely on it.",
          ],
        },
        {
          heading: "Why the category choice matters",
          paragraphs: [
            "Choose the category that truly fits your item. Do not pick one because the rate is lower. eBay's help page says that when you list in two categories, the higher final value fee is charged if the item sells. Listing in the wrong category also hurts search and may break eBay's rules.",
            "If you sell in several categories, calculate each one on its own. A single average rate hides real differences, and those differences decide which products are worth your time.",
          ],
        },
      ],
    },
    {
      heading: "10. Store subscriptions and the final value fee",
      paragraphs: [
        "An eBay Store changes the fee. Store plans from Basic upward use lower rates in many categories, and they come with more free listings. eBay's store fees page lists these monthly prices: Starter $7.95 on monthly renewal or $4.95 on yearly renewal, Basic $27.95 or $21.95, Premium $74.95 or $59.95, Anchor $349.95 or $299.95. Enterprise is $2,999.95 on yearly renewal.",
        "For most categories, the store fees page shows a rate of 12.7% for Basic, Premium, Anchor and Enterprise on the first $2,500 per item, then 2.35% above. The Starter plan uses the same rate as no subscription, which is 13.6%. Other categories have different store rates, so check the page for yours.",
        "That is a saving of 0.9 percentage points in most categories. So is a Basic Store worth it? Here is a simple break-even test, using only the final value fee.",
        "On the monthly price of $27.95, the Store pays for itself when your monthly sales are at least $27.95 divided by 0.009, which is about $3,106. On the yearly price of $21.95, it is about $2,439. These figures ignore insertion fee savings and any other benefit. They also ignore any category where the store rate is different.",
        "If you sell less than that in most categories, the lower rate alone does not pay for the plan. If you list many items, the extra free listings may change the answer. Count your real monthly listings before you decide.",
      ],
      table: {
        caption: "Basic Store break-even on the final value fee alone (most categories, computed by script)",
        headers: ["Plan price", "Rate saving", "Monthly sales needed to break even"],
        rows: [
          ["$27.95 (monthly renewal)", "0.9 points (13.6% to 12.7%)", "About $3,106"],
          ["$21.95 (yearly renewal)", "0.9 points (13.6% to 12.7%)", "About $2,439"],
        ],
      },
    },
    {
      heading: "11. Surcharges that raise your final value fee",
      paragraphs: [
        "Your rate is not always the rate in the table. eBay adds surcharges to the final value fee for poor performance. These are percentage points on top of the normal rate.",
        "On eBay.com, the Below Standard surcharge is an extra 6% on the final value fee the following month. After four or more consecutive months it rises to 7%. A Very High rate of items not as described adds 5% in those categories the following month, and 6% after four or more consecutive months. If both apply, only the Below Standard surcharge is charged.",
        "Here is what that means in money. On a $100 order in a category with the standard 13.6% rate, a 6 point surcharge takes the rate to 19.6%. The final value fee becomes $19.60. Add the $0.40 per-order fee and the total is $20.00, compared with $14.00 normally. That is $6.00 more on a single sale.",
        "The lesson is that service quality is a fee issue. Late shipping, poor descriptions and high return rates do not only cost you sales. They can cost you more on every sale.",
        "A separate rule says that if you buy or sell outside eBay, the final value fee can be charged on the total sale amount even if the item never sells on eBay. Do not move buyers off the platform.",
      ],
    },
    {
      heading: "12. How to work backward: the price you need",
      paragraphs: [
        "Most calculators work forward. You enter a price and they show the fee. Sellers often need the opposite. You know your cost and the profit you want, and you need the price. This is the reverse calculation.",
        "Because the fee is a percentage of the price, you cannot just add the fee to your cost. The fee grows as the price grows. The fix is to divide.",
        "The formula for a flat rate is: price = (cost + target profit + per-order fee) divided by (1 minus the rate). Here the cost is everything else you pay, such as the item, the label and packaging.",
        "Example: your landed cost is $15 and you want $8 profit. The rate is 13.6% and the per-order fee is $0.40. The price is (15 + 8 + 0.40) divided by 0.864, which is $27.08. Check it. The fee is 13.6% of $27.08, which is $3.68. Add $0.40 and the total fee is $4.08. Then $27.08 minus $4.08 minus $15 is $8.00. It works.",
        "Now a target based on margin. You want a 20% margin on a $15 cost. The formula changes to: price = (cost + per-order fee) divided by (1 minus the rate minus the margin). That is 15.40 divided by 0.664, which is $23.19. Check it: fees are $3.15 + $0.40 = $3.55 and profit is $4.64, which is 20.0% of $23.19.",
        "Now include shipping. Suppose you pay $5 for the label, your item cost is $15 and you want $8 profit, and you offer free shipping. The total the buyer pays is the whole price. The price is (15 + 5 + 8 + 0.40) divided by 0.864, which is $32.87. If you instead charge the buyer $5 shipping, the item price can be $27.87, but the fee base is still $32.87 in total.",
        "The break-even price is the same formula with zero profit. With a $15 item and a $5 label, the break-even price is (20 + 0.40) divided by 0.864, which is $23.61. Any sale below that loses money. Our break-even calculator does this for you.",
        "One check is needed. If the answer falls at $10.00 or below, use the $0.30 per-order fee and repeat the sum. The per-order fee depends on the answer, so this is the only time you need a second pass.",
      ],
    },
    {
      heading: "13. Spreadsheet formulas you can copy",
      paragraphs: [
        "A spreadsheet is the best way to check a batch of prices. These formulas use the standard rates. Put the total sale amount in cell A2.",
        "Final value fee for most categories, with the per-order fee: =MIN(A2,7500)*0.136 + MAX(A2-7500,0)*0.0235 + IF(A2<=10,0.3,0.4)",
        "Money left after eBay fees: =A2 - (MIN(A2,7500)*0.136 + MAX(A2-7500,0)*0.0235 + IF(A2<=10,0.3,0.4))",
        "Price needed for a target profit, with cost in B2 and profit in C2 (first pass, assuming the order is above $10): =(B2+C2+0.4)/(1-0.136)",
        "Change 0.136 to your own category rate for other categories. Keep the rates in their own cells, so one change updates every row. For categories with two tiers, such as watches and accessories, build the tiers in separate pieces and add them, the same way the first formula handles the $7,500 limit.",
        "Whatever sheet you use, test it on one order against your eBay statement before you trust it. Section 15 shows how.",
      ],
    },
    {
      heading: "14. Other fees that sit outside the final value fee",
      paragraphs: [
        "The final value fee is not the only cost. A good calculator treats these as separate lines.",
        "Insertion fees: eBay's page says you get 250 zero-insertion-fee listings a month. After that, most categories charge $0.35 per listing. Stores get more free listings.",
        "International fee: if you do not use eBay International Shipping and the item or buyer is outside the US, eBay charges 1.65% of the total sale. It is waived for US-registered sellers using eBay International Shipping on eligible listings.",
        "Currency conversion: US-registered sellers pay a 3.25% seller currency conversion charge. It applies when funds are converted.",
        "Dispute fee: $20.00 per dispute if you are found responsible, for example for a chargeback.",
        "Ad fees: Promoted Listings charge an ad fee that is not part of the final value fee. We leave ad fees out of our examples. If you advertise, add that cost to your profit sum. Our promoted listings calculator does this.",
        "eBay's selling fees page also says there are no separate third-party payment processing fees. Payment is handled inside the eBay fees.",
      ],
    },
    {
      heading: "15. How to check a calculator against your statement",
      paragraphs: [
        "Any calculator can be wrong if its rate is out of date or if it leaves out part of the fee base. Test yours in five minutes.",
        "Open your latest eBay statement. Pick one order. Write down the total sale amount, including shipping and any tax. Multiply by your category rate. Add the per-order fee. Compare the result with the fee eBay charged.",
        "If the numbers match, your model is right. If they do not match, look at the cause. The usual causes are a different category rate, shipping or tax missing from the base, an ad fee on the same order, or a surcharge. The difference tells you what you missed.",
        "Do this once a quarter, or any time eBay announces a fee change. It takes five minutes and protects every price you set.",
      ],
    },
    {
      heading: "16. Common mistakes",
      paragraphs: [
        "These are the errors we see most often when sellers work out the final value fee.",
      ],
      bullets: [
        "Using the item price instead of the total sale amount. Shipping and tax are part of the base.",
        "Using 13.6% for every category. Books, media, jewelry, shoes, guitars and others differ.",
        "Forgetting the per-order fee. On a $10 sale it is almost a fifth of the fee.",
        "Subtracting your label cost from the fee base. It does not reduce the base.",
        "Adding the fee to the cost instead of dividing. Use the reverse formula in section 12.",
        "Ignoring surcharges. A 6 point surcharge turns a $14.00 fee on $100 into a $20.00 fee.",
        "Using an old rate. Fee pages change. Check the date on the page you use.",
        "Leaving out ads, returns and the international fee when you work out profit.",
      ],
    },
    {
      heading: "17. A short checklist before you price",
      paragraphs: [
        "Run through this list for each new product. It takes two minutes.",
      ],
      bullets: [
        "Which category is the item in, and what is its current rate on eBay's page?",
        "Is the order total above or below $10, so which per-order fee applies?",
        "Will I charge shipping, and is it in the fee base?",
        "Could sales tax apply to my buyers, and is it in my calculator?",
        "Am I on a Store plan, and which rates apply?",
        "Do I need to add ads, returns or the international fee?",
        "What price do I need for my target profit, using the reverse formula?",
      ],
    },
    {
      heading: "18. Frequently asked questions",
      paragraphs: [
        "How do you calculate the eBay final value fee? Multiply the total sale amount by your category rate, then add the per-order fee. The total includes the item price, the shipping you charge and tax eBay collects. For most categories on eBay.com the rate is 13.6% up to $7,500 per item.",
        "What is the final value fee on eBay for most categories? On eBay.com it is 13.6% of the total sale amount up to $7,500 per item, and 2.35% on the part above $7,500. A per-order fee of $0.30 or $0.40 is added.",
        "Does the eBay final value fee include shipping? Yes. eBay says the fee is calculated on the total amount of the sale, which includes the shipping and handling you charge the buyer. What you pay for the label does not reduce it.",
        "Does the final value fee include sales tax? eBay's fee page says the total sale amount includes sales tax where it applies. That means you pay a fee on tax that eBay collects for the tax authority. Check your statement to confirm how it looks for your orders.",
        "Is the eBay final value fee charged if the item does not sell? No. The final value fee is charged when an item sells. Insertion fees are different, and eBay says they are not refunded if the item does not sell.",
        "How much is the per-order fee on eBay? It is $0.30 for orders of $10.00 or less and $0.40 for orders above $10.00 on eBay.com. Athletic shoes sold for $150 or more are the exception, with no per-order fee.",
        "Which eBay categories have the highest and lowest final value fees? In the table we checked, Books & Magazines, Movies & TV and Music have the highest standard rate at 15.3%. Heavy equipment, commercial printing presses and food trucks have a very low rate of 3%. NFT categories are 5%.",
        "How do I work out the price I need to make a profit after eBay fees? Use the reverse formula: add your cost, your target profit and the per-order fee, then divide by one minus the fee rate. For a $15 cost and $8 profit at 13.6%, that gives $27.08.",
      ],
    },
  ],
  tools: [
    { label: "eBay fee calculator", href: "/free-tools/ebay-fee-calculator" },
    { label: "Break-even calculator", href: "/free-tools/ebay-break-even-calculator" },
    { label: "Profit calculator", href: "/free-tools/profit-margin-calculator" },
    { label: "Dropshipping profit calculator", href: "/free-tools/ebay-dropshipping-profit-calculator" },
  ],
  sources: [
    { label: "eBay.com selling fees", url: "https://www.ebay.com/help/selling/fees-credits-invoices/selling-fees?id=4822", checkedAt: "2026-12-22" },
    { label: "eBay.com Store selling fees", url: "https://www.ebay.com/help/selling/fees-credits-invoices/store-selling-fees?id=4809", checkedAt: "2026-12-22" },
    { label: "eBay Seller Center: understanding selling fees", url: "https://www.ebay.com/sellercenter/selling/seller-fees", checkedAt: "2026-12-22" },
  ],
  screenshotRequirements: [],
};
