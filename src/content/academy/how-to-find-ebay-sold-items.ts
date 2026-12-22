import type { GrowthGuide } from "@/content/growth-guides";

export const findSoldItems: GrowthGuide = {
  slug: "how-to-find-ebay-sold-items", title: "How to Find eBay Sold Items (and Use Them to Price and Pick Products)",
  description: "Step-by-step: how to see what really sold on eBay, read sold prices, count sold and active listings, and turn them into a sell-through rate.",
  primaryKeyword: "how to see sold items on ebay", region: "US, UK and Australia", status: "published", datePublished: "2026-12-26T06:00:00Z", dateModified: "2026-12-22",
  topic: "Research", readingMinutes: 8,
  lead: "Active listings show what sellers hope for. Sold listings show what buyers paid. Here is how to find sold items, read them correctly and use them to decide what to sell.",
  introSummary: "Search eBay for your item, scroll the filters, and tick Sold Items. The results show items that sold recently, with the price paid. Use exact search words, match condition, and compare the count with active listings to get a sell-through rate. For deeper data, use Product Research in Seller Hub.",
  processFlowTitle: "From search to decision",
  processFlow: ["Exact search", "Sold filter", "Read prices", "Count active", "Sell-through", "Margin check"],
  sections: [
    { heading: "1. Why sold items matter more than active ones", paragraphs: [
      "Anyone can list an item at any price. A high price on an active listing proves nothing. A sold listing shows that a real buyer paid that price.",
      "That is why experienced sellers research sold items before they buy stock or set a price. It answers two questions. Will it sell? And at what price?",
    ] },
    { heading: "2. How to find sold items on eBay", paragraphs: [
      "Type the item into the eBay search box. Use the most exact words you can: brand, model and key detail. Broad words mix many products and give useless numbers.",
      "On the results page, look in the filters for Sold Items (on some sites it is under Show only). Tick it. The results now show recently sold items. Sold prices usually show in green, and the sale price is what the buyer paid.",
      "Sellers' guides say the sold view covers roughly the last 90 days. Treat your count as a 90-day figure unless you know otherwise, and write the date down.",
    ], bullets: ["Search the exact model or part number.", "Tick Sold Items in the filters.", "Choose the right condition: new or used.", "Sort by most recent to see current prices."] },
    { heading: "3. How to read sold prices", paragraphs: [
      "Do not average everything on the page. Separate new from used, single items from packs, and complete items from parts. A few odd results can drag an average far from the truth.",
      "Look at the middle of the range, not the extremes. Check whether sellers charged shipping, because the total the buyer paid is what matters to you. Note whether an item sold by Best Offer, since the listed price may not be the sale price.",
    ] },
    { heading: "4. Count sold and active, then get a sell-through rate", paragraphs: [
      "Write down the sold count. Then clear the sold filter and count active listings for the same search, with the same condition. Enter both numbers in the sell-through calculator.",
      "With 30 sold and 70 active, the share of items that sold is 30%. A higher share means more buyers compared with supply. There is no official standard, and sellers use several formulas, so use the same one every time.",
    ], figure: { src: "/images/tools/ebay-sell-through-rate-calculator-screenshot.png", alt: "Sell-through rate calculator showing 30 sold and 70 active listings", caption: "The sell-through calculator with 30 sold and 70 active listings." } },
    { heading: "5. Use Product Research in Seller Hub", paragraphs: [
      "eBay offers a tool called Product Research in Seller Hub and in the eBay app, subject to eBay's access requirements. It shows sold data for a search and, since October 2024, a sell-through rate metric. eBay describes this metric as the percentage of similar items sold during a specific period.",
      "If you have access, use it to check your own counts. Its figures can differ from a hand count because the time period and formula differ.",
    ] },
    { heading: "6. Mistakes that give false results", paragraphs: [
      "The main mistakes are searching too broadly, mixing conditions, ignoring variations such as colour and size, and forgetting that one listing can sell many units. Another is trusting a single week during a holiday peak.",
      "Check more than one period if you can. A product that sold well last month may be seasonal.",
    ] },
    { heading: "7. What to do next", paragraphs: [
      "If sold counts are healthy, check the margin. Use the fee calculator and the break-even calculator with the sold price. If profit is thin, move on. If the margin is good, write a clear title and check your competition's photos.",
      "Finally, keep a simple record: the search, the date, sold count, active count and typical price. It saves you repeating the work.",
    ] },
  ],
  tools: [{ label: "Sell-through calculator", href: "/free-tools/ebay-sell-through-rate-calculator" }, { label: "Break-even calculator", href: "/free-tools/ebay-break-even-calculator" }, { label: "Fee calculator", href: "/free-tools/ebay-fee-calculator" }],
  sources: [
    { label: "eBay UK Seller Centre: sell-through rate in Product Research", url: "https://www.ebay.co.uk/sellercentre/news/2024-october/product-research-tool", checkedAt: "2026-12-22" },
    { label: "FlowLister: eBay sell-through rate guide", url: "https://flowlister.com/blog/ebay-sell-through-rate/", checkedAt: "2026-12-22" },
  ],
  screenshotRequirements: [],
};
