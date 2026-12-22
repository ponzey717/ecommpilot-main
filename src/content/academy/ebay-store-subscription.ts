import type { GrowthGuide } from "@/content/growth-guides";

// Fee figures: eBay.com selling fees and Store selling fees pages, eBay Seller Center, eBay Stores subscription terms, eBay Australia and UK pages, checked 22 December 2026. Examples are plain arithmetic.
export const guide: GrowthGuide = {
  slug: "ebay-store-subscription",
  title: "eBay Store Subscription: Levels, Costs and Break-Even",
  description: "An eBay Store subscription costs $4.95 to $2,999.95 a month on eBay.com. See each level, the fee savings, a break-even table and when a Store is worth it.",
  primaryKeyword: "ebay store subscription",
  region: "US, UK and Australia",
  status: "published",
  datePublished: "2027-03-11T06:00:00Z",
  dateModified: "2026-12-22",
  topic: "Fix a problem",
  readingMinutes: 16,
  lead: "An eBay Store subscription is a monthly or yearly plan that lowers some of your selling fees and gives you more free listings. It does not make items sell. On eBay.com the price runs from $4.95 a month to $2,999.95 a month. Here is what each level costs, what it saves, and how to check if it pays for itself.",
  introSummary: "An eBay Store subscription on eBay.com has five levels: Starter, Basic, Premium, Anchor and Enterprise. With yearly billing they cost $4.95, $21.95, $59.95, $299.95 and $2,999.95 a month. Basic and above cut the final value fee in most categories from 13.6% to 12.7% and add free listings. It pays off only when the savings beat the monthly price.",
  processFlowTitle: "How to decide on a Store subscription",
  processFlow: ["List your monthly sales and listings", "Find your category fee rate", "Work out the fee savings", "Add the listing savings", "Compare with the plan price", "Subscribe or wait"],
  sections: [
    {
      heading: "1. What an eBay Store subscription is",
      paragraphs: [
        "An eBay Store is a paid plan for sellers. You pay a monthly or yearly fee. In return you get a branded store page, more free listings each month, and lower fees at some levels.",
        "eBay describes a Store as a way to group all your listings in one branded place. It also gives access to extra business tools and discounted fees. Each level has its own fee table and its own number of free listings.",
        "A Store is not required to sell on eBay. You can sell as a regular seller with no subscription. Many sellers do this for years. The question is not whether you can sell without a Store. The question is whether the Store saves you more than it costs.",
        "This guide uses eBay.com figures first, because most readers ask about the US site. UK and Australia are covered in their own section, because those sites use different names and prices.",
        "A quick warning: fees change. Every number below was checked on eBay's own pages on 22 December 2026. Before you pay, open your Seller Hub and confirm the price on screen. If eBay shows a different number, trust eBay.",
      ],
    },
    {
      heading: "2. The five Store levels and what they cost on eBay.com",
      paragraphs: [
        "eBay.com has five Store levels: Starter, Basic, Premium, Anchor and Enterprise. Each level has two prices, because you can pay by the month or by the year.",
        "The yearly price is lower. eBay lists it as a price per month, but the term lasts a full year. The table shows both, as given on eBay's Store selling fees page.",
        "Enterprise is shown as not currently available on a monthly term. It is offered on a yearly term only.",
      ],
      table: {
        caption: "Store subscription price per month on eBay.com (checked 22 December 2026)",
        headers: ["Store level", "Monthly term", "Yearly term (price per month)"],
        rows: [
          ["Starter", "$7.95", "$4.95"],
          ["Basic", "$27.95", "$21.95"],
          ["Premium", "$74.95", "$59.95"],
          ["Anchor", "$349.95", "$299.95"],
          ["Enterprise", "Not currently available", "$2,999.95"],
        ],
      },
      subsections: [
        {
          heading: "Monthly or yearly: which one?",
          paragraphs: [
            "Choose monthly if you are testing. A monthly plan renews each month and has no early termination fee. You can leave when the month ends.",
            "Choose yearly only when you are sure. The yearly price is lower, but eBay charges an early termination fee if you cancel before the last month of the term. Section 9 explains that fee with eBay's own examples.",
            "A simple rule: start monthly, run it for three months, and check your real numbers. If the Store clearly pays, switch to yearly to cut the price.",
          ],
        },
      ],
    },
    {
      heading: "3. What you get at each level: free listings and listing fees",
      paragraphs: [
        "Every seller gets some free listings each month. eBay calls these zero insertion fee listings. A regular seller with no Store gets 250 a month. After that, each extra listing costs $0.35.",
        "A Store raises the number of free listings and lowers the fee after the free ones run out. Fixed-price listings are the ones most dropshippers use, so that column matters most.",
        "The table below is built from eBay's Store selling fees page. Some free listings apply to all categories and some only to select categories, so read the notes under the table.",
      ],
      table: {
        caption: "Free listings per month and the fee after them, eBay.com",
        headers: ["Level", "Free fixed-price listings", "Fee after free fixed-price", "Free auction-style listings", "Fee after free auction-style"],
        rows: [
          ["No Store", "250 (any format)", "$0.35", "250 (any format)", "$0.35"],
          ["Starter", "250 (any format)", "$0.30", "250 (any format)", "$0.30"],
          ["Basic", "1,000 (all categories); 10,000 (select categories)", "$0.25", "250 (select categories)", "$0.25"],
          ["Premium", "10,000 (all); 50,000 (select)", "$0.10", "500 (select categories)", "$0.15"],
          ["Anchor", "25,000 (all); 75,000 (select)", "$0.05", "1,000 (select categories)", "$0.10"],
          ["Enterprise", "100,000 (all and select)", "$0.05", "2,500 (select categories)", "$0.10"],
        ],
      },
      bullets: [
        "Free listings reset every month. Unused free listings do not carry over, according to eBay's Store terms.",
        "Insertion fees are not refunded if the item does not sell.",
        "Good 'Til Cancelled listings renew each month, and each renewal can use up a free listing or cost a fee.",
        "Enterprise sellers can buy add-on bundles of listings: 10,000 listings for $250.00 or 50,000 for $1,000.00, usable in the month of purchase.",
        "Your own Seller Hub shows how many free listings you have left. Check it before you list in bulk.",
      ],
    },
    {
      heading: "4. How a Store changes your selling fees",
      paragraphs: [
        "Free listings are only half of the story. The bigger saving for most sellers is the final value fee, the percentage eBay takes from each sale.",
        "On eBay.com, a regular seller pays 13.6% of the total sale amount, up to $7,500 per item, and 2.35% on any part above that. This is for most categories. The total sale amount includes the item price, shipping you charge, and sales tax where it applies.",
        "A Starter Store pays the same 13.6% in most categories. So Starter does not lower your percentage fee in those categories. What it gives is a small cut in the fee for listings above the free allowance, plus store features.",
        "Basic, Premium, Anchor and Enterprise share one fee table. In most categories the rate is 12.7% on the part of each item up to $2,500, and 2.35% above $2,500. That is 0.9 percentage points lower than the 13.6% regular rate.",
        "The per-order fee does not change with a Store. It is $0.30 for orders of $10.00 or less and $0.40 for orders above $10.00.",
        "Some categories use other rates. For example, eBay lists Books, Movies and Music at 15.3% for both groups, Cameras and Photo, Cell Phones and Consumer Electronics at 9.35% on the Basic and above table, and Guitars and Basses at 6.7%. Always look up your own category. A Store may save you nothing in a category where the rates are the same.",
      ],
      table: {
        caption: "Final value fee for most categories, eBay.com",
        headers: ["Seller type", "Rate on the sale", "Rate on the part above the limit", "Per-order fee"],
        rows: [
          ["No Store or Starter", "13.6% up to $7,500 per item", "2.35%", "$0.30 up to $10.00, $0.40 above"],
          ["Basic, Premium, Anchor, Enterprise", "12.7% up to $2,500 per item", "2.35%", "$0.30 up to $10.00, $0.40 above"],
        ],
      },
      subsections: [
        {
          heading: "What a Store does not change",
          paragraphs: [
            "A Store does not remove ad fees. If you use Promoted Listings, you still pay the ad rate you choose.",
            "It does not remove the extra final value fee that eBay adds when your seller performance is Below Standard. eBay lists 6% for Below Standard, rising to 7% after four or more months in a row, and 5% for a very high rate of Item Not as Described, rising to 6%.",
            "It does not change your selling limits. eBay says opening a Store does not raise them.",
            "eBay's Seller Center says a Store can save up to 50% on final value fees compared with non-Store rates. That figure is a ceiling, not a typical result. For most categories on the Store selling fees page, the difference is the 0.9 points shown above.",
          ],
        },
      ],
    },
    {
      heading: "5. Break-even: how much must you sell for a Store to pay?",
      paragraphs: [
        "Here is the simple test. Take the fee savings from the lower percentage. Add any listing-fee savings. Compare the total with the price of the plan. If savings are bigger, the Store pays. If not, it costs you money.",
        "First, the percentage saving alone. The gap between 13.6% and 12.7% is 0.9% of your sales. Divide the plan price by 0.009 and you get the monthly sales needed to break even on that saving.",
        "We used the yearly price of $21.95 for Basic and the monthly price of $27.95 for Basic. The result is $2,439 and $3,106 in monthly sales, rounded up. Below those sales, the percentage saving alone does not cover the plan.",
        "These numbers assume your items sell in a category that charges 13.6% as a regular seller and 12.7% with a Basic Store, and that each item sells for $2,500 or less.",
      ],
      table: {
        caption: "Basic Store break-even on the percentage saving alone (0.9% of sales)",
        headers: ["Monthly sales", "Fee saving (0.9%)", "Result on yearly price $21.95", "Result on monthly price $27.95"],
        rows: [
          ["$1,000", "$9.00", "Lose $12.95", "Lose $18.95"],
          ["$2,000", "$18.00", "Lose $3.95", "Lose $9.95"],
          ["$3,000", "$27.00", "Gain $5.05", "Lose $0.95"],
          ["$5,000", "$45.00", "Gain $23.05", "Gain $17.05"],
          ["$10,000", "$90.00", "Gain $68.05", "Gain $62.05"],
        ],
      },
      subsections: [
        {
          heading: "Break-even for the higher levels",
          paragraphs: [
            "Premium and above share the same 12.7% rate as Basic in most categories. So the percentage saving is the same 0.9%. The only reason to pay more is more free listings.",
            "For Premium at the yearly price of $59.95, the percentage saving alone needs about $6,661 in monthly sales. For Anchor at $299.95, it needs about $33,328. These are the sales levels where the percentage saving covers the plan price. A seller who lists very many items may reach the break-even sooner because of listing fees.",
            "Our advice is simple. Do not buy a higher level for the percentage alone. Buy it only when the number of listings you need is above what the lower level gives free.",
          ],
        },
      ],
    },
    {
      heading: "6. Break-even with listing fees included",
      paragraphs: [
        "Dropshippers often keep many listings live. Listing counts can change the answer a lot. Take a seller with 2,000 fixed-price listings in a month, using eBay.com figures.",
        "Without a Store, the first 250 are free. The other 1,750 cost $0.35 each. That is $612.50.",
        "With a Basic Store, the first 1,000 fixed-price listings are free. The other 1,000 cost $0.25 each. That is $250.00. The listing saving is $362.50 before paying for the plan.",
        "Now add the percentage saving. Say the seller makes $3,000 in sales that month. The 0.9% saving is $27.00. The total saving is $389.50. Subtract the Basic yearly price of $21.95 and the seller is ahead by $367.55.",
        "A second seller keeps only 600 listings. Without a Store, 350 are above the free amount, so the fee is $122.50. With Basic, all 600 are free. The saving is $122.50 before the plan price.",
        "The point: if you keep many listings live, the free listings can be worth more than the percentage cut. If you keep few listings, the percentage cut is the main thing.",
      ],
      table: {
        caption: "Worked listing-fee example, eBay.com, fixed-price listings",
        headers: ["Case", "No Store listing fees", "Basic Store listing fees", "Listing saving"],
        rows: [
          ["2,000 listings in a month", "$612.50", "$250.00", "$362.50"],
          ["600 listings in a month", "$122.50", "$0.00", "$122.50"],
          ["1,500 listings in a month (Basic compared with no Store)", "$437.50", "$125.00", "$312.50"],
        ],
      },
      bullets: [
        "These are fee comparisons only. They do not include product cost, shipping or ads.",
        "Listing fees depend on counting the same way eBay does. Check your invoice or Seller Hub for the real count.",
        "If a Good 'Til Cancelled listing renews each month, it counts again each month.",
      ],
    },
    {
      heading: "7. Is an eBay Store worth it for you? A decision guide",
      paragraphs: [
        "Use these steps in order. Stop at the first one that gives you a clear answer.",
        "Step 1. Find your real monthly sales. Use the last three months from your statement, not a hope for next month. A Store is a poor bet on hoped-for sales.",
        "Step 2. Find the final value fee rate for your main category. Open eBay's Store selling fees page and look at both tables. If the two rates are the same in your category, the percentage saving is zero.",
        "Step 3. Count your monthly listings. Use the highest month, because a Store counts per calendar month.",
        "Step 4. Work out the fee saving as shown above. Compare it with the yearly and monthly price.",
        "Step 5. Look at what else you want. Some sellers want the Store for features, such as branded pages or tools, not only for fees. Value those honestly. A feature you will not use is worth nothing.",
        "Step 6. Decide. If savings are well above the price, subscribe. If they are close, wait a month and test again. If they are below the price, skip it.",
      ],
      bullets: [
        "A seller with only $1,000 or $2,000 in monthly sales does not cover the Basic price from the percentage saving alone (see the table in section 5).",
        "A seller with $3,000 or more in monthly sales and more than 1,000 listings gains from both the percentage and the free listings, as the worked example in section 6 shows.",
        "A seller whose main category has a very different rate, or the same rate in both tables, must check the table. Do not copy the 12.7% figure.",
        "If your profit per sale is thin, a 0.9 point saving is a real help. If it is thick, you may not need it.",
      ],
      subsections: [
        {
          heading: "A tool to check your own numbers",
          paragraphs: [
            "Use the eBay fee calculator to find what you pay per order. Then use the profit calculator to see what a lower fee does to your margin. Run it twice: once at the regular rate and once at the Store rate for your category.",
          ],
        },
      ],
    },
    {
      heading: "8. How to open an eBay Store subscription on eBay.com",
      paragraphs: [
        "You need an eBay seller account with a linked checking account for payouts. eBay also says to plan which Store features you need before you choose a level.",
        "eBay's own steps are short. Go to Choose a Store Subscription. Find the level you want and select Select and review. Choose a term, yearly or monthly, and enter a store name. Then select Submit order.",
        "When you sign up, eBay charges a prorated fee for the days from sign-up to the start of the subscription term, plus the fee for the next full month. So your first bill can be bigger than the monthly price.",
        "Your Store name has rules. It must start and end with a letter or number. It cannot contain the characters less-than, greater-than or @. It cannot contain www. It cannot end with a web address ending such as .com or .net. It cannot be another eBay member's username. It cannot contain eBay or a confusingly similar word. It cannot be the same as, or confusingly close to, a trademarked company name.",
        "In your store web address, eBay removes special characters, turns spaces into hyphens and uses lowercase letters. Pick a short name that matches your brand so the address stays clean.",
      ],
      bullets: [
        "Have your payout bank account linked and verified first.",
        "Choose a name you can keep. Changing a brand later is work.",
        "Pick monthly for the first term unless you are certain.",
        "Add your store policies and categories after you subscribe.",
      ],
    },
    {
      heading: "9. Billing, upgrades, downgrades and the early termination fee",
      paragraphs: [
        "These rules come from eBay's Store subscription terms. Read them before you choose a yearly term.",
        "All subscriptions renew automatically unless you cancel. For yearly plans, eBay emails you at least 15 days before the term ends.",
        "Store fees are included on your monthly invoice for sellers not on managed payments. For managed payments sellers, eBay keeps the fees from your payouts, and charges your payment method if payouts are too small.",
      ],
      table: {
        caption: "What happens when you cancel or change a plan (eBay Store terms)",
        headers: ["Action", "What happens"],
        rows: [
          ["Cancel a monthly plan during the mandatory period", "You pay for that period and keep benefits through it."],
          ["Cancel a monthly plan after that period", "You pay for the whole calendar month in which you cancel and keep benefits until it ends."],
          ["Cancel a yearly plan before the last calendar month", "An early termination fee applies, plus the current fee for the cancellation month."],
          ["Cancel a yearly plan in the last calendar month", "No early termination fee, but you pay that month's fee."],
          ["Upgrade to a higher level", "Unused fees from the current plan are credited and the new plan is prorated. No early termination fee. Free listings from the old plan end at once and do not roll over."],
          ["Downgrade a monthly plan", "The higher rate applies through the end of the month or mandatory period, then the lower rate."],
          ["Downgrade a yearly plan before the last month", "The early termination fee applies and the higher fee is billed through the end of the current month."],
        ],
      },
      subsections: [
        {
          heading: "How the early termination fee works",
          paragraphs: [
            "The fee applies to yearly plans only. eBay's formula is the number of months remaining times the monthly fee, divided by three. Monthly plans have no early termination fee.",
            "eBay gives examples. With one month left, the fee is $1.65 for Starter, $7.32 for Basic, $19.98 for Premium, $99.98 for Anchor and $999.98 for Enterprise. With twelve months left, it is $19.80, $87.80, $239.80, $1,199.80 and $11,999.80.",
            "Using the same formula, a Basic yearly plan with six months left would be $43.90. That is our own arithmetic from eBay's formula, not a figure from eBay. Your account screen shows the real number.",
            "The lesson: a yearly plan is cheaper only if you stay. If you are unsure, the monthly price is the safer test.",
          ],
        },
      ],
    },
    {
      heading: "10. How to cancel an eBay Store subscription",
      paragraphs: [
        "On eBay.com, go to your Subscriptions page at ebay.com/sub/manage, find your active Store subscription and select Cancel subscription. Add-on packages such as Selling Manager Pro are cancelled with it.",
        "Auction-style listings stay active until they end or sell. Active fixed-price listings may be subject to standard fees after you close your Store.",
        "Starting on the first day of the month after you cancel, Store fees and benefits no longer apply. Standard fees apply to new or renewed listings from then on.",
        "eBay saves your Store settings for 30 days after closing, so you can reopen it if you change your mind.",
        "Before you cancel, check three things. First, the date. You pay for the whole calendar month in which you cancel, so cancelling early in a month does not save money, and you keep the benefits until that month ends. Second, a yearly plan may carry an early termination fee. Third, your free listings stop, so look at how many listings you have live and what they will cost at regular rates.",
      ],
    },
    {
      heading: "11. UK, Australia and other eBay sites",
      paragraphs: [
        "Store names and prices are different on other eBay sites. Do not copy US numbers to your own market.",
        "On eBay UK, Stores are called Shops. eBay's UK page lists Basic at £27 a month, Featured at £77 a month and Anchor at £437 a month. It lists free fixed-price listings of 250, 1,500 and unlimited, and free 7-day auction-style listings of 100, 600 and 1,000. The UK page gives no yearly prices. It shows the final value fee by category, not by Shop level. For example, it lists Everything Else at 12.9% and Clothes, Shoes and Accessories at 11.9%. The per-order fee is £0.30 for orders of £10.00 or less and £0.40 above.",
        "That UK detail matters. If the percentage does not change with your Shop level, the saving comes from listing fees and tools, not from a lower percentage. Check this on the UK page before you pay.",
        "On eBay Australia, Stores are now called eBay Pro. eBay's page says eBay Pro was formerly known as eBay Stores. It lists plans in Australian dollars including GST: Starter with no monthly fee at a 13.4% final value fee, Basic at $27.45, Featured at $82.45 and Anchor at $604.95. The page shows ranges for Basic and above, such as 8.0% to 13.1% for Basic. It also lists a free listing limit of 250,000 a month and a $0.06 fee for additional listings. An older Australian Store terms page says it is retired and points to the eBay Pro terms.",
        "On eBay Canada, eBay describes Basic, Premium and Anchor levels with different fees and free listings. We did not find a price table on the page we checked, so open your Seller Centre for current Canadian prices.",
      ],
      table: {
        caption: "Store plan names and starting prices by site (as listed by eBay, checked 22 December 2026)",
        headers: ["Site", "Name", "Plan examples"],
        rows: [
          ["eBay.com (US)", "Stores", "Starter, Basic, Premium, Anchor, Enterprise; $4.95 to $2,999.95 a month on a yearly term"],
          ["eBay UK", "Shops", "Basic £27, Featured £77, Anchor £437 a month"],
          ["eBay Australia", "eBay Pro", "Starter (no monthly fee), Basic $27.45, Featured $82.45, Anchor $604.95 (AUD incl. GST)"],
        ],
      },
    },
    {
      heading: "12. Common mistakes to avoid",
      paragraphs: [
        "These are the errors we see most often when sellers decide on a Store. Each one is easy to avoid.",
      ],
      bullets: [
        "Paying for a Store before checking the category fee. In some categories the Store rate and the regular rate are the same.",
        "Buying a yearly plan on hope. The early termination fee makes leaving costly.",
        "Reading the yearly price as the monthly price. The lower price per month needs a one-year term.",
        "Ignoring the first bill. Sign-up includes a prorated charge plus the next full month.",
        "Counting the 0.9% saving on the wrong base. The fee base is the total sale, including shipping you charge and sales tax.",
        "Forgetting ads. A Store does not lower your Promoted Listings rate.",
        "Buying a higher level for the percentage. Premium and above share the Basic rate in most categories. They add free listings.",
        "Forgetting to downgrade after a slow season. Review your plan every quarter.",
      ],
    },
    {
      heading: "13. A simple checklist before you pay",
      paragraphs: [
        "Copy this list into your notes. If you can answer each line with a number, you are ready.",
      ],
      bullets: [
        "Average monthly sales for the last three months.",
        "Your highest monthly listing count.",
        "Your main category fee rate as a regular seller.",
        "Your main category fee rate on the Basic and above table.",
        "The fee saving in dollars.",
        "The listing-fee saving in dollars.",
        "The monthly price and the yearly price.",
        "The early termination fee if you leave at month six.",
        "The one feature, if any, you will actually use.",
      ],
    },
    {
      heading: "14. Frequently asked questions",
      paragraphs: [
        "How much does an eBay Store subscription cost? On eBay.com the yearly-term price is $4.95 a month for Starter, $21.95 for Basic, $59.95 for Premium, $299.95 for Anchor and $2,999.95 for Enterprise. Monthly terms cost $7.95, $27.95, $74.95 and $349.95 for the first four levels. Enterprise is not offered monthly at present.",
        "Is an eBay Store worth it? It is worth it when the fee and listing savings are bigger than the plan price. For Basic at the yearly price, the 0.9% saving alone needs about $2,439 in monthly sales in categories where the Store rate is 12.7% and the regular rate is 13.6%. Many sellers with lots of listings gain sooner because of free listings.",
        "Do I need a Store to sell on eBay? No. You can sell with no subscription. A regular seller gets 250 free listings a month on eBay.com, then pays $0.35 per extra listing.",
        "Does a Store lower the final value fee? On eBay.com, Basic and above lower it in most categories, from 13.6% to 12.7% on the part up to $2,500 per item. Starter pays the same 13.6% in most categories. Some categories use different rates, so check yours.",
        "Can I cancel an eBay Store subscription at any time? You can cancel from your Subscriptions page. A monthly plan has no early termination fee, but you pay for the full month you cancel in. A yearly plan can carry an early termination fee if you leave before the last month.",
        "What happens to my listings if I cancel my Store? Auction-style listings stay active until they end or sell. Fixed-price listings may be subject to standard fees. Store fees and benefits end from the first day of the next month, and eBay keeps your Store settings for 30 days.",
        "Can I switch to a higher Store level? Yes. eBay credits unused fees from the current plan and prorates the new plan. No early termination fee applies on an upgrade, but free listings from the old plan end at once.",
        "Are the prices the same on eBay UK and Australia? No. eBay UK lists Shops at £27, £77 and £437 a month. eBay Australia lists eBay Pro plans in AUD including GST. Use your own site's page for the real price.",
      ],
    },
  ],
  tools: [
    { label: "eBay fee calculator", href: "/free-tools/ebay-fee-calculator" },
    { label: "Profit calculator", href: "/free-tools/profit-margin-calculator" },
    { label: "Break-even calculator", href: "/free-tools/ebay-break-even-calculator" },
  ],
  sources: [
    { label: "eBay.com Store selling fees", url: "https://www.ebay.com/help/selling/fees-credits-invoices/store-selling-fees?id=4809", checkedAt: "2026-12-22" },
    { label: "eBay.com selling fees", url: "https://www.ebay.com/help/selling/fees-credits-invoices/selling-fees?id=4822", checkedAt: "2026-12-22" },
    { label: "eBay Stores subscription terms", url: "https://pages.ebay.com/mc/en-us/stores/subscriptionterms2020.html", checkedAt: "2026-12-22" },
    { label: "eBay Seller Center: Store subscriptions and benefits", url: "https://www.ebay.com/sellercenter/payments-and-fees/subscriptions-and-fees", checkedAt: "2026-12-22" },
    { label: "eBay help: Open an eBay Store", url: "https://www.ebay.com/help/selling/ebay-stores/open-ebay-store?id=4092", checkedAt: "2026-12-22" },
    { label: "eBay help: Close your eBay Store", url: "https://www.ebay.com/help/selling/ebay-stores/close-ebay-store?id=4091", checkedAt: "2026-12-22" },
    { label: "eBay UK selling fees", url: "https://www.ebay.co.uk/help/selling/fees-credits-invoices/selling-fees?id=4809", checkedAt: "2026-12-22" },
    { label: "eBay Australia: eBay Pro", url: "https://www.ebay.com.au/sellercentre/ebay-pro", checkedAt: "2026-12-22" },
    { label: "eBay Canada: eBay Stores overview", url: "https://www.ebay.ca/help/selling/ebay-stores/ebay-stores?id=4071", checkedAt: "2026-12-22" },
  ],
  screenshotRequirements: [],
};
