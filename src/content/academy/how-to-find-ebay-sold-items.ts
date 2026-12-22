import type { GrowthGuide } from "@/content/growth-guides";

export const findSoldItems: GrowthGuide = {
  slug: "how-to-find-ebay-sold-items", title: "eBay Sold Items: How to Find Them and Use the Data",
  description: "Find eBay sold items on desktop, app and Seller Hub, see your own sales, go beyond 90 days with Product Research, and turn sold prices into a safe pricing decision.",
  primaryKeyword: "ebay sold items", region: "US, UK and Australia", status: "published", datePublished: "2026-12-26T06:00:00Z", dateModified: "2026-12-22",
  topic: "Research", readingMinutes: 13,
  lead: "eBay sold items are the best proof of what buyers really pay. Active listings only show what sellers hope for. This guide shows every way to find sold items, how far back each one goes, how to read the numbers and how to turn them into a buying and pricing decision.",
  introSummary: "To see eBay sold items, search for your product, open the filters and tick Sold Items. The results show items that sold recently, with the price paid. Use exact search words, match condition, and compare the count with active listings to get a sell-through rate. For deeper data, use Product Research in Seller Hub.",
  processFlowTitle: "From search to decision",
  processFlow: ["Exact search", "Sold filter", "Read prices", "Count active", "Sell-through", "Margin check"],
  sections: [
    { heading: "1. Why eBay sold items matter more than active listings", paragraphs: [
      "Anyone can list an item at any price. A high price on an active listing proves nothing. A sold listing shows that a real buyer paid that price. That is why experienced sellers research sold items before they buy stock or set a price.",
      "Sold research answers three questions. Will it sell? At what price? And how many other sellers are chasing the same buyers? If you can answer all three with evidence, you are no longer guessing.",
      "It also protects you from a common trap: a product that looks popular because many listings exist, when very few of them ever sell.",
    ] },
    { heading: "2. How to find eBay sold items in search", paragraphs: [
      "Type the item into the eBay search box. Use the most exact words you can: brand, model and key detail. Broad words mix many products and give useless numbers.",
      "On the results page, look in the filters for Sold Items (on some sites it is under Show only). Tick it. The results now show recently sold items. The sale price is what the buyer paid, and sold prices usually show in green.",
      "Sellers' guides say the sold view covers roughly the last 90 days. Treat your count as a 90-day figure unless you know otherwise, and write the date down, because counts change daily.",
      "On eBay UK and eBay Australia the steps are the same. The filter names and positions can differ a little, so look for Sold items in the filter list or under Show only.",
    ], bullets: ["Search the exact model or part number.", "Tick Sold Items in the filters.", "Choose the right condition: new or used.", "Sort by most recent to see current prices.", "Write down the date and the count."] },
    { heading: "3. How to read eBay sold prices", paragraphs: [
      "Do not average everything on the page. Separate new from used, single items from packs, and complete items from parts. A few odd results can drag an average far from the truth.",
      "Look at the middle of the range, not the extremes. Check whether sellers charged shipping, because the total the buyer paid is what matters to you. Note whether an item sold by Best Offer, since the listed price may not be the sale price.",
      "Pay attention to the shape of the prices. If most sales cluster within a few dollars, the market is stable and you can price with confidence. If prices spread widely, ask why. It may be different conditions, different bundles or different seller reputations.",
    ] },
    { heading: "4. Count sold items and active listings, then get a sell-through rate", paragraphs: [
      "Write down the sold count. Then clear the sold filter and count active listings for the same search, with the same condition. Enter both numbers in the sell-through calculator.",
      "With 30 sold and 70 active, the share of items that sold is 30%. A higher share means more buyers compared with supply. There is no official standard, and sellers use several formulas, so use the same one every time.",
      "The calculator on this site uses sold divided by sold plus active. Other sellers use sold divided by active, which can pass 100%. Neither is wrong, but you must not compare numbers made with different formulas.",
    ], figure: { src: "/images/tools/ebay-sell-through-rate-calculator-screenshot.png", alt: "Sell-through rate calculator showing 30 sold and 70 active listings", caption: "The sell-through calculator with 30 sold and 70 active listings." } },
    { heading: "5. A worked example, from search to decision", paragraphs: [
      "Say you are thinking about a phone stand. You search the exact model and tick Sold Items. You find 30 sold in the period and prices between $14 and $19, most near $16. Active listings for the same stand number 70.",
      "Your sell-through is 30 ÷ 100 = 30%. Demand exists, but there is plenty of competition. Now check the margin. If the stand costs you $6 and $3 to deliver, and the sale price is $16 with free shipping, eBay.com fees are $2.18 + $0.40 = $2.58. Profit is $16 − $2.58 − $9 = $4.42, a 27.6% margin.",
      "That is a workable product, but not a rich one. The next questions are about how you will stand out: a better title, better photos, or a bundle. Sold research does not make the decision for you. It makes sure you decide with facts.",
    ] },
    { heading: "6. Use Product Research in Seller Hub for eBay sold items", paragraphs: [
      "eBay offers a free tool called Product Research in Seller Hub and in the eBay app. It shows sold data for a search and, since October 2024, a sell-through rate metric. eBay describes this metric as the percentage of similar items sold during a specific period. More detail on access and limits is in the sections below.",
      "If you have access, use it to check your own counts. Its figures can differ from a hand count because the time period and formula differ. When they disagree, trust neither blindly: find out what each one counts, then decide which question you are answering.",
    ] },
    { heading: "7. Mistakes that give false eBay sold items results", paragraphs: [
      "The main mistakes are searching too broadly, mixing conditions, ignoring variations such as colour and size, and forgetting that one listing can sell many units. Another is trusting a single week during a holiday peak.",
      "A subtler mistake is counting a listing as one sale when it sold many. In a multi-quantity listing, the sold figure can be larger than the number of listings. Read the sold number on the listing, not only the count of results.",
      "Check more than one period if you can. A product that sold well last month may be seasonal.",
    ], bullets: ["Searching with broad words.", "Mixing new and used.", "Ignoring colour, size or pack variations.", "Trusting one week of data.", "Averaging prices without separating bundles."] },
    { heading: "8. What to do next", paragraphs: [
      "If sold counts are healthy, check the margin. Use the fee calculator and the break-even calculator with the sold price. If profit is thin, move on. If the margin is good, write a clear title and check your competition's photos.",
      "Finally, keep a simple record: the search, the date, sold count, active count and typical price. It saves you repeating the work, and it lets you see trends when you repeat the search next month.",
    ] },
    { heading: "9. Frequently asked questions", paragraphs: [
      "How far back do eBay sold items go? Seller guides say the sold items view covers roughly the last 90 days. eBay says Product Research covers the last 3 years of sales data, and your own orders in Seller Hub or My eBay go back 2 years.",
      "Does the sold price include shipping? Not always. Look at the listing and add the shipping charged to get the total the buyer paid.",
      "Can I see sold items without a seller account? Yes, the Sold Items filter on the search page is open to any eBay user. Product Research needs a seller account.",
      "How do I see my own sold items on eBay? Open Seller Hub, go to the Orders tab and choose Orders, or use Orders under Selling in My eBay. eBay says you can view sold items from the past 2 years.",
      "Why can't I see sold items on eBay? The most common causes are search words that are too narrow, a filter that was cleared, or a different eBay site. Product Research also needs Seller Hub access, and on eBay Australia it is for Pro sellers.",
      "Is Product Research free? eBay's UK Seller Centre calls it a free tool. Check your own site's help page, because access rules differ by plan.",
      "Is a high sell-through rate always good? It is a good sign for demand, but fees, cost and competition decide profit.",
    ] },
  ],
  tools: [{ label: "Sell-through calculator", href: "/free-tools/ebay-sell-through-rate-calculator" }, { label: "Break-even calculator", href: "/free-tools/ebay-break-even-calculator" }, { label: "Fee calculator", href: "/free-tools/ebay-fee-calculator" }],
  sources: [
    { label: "eBay UK Seller Centre: sell-through rate in Product Research", url: "https://www.ebay.co.uk/sellercentre/news/2024-october/product-research-tool", checkedAt: "2026-12-22" },
    { label: "eBay.com help: Finding sold items (your own orders)", url: "https://www.ebay.com/help/selling/listings/finding-sold-items?id=4108", checkedAt: "2026-12-22" },
    { label: "eBay.com help: Product research", url: "https://www.ebay.com/help/selling/selling-tools/terapeak?id=4853", checkedAt: "2026-12-22" },
    { label: "eBay Australia help: Product research (Pro sellers)", url: "https://www.ebay.com.au/help/selling/selling-tools/terapeak?id=4853", checkedAt: "2026-12-22" },
    { label: "eBay.com selling fees", url: "https://www.ebay.com/help/selling/fees-credits-invoices/selling-fees?id=4822", checkedAt: "2026-12-22" },
    { label: "Vendoo: how to see sold items on eBay (90-day search window as reported by sellers)", url: "https://blog.vendoo.co/step-by-step-guide-how-to-see-sold-items-on-ebay", checkedAt: "2026-12-22" },
    { label: "FlowLister: eBay sell-through rate guide", url: "https://flowlister.com/blog/ebay-sell-through-rate/", checkedAt: "2026-12-22" },
  ],
  screenshotRequirements: [],
};
