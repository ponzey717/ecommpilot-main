import type { GrowthGuide } from "@/content/growth-guides";

// Fee figures: eBay.ca selling fees, Store fees, Seller Centre fees and tax pages, checked 22 December 2026. Amounts are written in dollars exactly as eBay's Canadian pages show them. All examples are plain arithmetic computed by script.
export const guide: GrowthGuide = {
  slug: "ebay-fees-canada",
  title: "eBay Seller Fees Canada: Rates, Taxes and Examples",
  description: "eBay seller fees Canada explained: final value fee by category, the per-order fee, sales tax, Store plans and worked examples so you can price with care.",
  primaryKeyword: "ebay seller fees canada",
  region: "Canada",
  status: "published",
  datePublished: "2026-12-23T00:00:00Z",
  dateModified: "2026-12-22",
  topic: "Fees",
  readingMinutes: 17,
  lead: "On eBay Canada, most sales cost 13.6% of the total sale amount plus a small fee per order. The total includes shipping you charge and sales tax. Some categories pay more and some pay less. This guide gives you the Canadian rates, the formula, a table of worked examples, the effect of GST and HST, and what a Store plan changes.",
  introSummary: "On eBay.ca, most categories charge a 13.6% final value fee on the total sale amount up to $7,500 per item, plus a per-order fee of $0.30 on orders of $10 or less or $0.40 above $10. The total includes item price, shipping you charge and sales tax.",
  processFlowTitle: "How to work out your eBay Canada fees",
  processFlow: ["Find the total sale amount", "Find your category rate", "Multiply by the rate", "Add the per-order fee", "Add extras and taxes"],
  sections: [
    {
      heading: "1. The short answer",
      paragraphs: [
        "A typical eBay Canada sale has two main fees. The first is the final value fee. It is a percentage of the total sale amount. For most categories it is 13.6% on the part of an item's sale up to $7,500, and 2.35% on any part above $7,500.",
        "The second is the per-order fee. It is $0.30 for orders of $10.00 or less and $0.40 for orders above $10.00.",
        "The percentage is charged on the total of the sale. eBay's Canadian fee page says this includes the item price, handling, shipping the buyer pays, sales tax and other applicable fees. So you pay a fee on more than the price on your listing.",
        "Other fees depend on what you do. You pay for optional upgrades, for selling outside Canada without eBay International Shipping, for converting currency and for poor performance. A Store subscription changes your rates and your free listings.",
        "The rest of this guide goes through each part, with worked examples. We write amounts in dollars exactly as eBay's Canadian pages show them.",
      ],
    },
    {
      heading: "2. The formula, step by step",
      paragraphs: [
        "Here is the whole calculation for a normal sale in a category with a flat rate.",
        "Step one: find the total sale amount. That is the item price, plus handling and shipping you charge the buyer, plus sales tax.",
        "Step two: multiply the total by the category rate. For most categories the rate is 0.136.",
        "Step three: add the per-order fee. It is $0.30 if the order total is $10.00 or less and $0.40 if it is above $10.00.",
        "Step four: subtract the result from the total to see what is left before your own costs.",
        "In short: total eBay fee = (total sale amount x category rate) + per-order fee.",
        "Insertion fees are a separate item. They are charged when you list, and we cover them in section 8.",
      ],
    },
    {
      heading: "3. What counts as the total sale amount",
      paragraphs: [
        "Many new sellers apply the percentage to the item price only. That gives a number that is too low.",
        "eBay's Canadian selling fees page says sale totals include the item price, handling, shipping charged to the buyer, sales tax and other applicable fees. It also lists exceptions for shipping in some cases, such as one-day delivery and international shipping. Read that part of the page if you offer those options.",
        "Here is why it matters. You sell an item for $40 with free shipping. The fee at 13.6% is $5.44. Now you sell the same item for $40 and charge $5 shipping. The total is $45, and the fee is $6.12. The extra $0.68 is the percentage on your shipping charge.",
        "What you pay for the label does not reduce the base. If you charge $5 and the label costs $7, the fee is still based on the $5 you charged. You pay the $2 gap yourself.",
      ],
      subsections: [
        {
          heading: "Sales tax in Canada",
          paragraphs: [
            "Canada has GST, HST, PST and QST, and the rate depends on the buyer's province. eBay's Canadian tax page says eBay collects Canadian sales taxes (GST/HST, QST and PST) from buyers in Canada. The buyer pays the tax, and it is included in the order total. eBay deducts the tax amount for remittance to the tax authority, so it is not your income.",
            "Even so, the fee page says sale totals include sales tax. The Seller Centre page says the same. eBay's tax page is less clear on this point. Its wording is that final value fees are calculated on the total amount of the sale. We use the fee page wording in our examples, because it is the more specific page. Check one real order on your statement to see how it works for you.",
            "Section 7 shows a worked example with Ontario HST, and the table in section 14 lists the provincial rates eBay shows.",
          ],
        },
      ],
    },
    {
      heading: "4. Final value fee rates by category on eBay.ca",
      paragraphs: [
        "The table below lists the rates on eBay Canada's selling fees page, as we checked it on 22 December 2026. It is for sellers without a Store subscription. Rates can change, so confirm yours on the live page.",
        "Most categories fall in the first row. eBay's Seller Centre page says the final value fee ranges across categories and that exceptions apply.",
      ],
      table: {
        caption: "eBay Canada final value fee rates (no Store subscription). Source: eBay.ca selling fees page, checked 22 December 2026.",
        headers: ["Category", "Rate on the total sale amount"],
        rows: [
          ["Most categories", "13.6% up to $7,500 per item, then 2.35% on the part above"],
          ["Books & Magazines; Movies & TV; Music", "15.3% up to $7,500, then 2.35% above"],
          ["Coins & Paper Money (not bullion)", "13.25% up to $7,500, then 2.35% above"],
          ["Coins & Paper Money: Bullion", "13.6% at or under $7,500; 7% over $7,500"],
          ["Comic Books & Memorabilia; Non-Sport Trading Cards; Sports Trading Cards; Collectible Card Games", "13.25% up to $7,500, then 2.35% above"],
          ["Guitars & Basses", "6.7% up to $7,500, then 2.35% above"],
          ["Men's and women's athletic shoes", "13.6% if the total is under $150; 8% with no per-order fee if $150 or more"],
          ["Heavy Equipment, Commercial Printing Presses, Food Trucks, Trailers and Carts", "3% up to $15,000, then 0.5% above"],
          ["NFT categories (Art, CCG, Emerging, Movie, Music, Non-Sport and Sport Trading Card)", "5% flat"],
        ],
      },
      subsections: [
        {
          heading: "How tiered rates work",
          paragraphs: [
            "Where eBay shows two rates, the lower one applies only to the part of the price above the threshold. A $9,000 sale in a standard category pays 13.6% on the first $7,500, which is $1,020.00, and 2.35% on the extra $1,500, which is $35.25. The final value fee is $1,055.25. Add the $0.40 per-order fee and the total is $1,055.65.",
            "The bullion row is worded differently. It says 13.6% at or under $7,500 and 7% over. Read that row on the live page before you work out a sale above $7,500.",
          ],
        },
      ],
    },
    {
      heading: "5. The per-order fee",
      paragraphs: [
        "The per-order fee is a small fixed amount added to each order. It is $0.30 for orders of $10.00 or less and $0.40 for orders above $10.00. The athletic shoe rule at $150 or more is the exception.",
        "Because it is fixed, it weighs more on cheap orders. This table shows the total fee at the standard 13.6% rate.",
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
      subsections: [
        {
          heading: "The ten-cent step",
          paragraphs: [
            "A $10.00 order pays a $0.30 per-order fee. A $10.01 order pays $0.40. A one-cent change in the price adds ten cents to the fee. If you can sit at exactly $10.00 total, you save a little on every such sale.",
          ],
        },
      ],
    },
    {
      heading: "6. Worked examples at seven price points",
      paragraphs: [
        "These examples use the standard 13.6% rate and the per-order fee. We computed every figure by script. The order total includes any shipping you charge. We left sales tax out here, and section 7 adds it.",
      ],
      table: {
        caption: "Final value fee at the standard rate, by order total (computed by script)",
        headers: ["Order total", "Final value fee", "Per-order fee", "Total eBay fee", "Left after eBay fees"],
        rows: [
          ["$8.00", "$1.09", "$0.30", "$1.39", "$6.61"],
          ["$10.00", "$1.36", "$0.30", "$1.66", "$8.34"],
          ["$25.00", "$3.40", "$0.40", "$3.80", "$21.20"],
          ["$50.00", "$6.80", "$0.40", "$7.20", "$42.80"],
          ["$100.00", "$13.60", "$0.40", "$14.00", "$86.00"],
          ["$250.00", "$34.00", "$0.40", "$34.40", "$215.60"],
          ["$1,000.00", "$136.00", "$0.40", "$136.40", "$863.60"],
        ],
      },
      subsections: [
        {
          heading: "Same $100 order, different categories",
          paragraphs: [
            "The category changes the answer. On a $100 order total, with the $0.40 per-order fee: most categories cost $14.00, Books & Magazines, Movies & TV and Music cost $15.70, Coins & Paper Money and trading cards cost $13.65, and Guitars & Basses cost $7.10.",
            "Choose the category that truly fits your item. eBay says that if you list in two categories, the higher final value fee is charged when the item sells.",
          ],
        },
        {
          heading: "The athletic shoe rule",
          paragraphs: [
            "For athletic shoes, a total of $150 or more pays 8% with no per-order fee. On $150 that is $12.00. A total under $150 pays 13.6% plus the per-order fee. On $120 that is $16.32 plus $0.40, a total of $16.72. So a $120 pair pays more in fees than a $150 pair.",
          ],
        },
      ],
    },
    {
      heading: "7. A worked example with shipping and HST",
      paragraphs: [
        "Here is a more realistic order. You sell a $50 item and charge $5 shipping. The buyer is in Ontario. eBay's tax page lists a 13% HST rate for Ontario. We assume the tax applies to the full $55 for this example. In real life the tax treatment of shipping can differ, so this is an illustration.",
        "The tax is $7.15. The total sale amount is $62.15. Using the fee page wording, the final value fee is 13.6% of $62.15, which is $8.45. The per-order fee is $0.40. The total eBay fee is $8.85.",
        "Without tax the total would be $55. The fee would be $7.48 plus $0.40, a total of $7.88. So the tax added $0.97 to your fees, on money you never keep.",
        "Check one real order on your statement to see whether the tax is in the base for your account. If it is, include tax in your pricing sums. Our eBay fee calculator lets you enter the tax the buyer pays.",
      ],
    },
    {
      heading: "8. Listing fees and upgrades",
      paragraphs: [
        "Listing is cheap at first. eBay Canada gives you 250 free listings a month. After that most categories charge $0.30 per listing. Stores get more free listings, and we cover them in section 9.",
        "A few categories have different insertion fees. Heavy equipment, commercial printing presses and food trucks, trailers and carts cost $20. Guitars & Basses are free. Real Estate has its own fees, and the page lists them.",
        "Optional upgrades are charged whether or not the item sells. These are the main ones on eBay's page.",
      ],
      table: {
        caption: "Selected optional upgrade fees on eBay.ca. Source: eBay.ca selling fees page, checked 22 December 2026.",
        headers: ["Upgrade", "Fee"],
        rows: [
          ["1- or 3-day auction duration", "$1.00 extra"],
          ["Bold (auction, 1 or 3 day)", "$2.00"],
          ["Bold (Good 'Til Cancelled)", "$4.00"],
          ["Gallery Plus (auction)", "$0.35; free in some categories"],
          ["Gallery Plus (fixed price)", "$1.00; free in some categories"],
          ["Subtitle (auction)", "$1.50 or $3.00"],
          ["Subtitle (fixed price)", "$2.00 or $6.00"],
          ["Reserve price", "The greater of $5 or 7.5% of the reserve, up to $250, charged whether or not it sells"],
          ["Second category", "A second insertion fee, and the higher final value fee if it sells"],
        ],
      },
      subsections: [
        {
          heading: "Good 'Til Cancelled renewals",
          paragraphs: [
            "Good 'Til Cancelled listings renew every month. eBay says each renewal incurs the insertion fee and any upgrade fees again. If you rely on free listings, count renewals as new listings.",
          ],
        },
      ],
    },
    {
      heading: "9. eBay Store subscriptions in Canada",
      paragraphs: [
        "A Store changes your fees. eBay Canada's Store fees page lists three plans. All prices are monthly. Yearly renewal gives a lower price, billed monthly.",
      ],
      table: {
        caption: "eBay Canada Store plans. Source: eBay.ca Store fees page, checked 22 December 2026.",
        headers: ["Plan", "Monthly renewal", "Yearly renewal", "Free fixed-price listings", "Insertion fee after allowance (fixed price)"],
        rows: [
          ["Basic", "$24.95", "$19.95", "1,000 (all categories) plus 10,000 in select categories", "$0.20"],
          ["Premium", "$74.95", "$59.95", "10,000 plus 50,000 in select categories", "$0.10"],
          ["Anchor", "$349.95", "$299.95", "25,000 plus 75,000 in select categories", "$0.05"],
        ],
      },
      subsections: [
        {
          heading: "Store final value fee rates",
          paragraphs: [
            "The Store fees page shows lower rates for Basic, Premium and Anchor in many categories. For most categories it is 12.7% on the sale total up to $2,500, and 2.35% on the part above. Books & Magazines, Movies & TV and Music stay at 15.3%. Stamps are 9.7%. Coins & Paper Money are 9% up to $4,000. Most Consumer Electronics, Most Cameras & Photo and Most Video Games & Consoles are 9.35%. Most Computers, Tablets & Networking are also 9.35%. Most Musical Instruments & Gear are 10.35%. Guitars & Basses are 6.7%.",
            "The per-order fee of $0.30 or $0.40 is still added. Several sub-categories have their own rates, so check the page for your exact category.",
          ],
        },
        {
          heading: "When does a Basic Store pay for itself?",
          paragraphs: [
            "Use only the final value fee saving. In most categories the Store rate is 12.7% against 13.6%, a saving of 0.9 points. At the monthly price of $24.95, you need monthly sales of at least $24.95 divided by 0.009, which is about $2,772. At the yearly price of $19.95, it is about $2,217.",
            "In categories with a big saving, the picture changes. In most consumer electronics the Store rate is 9.35% against 13.6%, a saving of 4.25 points. At $24.95 a month you break even at about $587 in monthly sales. At $19.95 a month it is about $469.",
            "These sums ignore insertion fee savings, which can matter if you list many items, and they ignore any category where your rate differs. Run them with your own mix of sales.",
          ],
        },
      ],
    },
    {
      heading: "10. International fee and currency conversion",
      paragraphs: [
        "Two charges matter when you sell across borders.",
        "International fee: if you do not use eBay International Shipping and the delivery or buyer address is outside Canada, eBay deducts an international fee from your proceeds. It is 0.4% of the sale for shipments to the US and 1% for all other countries. There is no international fee for eBay International Shipping sales from a Canadian-registered address.",
        "On a $100 sale to a US buyer without eBay International Shipping, the international fee is $0.40. To another country it is $1.00.",
        "Seller currency conversion charge: Canadian-registered sellers pay 3.25%, applied on top of the base exchange rate. It matters when you list on a site that uses another currency, such as eBay.com. On a $100 conversion, that is $3.25. Many sellers forget this charge when they price for the US market.",
      ],
    },
    {
      heading: "11. Performance surcharges and other fees",
      paragraphs: [
        "Your rate can rise if your account performance drops. These surcharges are added to the final value fee in the following month.",
        "Below Standard: an extra 6 percentage points. After four or more consecutive months, it is 7 points. Very High item not as described rate in a category: an extra 5 points for that category, rising to 6 points after four or more consecutive months. If both apply, only the Below Standard surcharge is charged.",
        "Here is the cost. On a $100 order in a standard category, a 6 point surcharge takes the rate to 19.6%. The final value fee is $19.60. Add $0.40 and the total is $20.00 instead of $14.00. That is $6.00 more on one sale.",
        "Other charges to know: a dispute fee of $20 per dispute, excluding sales tax, when you are found responsible. A final value fee on the total sale amount, even if the item does not sell, when you buy or sell outside eBay. eBay's Seller Centre page says Promoted Listings charge an ad fee only if the item sells. The page gives no ad rates, so we leave ads out of our examples.",
      ],
    },
    {
      heading: "12. How to work out the price you need",
      paragraphs: [
        "You often know your cost and the profit you want, and need the price. Because the fee is a percentage of the price, you divide. You do not add.",
        "The formula for a flat rate is: price = (cost + target profit + per-order fee) divided by (1 minus the rate).",
        "Example: your cost is $20 (item plus label) and you want $9 profit. The rate is 13.6% and the per-order fee is $0.40. The price is (20 + 9 + 0.40) divided by 0.864, which is $34.03. Check it. The fee is 13.6% of $34.03, which is $4.63. Add $0.40 and the total fee is $5.03. Then $34.03 minus $5.03 minus $20 is $9.00.",
        "Now the same product in a category where a Basic Store has a 9.35% rate. The price is (20 + 9 + 0.40) divided by 0.9065, which is $32.43. You can charge $1.60 less and still make the same profit.",
        "If the answer falls at $10.00 or less, use the $0.30 fee and repeat the sum. If sales tax will be part of the total, remember that the tax adds to the fee base but is not your income.",
      ],
    },
    {
      heading: "13. Spreadsheet formulas you can copy",
      paragraphs: [
        "A spreadsheet is the best way to check many prices at once. Put the total sale amount in cell A2.",
        "Total fee for most categories: =MIN(A2,7500)*0.136 + MAX(A2-7500,0)*0.0235 + IF(A2<=10,0.3,0.4)",
        "Money left after eBay fees: =A2 - (MIN(A2,7500)*0.136 + MAX(A2-7500,0)*0.0235 + IF(A2<=10,0.3,0.4))",
        "Price for a target profit, with cost in B2 and profit in C2 (first pass, assuming an order above $10): =(B2+C2+0.4)/(1-0.136)",
        "Keep the rate in its own cell so you can change it for other categories. For Store sellers, use the Store rate and the $2,500 threshold from the Store fees page.",
      ],
    },
    {
      heading: "14. Provincial sales tax rates on eBay's page",
      paragraphs: [
        "Because sales tax can be part of the fee base, it helps to know the rates. eBay Canada's tax page lists these. The tax is collected from Canada-based buyers, and eBay says it has collected Canadian sales taxes since 1 July 2022.",
      ],
      table: {
        caption: "Canadian sales tax rates listed by eBay.ca, checked 22 December 2026",
        headers: ["Province or territory", "Tax"],
        rows: [
          ["Ontario", "13% HST"],
          ["Most Atlantic provinces", "15% HST"],
          ["Alberta, Northwest Territories, Nunavut, Yukon", "5% GST"],
          ["British Columbia and Manitoba", "5% GST plus 7% PST"],
          ["Quebec", "5% GST plus 9.975% QST"],
          ["Saskatchewan", "5% GST plus 6% PST"],
        ],
      },
      subsections: [
        {
          heading: "What this means for your fees",
          paragraphs: [
            "If tax is in the base, the same item costs you more in fees when it ships to Ontario than to Alberta. On a $55 order, 13% HST adds $7.15, which adds about $0.97 to the fee. 5% GST adds $2.75, which adds about $0.37. These are small, but they add up over a year.",
            "The page does not say whether eBay charges GST or HST on its own fees. For that, check your invoice and your tax adviser.",
          ],
        },
      ],
    },
    {
      heading: "15. How Canada compares with the US page",
      paragraphs: [
        "The main rates on eBay.ca match the main rates on eBay.com. Most categories are 13.6% in both. The per-order fee is $0.30 or $0.40 in both. The tiers above $7,500 are the same.",
        "The differences matter. Canada's insertion fee after 250 free listings is $0.30, and the US page shows $0.35. The international fee in Canada is 0.4% to the US and 1% elsewhere, while the US page shows 1.65%. Basic Store plans are $24.95 monthly in Canada and $27.95 in the US.",
        "The lesson is to use the Canadian page for Canadian pricing, and not a US calculator. The small differences can change a margin on a thin product.",
      ],
    },
    {
      heading: "16. Four seller profiles, four different results",
      paragraphs: [
        "Rates feel abstract until you see them on real sales. Here are four sellers on eBay Canada. The item costs, label costs and sale prices are assumptions for illustration. They are not eBay figures. Every result was computed by script. All use the 13.6% rate unless we say otherwise, with the $0.40 per-order fee.",
        "The reseller sells a used item for a $60 total. It cost $15 and the label cost $12. The fee is $8.16 plus $0.40, which is $8.56. Profit is 60 minus 8.56 minus 15 minus 12, which is $24.44.",
        "The dropshipper sells an item for $40 with free shipping. The supplier cost, delivered, is $26. The fee is $5.44 plus $0.40, which is $5.84. Profit is $8.16, a margin of 20.4%.",
        "The same dropshipper in a Below Standard month pays 19.6%. The fee on the $40 sale is $7.84 plus $0.40, which is $8.24. Profit falls from $8.16 to $5.76. A bad month cost 29% of the profit on that sale.",
        "The electronics seller on a Basic Store sells a $120 total in a category with a 9.35% Store rate. The fee is $11.22 plus $0.40, which is $11.62. With no Store the same sale would pay $16.32 plus $0.40, which is $16.72. If the item cost $85 in all, profit is $23.38 on the Store and $18.28 without it. The Store saves $5.10 on this one sale, which is why the break-even for electronics is low.",
      ],
      table: {
        caption: "Four assumed sellers on eBay Canada (computed by script; costs are assumptions)",
        headers: ["Seller", "Sale total", "Total eBay fee", "Other costs", "Profit"],
        rows: [
          ["Reseller (used item)", "$60.00", "$8.56", "$27.00", "$24.44"],
          ["Dropshipper (normal month)", "$40.00", "$5.84", "$26.00", "$8.16"],
          ["Dropshipper (Below Standard month)", "$40.00", "$8.24", "$26.00", "$5.76"],
          ["Electronics seller with Basic Store (9.35%)", "$120.00", "$11.62", "$85.00", "$23.38"],
        ],
      },
    },
    {
      heading: "17. How to check your fees on a real order",
      paragraphs: [
        "Any calculator can be wrong if its rates are old or if it leaves out part of the base. Test yours against your own statement. It takes five minutes.",
        "Pick one recent order. Write down the total sale amount, including shipping and any sales tax the buyer paid. Multiply by your category rate. Add the per-order fee. Compare the answer with the fee eBay charged.",
        "If the numbers match, your model is right. If they do not, look for the usual causes: a different category rate, a Store rate, tax or shipping missing from the base, an ad fee on the same order, an international fee or a performance surcharge.",
        "Do this test every quarter and whenever eBay announces a fee change. A quick check protects every price you set.",
      ],
    },
    {
      heading: "18. Common mistakes",
      paragraphs: [
        "These are the errors we see most often.",
      ],
      bullets: [
        "Applying the percentage to the item price only. Shipping and tax can be part of the base.",
        "Using 13.6% for every category.",
        "Forgetting the per-order fee, which is almost a fifth of the fee on a $10 sale.",
        "Using the US insertion or international rates for a Canadian account.",
        "Forgetting the 3.25% currency conversion charge when pricing for another currency.",
        "Ignoring the performance surcharge.",
        "Using a Store rate for a category that has a different rate.",
        "Using an old article. Fee pages change, so look at the date on eBay's page.",
      ],
    },
    {
      heading: "19. A checklist before you price",
      paragraphs: [
        "Run through this list for each new product.",
      ],
      bullets: [
        "Which category is the item in, and what is its current rate on eBay.ca?",
        "Is the order total above or below $10, and so which per-order fee applies?",
        "Will I charge shipping, and is it in the base?",
        "Could sales tax be in the base, and is it in my sum?",
        "Am I on a Store plan, and which rates apply?",
        "Will I sell outside Canada, so the international fee or currency charge applies?",
        "What price do I need for my target profit?",
      ],
    },
    {
      heading: "20. Frequently asked questions",
      paragraphs: [
        "How much are eBay seller fees in Canada? For most categories, 13.6% of the total sale amount up to $7,500 per item and 2.35% above, plus a per-order fee of $0.30 or $0.40. Some categories use other rates, such as 15.3% for books, movies and music.",
        "What is the eBay Canada per-order fee? It is $0.30 for orders of $10.00 or less and $0.40 for orders above $10.00. Athletic shoes totalling $150 or more pay 8% with no per-order fee.",
        "Do eBay Canada fees include sales tax? eBay Canada's fee page and Seller Centre page say sale totals include sales tax. eBay's tax page is less specific, so check one order on your statement to confirm how it works for you.",
        "How many free listings do I get on eBay Canada? You get 250 free listings a month. After that, most categories charge $0.30 per listing. A Store gives more. For example, a Basic Store gives 1,000 free fixed-price listings in all categories.",
        "Is an eBay Store worth it in Canada? It depends on your sales and categories. In most categories a Basic Store saves 0.9 points on the final value fee, so the saving alone needs about $2,772 of monthly sales at the monthly price. In some categories, such as most consumer electronics, the saving is bigger.",
        "What is the eBay Canada international fee? If you do not use eBay International Shipping, it is 0.4% of the sale for shipments to the US and 1% for other countries. It is not charged for eBay International Shipping sales from a Canadian-registered address.",
        "Do I pay a fee to convert currency on eBay Canada? Canadian-registered sellers pay a 3.25% seller currency conversion charge on top of the base exchange rate when eBay converts funds.",
        "What happens to my fees if my account is below standard? eBay adds 6 percentage points to the final value fee the following month. After four or more consecutive months, it adds 7 points. A very high rate of items not as described adds 5 points, rising to 6.",
      ],
    },
  ],
  tools: [
    { label: "eBay fee calculator", href: "/free-tools/ebay-fee-calculator" },
    { label: "Profit calculator", href: "/free-tools/profit-margin-calculator" },
    { label: "Break-even calculator", href: "/free-tools/ebay-break-even-calculator" },
    { label: "Dropshipping profit calculator", href: "/free-tools/ebay-dropshipping-profit-calculator" },
  ],
  sources: [
    { label: "eBay Canada selling fees", url: "https://www.ebay.ca/help/selling-fees/selling/selling-fees?id=4822", checkedAt: "2026-12-22" },
    { label: "eBay Canada Store selling fees", url: "https://www.ebay.ca/help/selling/selling-fees/store-fees?id=4809", checkedAt: "2026-12-22" },
    { label: "eBay Canada Seller Centre: understanding selling fees", url: "https://www.ebay.ca/sellercentre/selling/seller-fees", checkedAt: "2026-12-22" },
    { label: "eBay Canada tax information", url: "https://www.ebay.ca/sellercentre/payments-and-fees/tax-information", checkedAt: "2026-12-22" },
    { label: "eBay Canada fees and costs charged", url: "https://www.ebay.ca/help/selling/fees-credits-invoices/fees-selling-costs-charged?id=5297", checkedAt: "2026-12-22" },
  ],
  screenshotRequirements: [],
};
