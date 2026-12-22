import type { GrowthGuide } from "@/content/growth-guides";

// Fee rates used in examples: eBay.com selling fees (13.6% + $0.30/$0.40), eBay UK business fees (10.9% category, 0.35% regulatory fee), eBay.ca (13.6%, Store 9.35% in most consumer electronics) and eBay Australia (free selling; Pro Starter Tier 1 13.4% + AU$0.30), checked 22 December 2026. Ad and return percentages are labelled assumptions. All examples are plain arithmetic computed by script.
export const guide: GrowthGuide = {
  slug: "ebay-reverse-fee-calculator-guide",
  title: "Reverse eBay Fee Calculator: Find Your Price From Profit",
  description: "A reverse eBay fee calculator guide: use one formula to find the price that gives your target profit, margin or ROI after fees, with simple worked examples.",
  primaryKeyword: "reverse ebay fee calculator",
  region: "US, UK, AU and CA",
  status: "published",
  datePublished: "2027-02-03T06:00:00Z",
  dateModified: "2026-12-22",
  topic: "Fees",
  readingMinutes: 16,
  lead: "A normal fee calculator starts with a price and shows the fee. A reverse eBay fee calculator starts with the profit you want and shows the price you must charge. It sounds simple, but you cannot just add the fee to your cost, because the fee grows with the price. This guide gives you the formula, the logic behind it and worked examples you can copy.",
  introSummary: "To work backward on eBay, use this formula: price = (cost + target profit + per-order fee) divided by (1 minus the fee rate). For a $15 cost, $8 profit, a 13.6% rate and a $0.40 per-order fee, the price is $27.08. Adding fees to cost instead gives the wrong answer.",
  processFlowTitle: "How to find your price from your target profit",
  processFlow: ["Add up all your costs", "Choose your profit target", "Add the per-order fee", "Divide by 1 minus the rate", "Check with a forward sum"],
  sections: [
    {
      heading: "1. What a reverse eBay fee calculator does",
      paragraphs: [
        "Most calculators work forward. You type in a sale price, and they show the eBay fee and what is left. That is useful when the price is already set.",
        "A reverse calculator works the other way. You type in your cost and the profit you want. It tells you the price to charge. Sellers need this when they price new products, set a Best Offer floor or decide whether a product can work at all.",
        "The idea is simple, but the maths has a trap. The fee is a percentage of the price. So the fee changes when the price changes. You cannot work out the fee first and then add it. You have to solve for the price in one step.",
        "This guide explains how, in plain steps. We use the eBay.com rates for most examples, and we show how the same formula works for the UK, Canada and Australia. You can follow the sums with a pencil, or copy the spreadsheet formulas in section 12.",
      ],
    },
    {
      heading: "2. The trap: why you cannot just add the fee",
      paragraphs: [
        "Here is the mistake almost every new seller makes. Your item costs $15 in all. You want $8 profit. You add the $0.40 per-order fee and get $23.40. Then you add the 13.6% fee on top, so you multiply by 1.136. The price is $26.58.",
        "Now check it. The eBay fee on $26.58 is 13.6% of $26.58, which is $3.61, plus $0.40, a total of $4.01. Your profit is 26.58 minus 4.01 minus 15, which is $7.57. You aimed for $8.00 and got $7.57. You are $0.43 short on one sale.",
        "The reason is that the fee is taken from the final price, not from your cost. When you raise the price to cover the fee, the fee rises too. The extra price has to cover the extra fee, which has its own fee.",
        "The fix is to divide, not multiply. You divide by 0.864, which is 1 minus the rate. The result is $27.08, and the check works out to exactly $8.00. Section 3 explains why.",
      ],
    },
    {
      heading: "3. The core formula, explained in plain words",
      paragraphs: [
        "Let the price be P. Let the rate be r. Let the per-order fee be f. Let your costs be c, and your target profit be p.",
        "What you keep from a sale is the price, minus the percentage fee, minus the per-order fee, minus your costs. That is: P - rP - f - c.",
        "You want that to equal your profit, p. So: P - rP - f - c = p.",
        "Move the costs and fees to the other side: P - rP = c + p + f. Then P x (1 - r) = c + p + f.",
        "Divide both sides by (1 - r), and you get the formula: P = (c + p + f) divided by (1 - r).",
        "In words: price = (cost + target profit + per-order fee) divided by (1 minus the fee rate). This is the whole trick. Everything else in this guide is a variation.",
        "The rate r is the combined percentage that eBay takes from the price. For most US categories it is 0.136. The cost c should include everything you pay to deliver the order: the item, the label, the packaging and any other cost for that order.",
      ],
    },
    {
      heading: "4. Worked example one: a profit target in dollars",
      paragraphs: [
        "You sell on eBay.com in a category with the standard 13.6% rate. Your item and label cost $15 in all. You want $8.00 profit. Assume you charge free shipping, so the price is the whole order total.",
        "The per-order fee is $0.40, because we expect the price to be above $10. The formula gives (15 + 8 + 0.40) divided by 0.864. That is 23.40 divided by 0.864, which is $27.08.",
        "Now check it forward. The final value fee is 13.6% of $27.08, which is $3.68. Add the $0.40 fee and the total fee is $4.08. Then 27.08 minus 4.08 minus 15 is $8.00. It works.",
        "That check is the habit that stops mistakes. After you work backward, always run one forward sum.",
      ],
      subsections: [
        {
          heading: "The $10 check",
          paragraphs: [
            "The per-order fee depends on the order total. It is $0.30 for orders of $10.00 or less and $0.40 for orders above $10.00. You do not know the order total until you have the answer. So use $0.40 first. If the answer is $10.00 or less, switch to $0.30 and repeat. The answer will still be at or below $10, so the second pass is the final one.",
            "Example: your cost is $3 and you want $2 profit. With $0.40 the formula gives (3 + 2 + 0.40) divided by 0.864, which is $6.25. That is under $10, so use $0.30. Now (3 + 2 + 0.30) divided by 0.864 is $6.13. Check it: the fee is $0.83 plus $0.30, which is $1.13, and 6.13 minus 1.13 minus 3 is $2.00.",
          ],
        },
      ],
    },
    {
      heading: "5. Worked example two: a profit margin target",
      paragraphs: [
        "Often you think in margin, not dollars. A 20% margin means that profit is 20% of the price. This changes the formula a little, because your profit is now a share of the price too.",
        "Let m be the margin. Profit is m x P. The equation becomes P - rP - f - c = mP. Move the terms: P x (1 - r - m) = c + f. So P = (c + f) divided by (1 - r - m).",
        "Example: cost $15, rate 13.6%, per-order fee $0.40, target margin 20%. The price is (15 + 0.40) divided by (1 - 0.136 - 0.20), which is 15.40 divided by 0.664, which is $23.19.",
        "Check it. The fee is 13.6% of $23.19, which is $3.15. Add $0.40 and the total fee is $3.55. Profit is 23.19 minus 3.55 minus 15, which is $4.64. And $4.64 divided by $23.19 is 20.0%.",
        "Notice something. A 20% margin on a $15 cost gives only $4.64 of profit. A $8 profit target is much more than a 20% margin on this item. It would need a margin near 29.5%.",
      ],
      table: {
        caption: "Price needed for different margin targets: $20 cost, 13.6% rate, $0.40 per-order fee (computed by script)",
        headers: ["Target margin", "Price to charge", "eBay fee", "Profit"],
        rows: [
          ["10%", "$26.70", "$4.03", "$2.67"],
          ["15%", "$28.57", "$4.29", "$4.28"],
          ["20%", "$30.72", "$4.58", "$6.14"],
          ["25%", "$33.22", "$4.92", "$8.30"],
          ["30%", "$36.17", "$5.32", "$10.85"],
        ],
      },
    },
    {
      heading: "6. Worked example three: a return on cost (ROI) target",
      paragraphs: [
        "Some sellers set a return on cost. A 50% ROI means profit is half of what you spent on the order. This is the easiest target to handle, because profit is a fixed dollar amount once you know the cost.",
        "Example: cost $15 and ROI 50%. Profit is 0.50 x 15, which is $7.50. Use the core formula. The price is (15 + 7.50 + 0.40) divided by 0.864, which is $26.50.",
        "Check it. The fee is 13.6% of $26.50, which is $3.60, plus $0.40, a total of $4.00. Profit is 26.50 minus 4.00 minus 15, which is $7.50. That is 50% of $15.",
        "Note that margin and ROI are different. A $7.50 profit on a $26.50 price is a margin of 28.3%. The same profit on a $15 cost is an ROI of 50%. Decide which one you use, and use it every time.",
      ],
    },
    {
      heading: "7. Adding ads and a returns allowance",
      paragraphs: [
        "Real sales have more costs than the fee. If you promote a listing, you pay an ad fee, often as a percentage of the sale. If some buyers return items, you lose money on those orders. You can fold both into the formula as extra percentages.",
        "Add each percentage to the rate. If the ad rate is a and your returns allowance is q, the formula becomes: P = (c + p + f) divided by (1 - r - a - q).",
        "The ad and returns percentages below are assumptions for illustration. They are not eBay rates. eBay's fee page does not give a Promoted Listings rate, so use the rate in your own campaign.",
        "Example with ads: cost $15, profit $8, rate 13.6%, assumed ad rate 5%. The price is (15 + 8 + 0.40) divided by (1 - 0.136 - 0.05), which is 23.40 divided by 0.814, which is $28.75. Check: the fee is $3.91 plus $0.40, which is $4.31, the ad fee is $1.44, and 28.75 minus 4.31 minus 1.44 minus 15 is $8.00.",
        "Example with a returns allowance: the same sale with an assumed 3% allowance for returns instead of ads. The price is 23.40 divided by 0.834, which is $28.06. The allowance is $0.84.",
        "The ad rate raises the price by $1.67 and the allowance by $0.98, compared with $27.08. Costs you ignore do not disappear. They come out of your profit.",
      ],
    },
    {
      heading: "8. Shipping: free or charged",
      paragraphs: [
        "On eBay.com the fee is based on the total sale amount, which includes shipping you charge the buyer. So shipping changes the sum, but only a little.",
        "Case one: free shipping. The label cost is part of your cost, and the price is the whole order total. Your cost is $15 for the item and $5 for the label, so $20. With an $8 profit target, the price is (20 + 8 + 0.40) divided by 0.864, which is $32.87.",
        "Case two: you charge the buyer $5 shipping. The total the buyer pays is still $32.87, because the fee is on the total. The item price can be $27.87 and the shipping $5.00. The buyer pays the same either way. Only the way you show it changes.",
        "So the question is not whether shipping is in the base. It is. The question is what total the buyer will accept, and whether it looks like a better deal as free shipping or as a lower item price plus a charge. That is a marketing choice. Our free shipping or buyer pays guide covers it.",
      ],
    },
    {
      heading: "9. Break-even price and Best Offer floors",
      paragraphs: [
        "The break-even price is the reverse formula with zero profit. It is the lowest price that covers your costs and fees. Below it you lose money.",
        "Example: cost $15, rate 13.6%, fee $0.40. Break-even is (15 + 0.40) divided by 0.864, which is $17.82. With a $5 label added, the cost is $20 and break-even is $23.61.",
        "A Best Offer floor is the lowest offer you would accept for the profit you want. It is the same formula. If your cost is $15 and you want $8, the floor is $27.08 in total. Any offer below that gives you less than $8. If shipping is in the order total, count it in.",
        "Write the floor on a sticky note or in a cell before you open your offers. It stops you from accepting an offer in a hurry.",
      ],
    },
    {
      heading: "10. How the category rate changes the answer",
      paragraphs: [
        "The rate is the biggest input. Here is how the price changes with the rate, for the same $15 cost and $8 profit target, using the $0.40 per-order fee.",
      ],
      table: {
        caption: "Price needed for $15 cost and $8 profit at three eBay.com rates (computed by script)",
        headers: ["Category rate", "Example category", "Price to charge"],
        rows: [
          ["6.7%", "Guitars & Basses", "$25.08"],
          ["13.6%", "Most categories", "$27.08"],
          ["15.3%", "Books & Magazines, Movies & TV, Music", "$27.63"],
        ],
      },
    },
    {
      heading: "11. Price table for a $5 profit target",
      paragraphs: [
        "This table fixes the profit at $5 and the rate at 13.6%, and changes the cost. It shows how much of the price goes to fees as the item grows. We used the $0.40 per-order fee, which applies because every price below is above $10.",
      ],
      table: {
        caption: "Price needed for a $5.00 profit at the 13.6% rate (computed by script)",
        headers: ["Total cost", "Price to charge", "eBay fee", "Profit check"],
        rows: [
          ["$5", "$12.04", "$2.04", "$5.00"],
          ["$10", "$17.82", "$2.82", "$5.00"],
          ["$20", "$29.40", "$4.40", "$5.00"],
          ["$40", "$52.55", "$7.55", "$5.00"],
          ["$80", "$98.84", "$13.84", "$5.00"],
        ],
      },
      subsections: [
        {
          heading: "Charm pricing",
          paragraphs: [
            "Most sellers round to a price ending in .99. Rounding changes your profit, so check which way it goes. For the $27.08 price, $27.99 gives a profit of $8.78. $26.99 gives $7.92, which is $0.08 below target. Round up when you can, and check the forward sum when you round down.",
          ],
        },
      ],
    },
    {
      heading: "12. Spreadsheet formulas you can copy",
      paragraphs: [
        "These formulas use the standard eBay.com rate of 0.136. Put the rate in its own cell if you sell in several categories. Cost is in B2, target profit is in C2, and a margin target is in D2.",
        "Price for a profit target (first pass, with the $0.40 fee): =(B2+C2+0.4)/(1-0.136)",
        "Price for a profit target with the $10 check: =IF((B2+C2+0.4)/(1-0.136)>10,(B2+C2+0.4)/(1-0.136),(B2+C2+0.3)/(1-0.136))",
        "Price for a margin target: =(B2+0.4)/(1-0.136-D2)",
        "Price with an ad rate in E2: =(B2+C2+0.4)/(1-0.136-E2)",
        "Break-even price: =(B2+0.4)/(1-0.136)",
        "Forward check, with the price in F2: =F2-(F2*0.136+IF(F2<=10,0.3,0.4))-B2",
        "The forward check should return your target profit. If it does not, a number is wrong.",
        "These formulas ignore the lower rate above $7,500. For a sale above that, see section 13.",
      ],
    },
    {
      heading: "13. Items above $7,500: the tiered rate",
      paragraphs: [
        "On eBay.com, most categories pay 13.6% up to $7,500 per item and 2.35% above. When the answer will be above $7,500, the simple formula is not right, because part of the price pays the lower rate.",
        "The fee on a price P above $7,500 is: 7,500 x 0.136 + (P - 7,500) x 0.0235 + f. The first part is $1,020.00. So: P - 1,020 - (P - 7,500) x 0.0235 - f - c = p.",
        "Solve for P: P = (c + p + f + 1,020 - 7,500 x 0.0235) divided by (1 - 0.0235). Note 7,500 x 0.0235 is $176.25.",
        "Example: cost $8,000, profit $500, per-order fee $0.40. The price is (8,000 + 500 + 0.40 + 1,020 - 176.25) divided by 0.9765, which is $9,569.02. Check: the percentage fee is $1,020.00 on the first $7,500 plus $48.62 on the extra $2,069.02, which is $1,068.62. Add the $0.40 per-order fee and the total fee is $1,069.02. Then 9,569.02 minus 1,069.02 minus 8,000 is $500.00.",
        "Make the check on a calculator and not in your head. For categories with other tiers, such as watches and accessories, build the same equation with that category's thresholds and rates.",
      ],
    },
    {
      heading: "14. The same formula for the UK, Canada and Australia",
      paragraphs: [
        "The formula works anywhere. Only the rate and the fixed fee change. Use the fee page for your own site. These examples use verified rates from eBay's pages as of 22 December 2026.",
      ],
      subsections: [
        {
          heading: "United Kingdom (business seller)",
          paragraphs: [
            "A UK business seller pays a category rate, a per-order fee of £0.30 up to £10 or £0.40 above, and a regulatory operating fee of 0.35% of the sale total. The regulatory fee is a percentage, so add it to the rate. For a 10.9% category, the combined rate is 11.25%. Fees are shown excluding VAT.",
            "Example: item and label cost £12, target profit £6. The price is (12 + 6 + 0.40) divided by (1 - 0.109 - 0.0035), which is 18.40 divided by 0.8875, which is £20.73. Check: the final value fee is £2.26, the regulatory fee is £0.07, the per-order fee is £0.40, and 20.73 minus 2.73 minus 12 is £6.00.",
          ],
        },
        {
          heading: "Canada",
          paragraphs: [
            "eBay Canada's standard rate is 13.6% with a per-order fee of $0.30 or $0.40, the same as the US. Example: cost $20, profit $9. The price is (20 + 9 + 0.40) divided by 0.864, which is $34.03.",
            "In a category where a Basic Store pays 9.35% (for example, most consumer electronics per eBay Canada's Store fees page), the price is (20 + 9 + 0.40) divided by 0.9065, which is $32.43. The Store lets you charge $1.60 less for the same profit.",
          ],
        },
        {
          heading: "Australia",
          paragraphs: [
            "An eligible Australian seller on free selling pays no final value fee, so the formula collapses to price = cost + label + target profit. With a AU$22 cost, a AU$9 label and a AU$8 target, the price is AU$39.00.",
            "On Pro Starter in Tier 1, eBay's table shows 13.4% and a AU$0.30 fixed fee, including GST. The price is (22 + 9 + 8 + 0.30) divided by 0.866, which is AU$45.38. The fee on that price is AU$6.38. To earn the same AU$8.00, the Pro seller must charge AU$6.38 more.",
          ],
        },
      ],
    },
    {
      heading: "15. How to check your answer",
      paragraphs: [
        "A reverse sum is only as good as its inputs. Check it in three ways.",
        "First, run the forward check. Take your price, work out the fee, subtract the fee and your costs, and see if the profit matches. If it differs by a cent, that is rounding. If it differs by more, find the error.",
        "Second, test the rate. Take one recent order on your statement. Multiply its total by your rate, add the per-order fee, and compare with the fee eBay charged. If they match, your rate is right.",
        "Third, test the cost. Add up everything you paid for that order: item, label, packaging and any fee from a supplier. A missing cost is the most common reason that a good-looking price makes no money.",
        "Do these checks again when eBay changes its fees, when your supplier changes a price or when you move to a new category.",
      ],
    },
    {
      heading: "16. Common mistakes",
      paragraphs: [
        "These are the errors we see most often with reverse calculations.",
      ],
      bullets: [
        "Adding the fee to the cost instead of dividing by 1 minus the rate.",
        "Using the item price as the fee base and forgetting shipping you charge.",
        "Forgetting the per-order fee, or using the wrong one around $10.",
        "Using a margin when you mean profit in dollars, or the other way round.",
        "Leaving out the label, packaging and returns when you add up cost.",
        "Using one rate for every category.",
        "Not running a forward check.",
        "Rounding down to .99 without checking the profit.",
        "Using a rate from another country's fee page.",
      ],
    },
    {
      heading: "17. A short checklist for any new product",
      paragraphs: [
        "Run through this list each time you price a product.",
      ],
      bullets: [
        "What is my full cost for this order, including the label?",
        "Which category and rate apply, and which fixed fee?",
        "Am I setting a profit in dollars, a margin or an ROI?",
        "Do I need to add an ad rate or a returns allowance?",
        "What is the break-even price, and is my price well above it?",
        "Does the forward check give my target profit?",
        "Would a competitor price make this product impossible?",
      ],
    },
    {
      heading: "18. Frequently asked questions",
      paragraphs: [
        "What is a reverse eBay fee calculator? It is a calculator that starts with your cost and the profit you want, and tells you the price to charge after eBay fees. A normal calculator starts with a price and shows the fee.",
        "How do you calculate the eBay price from profit? Use this formula: price = (cost + target profit + per-order fee) divided by (1 minus the fee rate). For a $15 cost, $8 profit, a 13.6% rate and a $0.40 per-order fee, the price is $27.08.",
        "Why can't I just add eBay fees to my cost? The fee is a percentage of the price, so it grows as the price grows. If you add the fee to your cost, you miss the fee on the extra price. In our example, doing so left the profit $0.43 short.",
        "How do I find the eBay price for a target margin? Use price = (cost + per-order fee) divided by (1 minus the fee rate minus the margin). For a $15 cost, 13.6% rate and 20% margin, the price is $23.19.",
        "How do I find my break-even price on eBay? Use the same formula with zero profit: (cost + per-order fee) divided by (1 minus the fee rate). With a $15 cost it is $17.82.",
        "Does the eBay fee include shipping? On eBay.com the fee is based on the total sale amount, which includes shipping you charge the buyer. The label you buy does not reduce the base. So include the label in your cost and work out the total the buyer pays.",
        "How do I include ads in a reverse calculation? Add your ad rate to the fee rate in the divisor. With a 5% ad rate (an assumption), the price for a $15 cost and $8 profit moves from $27.08 to $28.75.",
        "Does the reverse formula work for the UK, Canada and Australia? Yes. Only the rate and the fixed fee change. On eBay UK, add the 0.35% regulatory fee to the rate. In Australia, free selling has no percentage fee, so the price is cost plus label plus profit.",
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
    { label: "eBay UK business seller fees", url: "https://www.ebay.co.uk/help/selling/fees-credits-invoices/business-selling-fees?id=4809", checkedAt: "2026-12-22" },
    { label: "eBay Canada selling fees", url: "https://www.ebay.ca/help/selling-fees/selling/selling-fees?id=4822", checkedAt: "2026-12-22" },
    { label: "eBay Canada Store selling fees", url: "https://www.ebay.ca/help/selling/selling-fees/store-fees?id=4809", checkedAt: "2026-12-22" },
    { label: "eBay Australia selling fees (no Pro)", url: "https://www.ebay.com.au/help/selling/fees-credits-invoices/selling-fees?id=4822", checkedAt: "2026-12-22" },
    { label: "eBay Australia Pro selling fees", url: "https://www.ebay.com.au/help/selling/fees-credits-invoices/pro-selling-fees?id=4809", checkedAt: "2026-12-22" },
  ],
  screenshotRequirements: [],
};
