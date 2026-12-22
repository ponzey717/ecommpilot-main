import type { ToolGuide } from "./types";

// This calculator uses sold ÷ (sold + active) × 100, entered counts from one consistent period.
export const sellThroughGuide: ToolGuide = {
  checked: "22 December 2026",
  shortAnswer: "Sell-through rate shows how much of the supply for an item buyers actually bought. This calculator uses sold ÷ (sold + active) × 100. With 30 sold and 70 active, the rate is 30%. A higher rate means demand is strong compared with the number of competing listings. Type your two counts above to see yours.",
  shotCaption: "The calculator with 30 sold and 70 active listings, giving a 30% sell-through ratio.",
  sections: [
    {
      id: "what-is",
      title: "What sell-through rate means",
      paragraphs: [
        "Sell-through rate compares how many of an item sold with how many were available. It is one of the quickest ways to judge demand before you buy stock. A product with many sales and few listings is in demand. A product with few sales and many listings is crowded.",
        "eBay added a sell-through rate metric to its Product Research tool in October 2024. eBay describes it as the percentage of similar items sold during a specific period, and says it helps you see demand for an item and the market value of your items. You can find Product Research in Seller Hub and in the eBay app, subject to eBay's access requirements.",
        "This calculator lets you work out the same kind of number yourself from counts you gather, for any search, product or niche.",
      ],
    },
    {
      id: "formulas",
      title: "The formulas, and why people disagree about them",
      paragraphs: [
        "There is more than one way to write the formula, and sellers argue about which is right. Knowing the difference stops you from comparing numbers that are not alike.",
      ],
      list: [
        "Sold ÷ listed × 100. Units sold divided by units listed in the same period. If you listed 120 units and sold 96 in a month, it is 80%. If you listed 400 and sold 96, it is 24%. This is common for your own inventory.",
        "Sold ÷ active × 100. Sold items in a period divided by the listings active now. This is a reseller convention for research. It can pass 100%, which means buyers cleared more listings than are live today.",
        "Sold ÷ (sold + active) × 100. The share of all the items counted, sold plus still for sale, that sold. It can never pass 100%. This is the formula this calculator uses.",
      ],
      after: [
        "None of these is official across the whole of eBay. eBay's own formula can differ, which is why sellers in the eBay community see differences between their own calculation and eBay's figure. Pick one formula, use it every time, and compare like with like.",
      ],
    },
    {
      id: "example",
      title: "Worked example",
      paragraphs: [
        "You search eBay for an item and filter to sold listings. You count 30 sold in your chosen period. You then count 70 active listings. The calculator gives 30 ÷ (30 + 70) = 30%.",
        "Another seller uses the sold ÷ active formula on the same counts and gets 30 ÷ 70 = 42.9%. Neither is wrong. They measure the same market with different formulas, so keep your method steady.",
      ],
      table: {
        caption: "Same market, three formulas (30 sold, 70 active)",
        headers: ["Formula", "Calculation", "Result"],
        rows: [
          ["Sold ÷ (sold + active)", "30 ÷ 100", "30.0%"],
          ["Sold ÷ active", "30 ÷ 70", "42.9%"],
          ["Active ÷ sold (supply per sale)", "70 ÷ 30", "2.3 listings per sale"],
        ],
      },
    },
    {
      id: "how-to-count",
      title: "How to gather the two counts",
      paragraphs: [
        "Accuracy depends on the counts. Take them from the same search, and make the period clear.",
      ],
      list: [
        "Search for the exact item, not a broad term. \"Wireless earbuds\" mixes thousands of different products.",
        "Apply the Sold Items filter and note the count. Seller guides say eBay's sold items view covers roughly the last 90 days, so treat the count as a 90-day figure unless you know otherwise.",
        "Clear the filter and use Buy It Now to count active listings for the same search. Match condition (new or used) in both counts.",
        "Write down the date. Counts change every day.",
        "Enter the counts in the calculator and note the observation period in the label field.",
      ],
      after: [
        "If you have Seller Hub access, Product Research gives sold counts and the sell-through figure for you. Use the calculator to compare your own counts against it, or when you want to test several searches quickly.",
      ],
    },
    {
      id: "good-rate",
      title: "What is a good sell-through rate?",
      paragraphs: [
        "There is no standard. Context decides. Treat these bands as rough guides, since eBay does not publish a standard and the formula you pick changes the scale.",
        "On the sold ÷ (sold + active) formula, rates below about 20% suggest slow demand or heavy competition. Rates from 20% to 50% are moderate. Rates above 50% suggest more buyers than listings, which is a good sign if the margin is also healthy.",
        "A single sell-through number does not say whether you can make money. Fees, cost and competition decide profit. A product with a high rate and a tiny margin is a busy way to earn nothing. Always run the profit calculator next.",
      ],
    },
    {
      id: "limits",
      title: "Four ways the number can mislead you",
      paragraphs: [
        "Treat sell-through as a clue, not an answer. Here is where it goes wrong.",
      ],
      list: [
        "A broad search mixes products. Sold counts and active counts then describe different things. Use model numbers or exact titles.",
        "Many listings are single-quantity. One listing can hold stock for many sales, so active listings undercount supply, and the rate looks better than it is.",
        "Price changes the picture. If sold items cost much less than active items, many of the active ones may never sell at their asking price.",
        "Seasonality. A product can look hot in the weeks before a holiday and cold afterwards. Check more than one period.",
      ],
    },
    {
      id: "use",
      title: "How sellers use it",
      paragraphs: [
        "For sourcing: compare several products and keep the ones with a high rate and enough margin. For pricing: if the rate is high, you may be able to hold your price. If it is low, you may need to cut price or choose a different product.",
        "For stock levels: with a sold count over 90 days, you can work out sales per day. Divide the active listings by sales per day to see how many days the market would take to clear today's supply. For 30 sold in 90 days that is 0.33 sales a day, so 70 active listings would take about 210 days to clear. That suggests plenty of competition.",
        "For dropshipping, sell-through helps you avoid listing items that rarely sell. Your listings still cost time, so spend it on products where demand is real.",
      ],
    },
    {
      id: "next",
      title: "What to do after you have the rate",
      paragraphs: [
        "If the rate looks good, check the margin with the profit calculator and the break-even calculator. If the margin is healthy, check the title against the words buyers use, then list.",
        "If the rate looks poor, do not just lower the price. First ask whether the search is too broad, whether the item is out of season or whether the listings are poor. Sometimes a product has demand but the competing listings are weak, and a better listing can win.",
      ],
    },
  ],
  faq: [
    { question: "What is sell-through rate on eBay?", answer: "It compares how many items sold with how many were available, to show how strong demand is. eBay describes its version as the percentage of similar items sold during a specific period." },
    { question: "How do I calculate sell-through rate?", answer: "Divide items sold by items sold plus active listings, then multiply by 100. Other formulas use sold divided by listed or by active. Use one formula consistently." },
    { question: "Can sell-through rate be over 100%?", answer: "On sold ÷ active it can, because buyers can clear more listings than are live today. On sold ÷ (sold + active) it cannot." },
    { question: "What is a good sell-through rate?", answer: "There is no official standard. Many sellers treat a rate under 20% as slow and one over 50% as strong on this formula, but margin and competition matter as much." },
    { question: "Where do I find sold counts on eBay?", answer: "Search for the item and apply the Sold Items filter. Seller Hub's Product Research tool also shows sold figures and sell-through, subject to eBay's access rules." },
    { question: "Why does my number differ from eBay's?", answer: "eBay and sellers use different formulas and time periods. Compare numbers only when they use the same method." },
    { question: "Does a high rate guarantee profit?", answer: "No. Fees, cost and price decide profit. Check the profit and break-even calculators." },
    { question: "Does the tool pull data from eBay?", answer: "No. You enter the counts yourself. The tool only does the maths in your browser." },
  ],
  related: ["profit-margin-calculator", "ebay-break-even-calculator", "title-length-checker", "ebay-promoted-listings-calculator"],
  sources: [
    { label: "eBay UK Seller Centre: new sell-through rate metric in Product Research (Oct 2024)", url: "https://www.ebay.co.uk/sellercentre/news/2024-october/product-research-tool" },
    { label: "eBay Australia Seller Centre: Product Research and sell-through rate", url: "https://www.ebay.com.au/sellercentre/aussie-seller-news/october-2024/product-research" },
    { label: "eBay Community: sell-through rate calculation question", url: "https://community.ebay.com/t5/Selling/Sell-Through-Rate-Calculation-Question/m-p/33605999" },
    { label: "FlowLister: eBay sell-through rate guide", url: "https://flowlister.com/blog/ebay-sell-through-rate/" },
    { label: "Slayva: how to calculate eBay sell-through rate", url: "https://slayva.com/how-to-calculate-ebay-sell-through-rate/" },
  ],
};
