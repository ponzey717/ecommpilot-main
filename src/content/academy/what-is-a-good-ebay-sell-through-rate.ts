import type { GrowthGuide } from "@/content/growth-guides";

export const goodSellThrough: GrowthGuide = {
  slug: "what-is-a-good-ebay-sell-through-rate", title: "eBay Sell-Through Rate: Formula, Good Rates and Traps",
  description: "Learn how to calculate your eBay sell through rate, which formula to use, what counts as a good rate and the traps that mislead you, with worked examples.",
  primaryKeyword: "ebay sell through rate", region: "US, UK and Australia", status: "published", datePublished: "2027-01-13T06:00:00Z", dateModified: "2026-12-22",
  topic: "Research", readingMinutes: 17,
  lead: "Your eBay sell through rate tells you how much of the supply buyers actually bought. It is a quick check on demand, but only if you use one formula, count the right things and read the number with care.",
  introSummary: "Sell-through compares items sold with items available. The calculator on this site uses sold ÷ (sold + active) × 100: 30 sold and 70 active gives 30%. Other sellers use sold ÷ listed or sold ÷ active. There is no official standard, so pick one formula and keep to it.",
  processFlowTitle: "Using sell-through well",
  processFlow: ["Exact search", "Count sold", "Count active", "Calculate", "Check price", "Check margin"],
  sections: [
    { heading: "1. What eBay sell-through rate means", paragraphs: [
      "Sell-through rate compares how many of an item sold with how many were available. It is one of the quickest ways to judge demand before you buy stock. A product with many sales and few listings is in demand. A product with few sales and many listings is crowded.",
      "eBay added a sell-through rate metric to its Product Research tool in October 2024. eBay describes it as the percentage of similar items sold during a specific period.",
    ] },
    { heading: "2. The formulas, and why people disagree", paragraphs: [
      "There is more than one way to write the formula. Knowing the difference stops you from comparing numbers that are not alike.",
      "On the same counts, the three formulas give three answers. That is why sellers on the eBay Community see differences between their own calculation and eBay's figure.",
    ], table: { caption: "Same market, three formulas (30 sold, 70 active)", headers: ["Formula", "Calculation", "Result"], rows: [["Sold ÷ (sold + active)", "30 ÷ 100", "30.0%"], ["Sold ÷ active", "30 ÷ 70", "42.9%"], ["Active ÷ sold", "70 ÷ 30", "2.3 listings per sale"]] },
      bullets: ["Sold ÷ listed: common for your own inventory. 96 sold of 120 listed is 80%.", "Sold ÷ active: a reseller research convention that can pass 100%.", "Sold ÷ (sold + active): never passes 100%. Used by the calculator on this site."] },
    { heading: "3. How to gather the counts", paragraphs: [
      "Search for the exact item, not a broad term. Apply the Sold Items filter and note the count. Seller guides say the sold view covers roughly the last 90 days, so treat it as a 90-day figure unless you know otherwise.",
      "Clear the filter and count active listings for the same search, with the same condition. Write down the date. Counts change every day.",
    ], figure: { src: "/images/tools/ebay-sell-through-rate-calculator-screenshot.png", alt: "Sell-through rate calculator with 30 sold and 70 active", caption: "Enter the two counts and the calculator shows the rate." } },
    { heading: "4. What is a good eBay sell-through rate?", paragraphs: [
      "There is no standard. Context decides. On the sold ÷ (sold + active) formula, many sellers treat rates below about 20% as slow, 20% to 50% as moderate and above 50% as strong. These are rules of thumb, not eBay rules.",
      "A good rate says demand exists. It does not say you can profit. A product with a high rate and a tiny margin is a busy way to earn nothing. Always check the margin next.",
    ] },
    { heading: "5. Four ways the number can mislead you", paragraphs: [
      "Treat sell-through as a clue, not an answer.",
    ], bullets: ["A broad search mixes products.", "Many listings are multi-quantity, so one listing can hide a lot of stock.", "Sold items may have sold at much lower prices than active ones.", "Seasonality: a hot month can be followed by a cold one."] },
    { heading: "6. Days of supply", paragraphs: [
      "A related number is days of supply. Divide sold by the number of days in your period to get sales per day, then divide active listings by that. With 30 sold in 90 days that is 0.33 sales a day, so 70 active listings would take about 210 days to clear. That suggests plenty of competition.",
    ], widget: "fee-check" },
    { heading: "7. Using sell-through when you source", paragraphs: [
      "Compare several products and keep the ones with a high rate and enough margin. If the rate is high, you may hold your price. If it is low, you may need to cut price or choose another product.",
      "For dropshipping, sell-through helps you avoid listing items that rarely sell. Your listings still cost time, so spend it where demand is real.",
    ] },
    { heading: "8. What to do after you have the rate", paragraphs: [
      "If the rate looks good, check the margin with the profit calculator and the break-even calculator. If the rate looks poor, do not just lower the price. Ask whether the search is too broad, whether the item is out of season or whether the listings are poor.",
    ] },
    { heading: "9. Frequently asked questions", paragraphs: [
      "Can sell-through be over 100%? On sold ÷ active it can. On sold ÷ (sold + active) it cannot.",
      "Where do I find sold counts? Use the Sold Items filter, or Product Research in Seller Hub.",
      "Why does my number differ from eBay's? Formulas and periods differ.",
      "Does a high rate guarantee profit? No. Fees, cost and price decide profit.",
      "How do I find my eBay sell-through rate? Use Product Research in Seller Hub, which shows a sell-through rate for searches of items sold 90 days ago or less, or count sold and active listings yourself and apply one formula.",
      "How long a period does eBay's sell-through rate cover? eBay's help page says the rate is shown for searches of items sold 90 days ago or less, and Product Research date ranges run from one day to three years.",
      "What is a good sell-through rate for a new product? There is no official figure. Many sellers treat above about 50% as strong on sold ÷ (sold + active), but check margin and sample size first.",
      "How do I calculate my own store's sell-through? Divide the items that sold by the items you listed in the same period, and group listings by the month they went live to compare fairly.",
    ] },
  ],
  tools: [{ label: "Sell-through calculator", href: "/free-tools/ebay-sell-through-rate-calculator" }, { label: "Profit calculator", href: "/free-tools/profit-margin-calculator" }, { label: "Break-even calculator", href: "/free-tools/ebay-break-even-calculator" }],
  sources: [
    { label: "eBay UK Seller Centre: sell-through rate metric", url: "https://www.ebay.co.uk/sellercentre/news/2024-october/product-research-tool", checkedAt: "2026-12-22" },
    { label: "eBay: Product Research", url: "https://www.ebay.com/help/selling/selling-tools/product-research?id=4853", checkedAt: "2026-12-22" },
    { label: "FlowLister: eBay sell-through rate guide", url: "https://flowlister.com/blog/ebay-sell-through-rate/", checkedAt: "2026-12-22" },
    { label: "eBay Community: sell-through rate calculation", url: "https://community.ebay.com/t5/Selling/Sell-Through-Rate-Calculation-Question/m-p/33605999", checkedAt: "2026-12-22" },
  ],
  screenshotRequirements: [],
};
