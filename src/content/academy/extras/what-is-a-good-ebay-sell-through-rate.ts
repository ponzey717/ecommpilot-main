import type { GrowthGuide } from "@/content/growth-guides";

type Section = GrowthGuide["sections"][number];

// Extra long-form sections. Examples are plain arithmetic on eBay.com 13.6% + $0.40 per order ($0.30 up to $10).
export const strExtra: Section[] = [
  {
    heading: "Where eBay shows its own sell-through rate",
    paragraphs: [
      "eBay shows a sell-through rate inside Product Research, a tool in Seller Hub. eBay's UK Seller Centre describes it as the percentage of similar items sold during a specific period of time. eBay's help page for Product Research lists the figure as Sell through rate, for searches of items sold 90 days ago or less.",
      "That page also says you can set a date range anywhere from one day to three years, and that Product Research reaches back three years of eBay sales data. The same view can show sales trends, average sales price, sold price range, average shipping costs, the number of sellers who have sold the item and the selling format. Filters include MPN, UPC, ePID, EAN, ISBN, sale price range, listing format, condition, seller and buyer location and the eBay marketplace.",
      "Two cautions from the page matter for this topic. Results are highly specific, so a listing or sale generally has to match your keywords and filters to appear. And the tool needs Seller Hub access. The pages we read do not give eBay's exact formula. So when your hand calculation and eBay's number differ, that is normal. Treat eBay's figure as one reading and record which source and period you used.",
    ],
  },
  {
    heading: "How to calculate it by hand in five steps",
    paragraphs: [
      "You do not need a paid tool. You need two counts from the same search and the same buyer market. Here are the steps, followed by a worked example.",
    ],
    bullets: [
      "Search for the exact item, with its model or pack size, on the eBay site you plan to sell on.",
      "Apply the sold items filter and write down the count and the period it covers.",
      "Clear the filter and count active listings for the same search and condition.",
      "Pick one formula and write its name beside the result.",
      "Record the date, because both counts change daily.",
    ],
  },
  {
    heading: "A worked example, and what a mismatched period does",
    paragraphs: [
      "Say a search shows 90 sold items over 90 days and 120 active listings. The three formulas from earlier give three answers. Sold divided by sold plus active is 90 ÷ 210, or 42.9%. Sold divided by active is 90 ÷ 120, or 75.0%. And 120 listings for 90 sales is about 1.3 listings per sale.",
      "Now compare the same market with the wrong period. If you used only the last 30 days of sold items, and found 30 sold, the first formula gives 30 ÷ 150, or 20.0%. The market has not changed. Only the window has. One reading says moderate. The other says slow.",
      "The lesson is to match periods whenever you compare two items. If one count covers 30 days and another 90 days, the comparison tells you nothing. Pick one window, such as 30 or 90 days, and use it for every product you compare. Note also that active listings are a snapshot of today, while sold items are a record of the past. They are always a little out of step.",
    ],
    table: {
      caption: "Same market, different sold window (120 active listings)",
      headers: ["Sold count", "Window", "Sold ÷ (sold + active)", "Sold ÷ active"],
      rows: [
        ["90", "90 days", "42.9%", "75.0%"],
        ["30", "30 days", "20.0%", "25.0%"],
      ],
    },
  },
  {
    heading: "Small numbers lie",
    paragraphs: [
      "Sell-through is a ratio, and a ratio hides how many items sit behind it. Three sold and seven active is 30.0%. Three hundred sold and 700 active is also 30.0%. The first rests on a handful of events. A single sale more or less moves it a long way. The second is far steadier.",
      "A good habit is to write the counts next to the percentage. Say 30% (3 sold, 7 active), not just 30%. When the sold count is very small, look at the individual sold listings. Check whether they were the same item, in the same condition, at similar prices. If you cannot, treat the market as unproven.",
      "Our own screening rule for Winning Products is a good example of why counts matter. The working baseline is around 30 or more eBay sales in the last 30 days. That rule is configurable. It is not an eBay rule. It exists because a ratio on three sales is too weak to support a decision.",
    ],
  },
  {
    heading: "Days of supply: how long would the shelf take to clear?",
    paragraphs: [
      "Days of supply turns the two counts into time. Divide the sold count by the number of days to get sales per day. Then divide active listings by sales per day. The result is the number of days the current listings would take to sell at the recent pace, if sales were shared evenly.",
      "The table uses a 30-day window. At 30 sold in 30 days that is one sale per day. With 30 active listings, supply clears in 30 days. With 150 active listings it takes 150 days. If sales are 10 in 30 days, that is a third of a sale per day, and 70 listings would take 210 days.",
      "Use this as a rough guide to crowding. It does not predict your own sales. A strong listing can sell faster than average, and a weak one slower. But a long result is a warning to look for a gap in the market, such as a better bundle, a better photo or a clearer title.",
    ],
    table: {
      caption: "Days of supply (active listings divided by sales per day)",
      headers: ["Sold in 30 days", "Active listings", "Sales per day", "Days of supply"],
      rows: [
        ["30", "30", "1.0", "30"],
        ["30", "70", "1.0", "70"],
        ["30", "150", "1.0", "150"],
        ["60", "70", "2.0", "35"],
        ["10", "70", "0.33", "210"],
      ],
    },
  },
  {
    heading: "Five traps that distort the number, with fixes",
    paragraphs: [
      "The main guide lists four ways the rate can mislead. These are the five we would check first, each with a fix you can apply in a minute.",
    ],
    subsections: [
      { heading: "Mixed items in one search", paragraphs: ["A broad search such as phone case pulls in hundreds of different products. The ratio then describes nothing. Search the exact model, pack size and condition. If the search still returns different items, remove them from the count by hand or label the result as a rough guide."] },
      { heading: "Multi-quantity listings", paragraphs: ["One listing can hold many units. A listing that sold 40 units may appear once in a count of active listings, so a sold ÷ active ratio can look odd. If you can see quantity sold, say so beside the count. Do not mix listing counts with unit counts."] },
      { heading: "Variations", paragraphs: ["A listing with several colours or sizes counts once, even though each option is a different product. If you plan to sell one variation, a market-level rate may overstate or understate demand for it. Treat the rate as a clue about the parent product, and look at the individual sold listings for the option you care about."] },
      { heading: "Stale or overpriced listings", paragraphs: ["Active listings include old ones priced far above where items actually sold. They inflate the supply count and drag the rate down, even though they are not real competition. Sort active listings by price and look at the ones near the sold price range. Those are your true rivals."] },
      { heading: "Season and events", paragraphs: ["A garden item can look strong in spring and dead in winter. A one-month window can catch a holiday spike. If the item is seasonal, check a longer period or the same period last year in Product Research, which reaches back three years, before you trust a single reading."] },
    ],
  },
  {
    heading: "A high rate is not the same as a good product",
    paragraphs: [
      "A product can have a strong rate and still be a poor choice. Add profit to the picture. One simple comparison is profit per listing. Multiply the sold count by your profit per sale, then divide by the number of active listings. It is a rough share model that assumes sales are split evenly. It is not a forecast.",
      "Here are three products. The sold counts, active counts and profits are assumed numbers, chosen to show the method. Product A has 45 sold and 100 active, with $3.00 profit per sale. Product B has 30 sold and 100 active, with $9.00 profit. Product C has 12 sold and 20 active, with $12.00 profit.",
      "On rate alone, C leads at 37.5%, then A at 31.0%, then B at 23.1%. On profit per listing, C still leads at $7.20, but B at $2.70 beats A at $1.35. A has the busier market, but each sale pays so little that a share of it is thin. Sell-through narrows the list. Margin picks the winner.",
    ],
    table: {
      caption: "Rate against profit per listing (assumed numbers for illustration)",
      headers: ["Product", "Sold in 30 days", "Active", "Rate (sold ÷ (sold + active))", "Profit per sale", "Profit per active listing"],
      rows: [
        ["A", "45", "100", "31.0%", "$3.00", "$1.35"],
        ["B", "30", "100", "23.1%", "$9.00", "$2.70"],
        ["C", "12", "20", "37.5%", "$12.00", "$7.20"],
      ],
    },
  },
  {
    heading: "A decision grid for rate and margin",
    paragraphs: [
      "Put the rate and the margin together. This grid is a rule of thumb, not an eBay rule. Use your own thresholds, and remember our rate bands are only a guide.",
    ],
    bullets: [
      "High rate, healthy margin: a strong candidate. Check supplier stock and the sold price range, then list.",
      "High rate, thin margin: busy but poor. Look for a cheaper supplier or a bundle before you commit.",
      "Low rate, healthy margin: test it with one listing. A crowded market can still reward a better listing.",
      "Low rate, thin margin: skip it.",
      "Too few sales to judge: label it unproven and look at the individual sold listings.",
    ],
  },
  {
    heading: "Sell-through for dropshippers",
    paragraphs: [
      "A reseller who buys stock ties up money in items that do not sell. A dropshipper does not. So the cost of a slow product is different. It is your time, your listing slots and any listing fees once your free allowance is used. Check your own fee page for the details.",
      "That makes sell-through useful in a different way. It tells you where to spend limited attention. It helps you pass on products where the market is already crowded, and it shows you the few where demand is real. It will not tell you whether the supplier is reliable or whether the item suits dropshipping. Those need their own checks.",
    ],
  },
  {
    heading: "Measure your own store by cohort",
    paragraphs: [
      "To measure your own store, group listings by the month they went live. Take the 50 listings you created in a month. After 30 days, count how many sold at least once. If 20 sold, your 30-day sell-through for that cohort is 40.0%. Repeat each month.",
      "This beats a simple sold-over-listed figure because older listings do not distort it. A store with 400 listings, many of them years old, can look slow while its new listings do well. The cohort view shows whether your newer work performs.",
      "If one cohort lags, look for what changed. Different category? New supplier? A change in photos or titles? Make one change at a time. Compare the cohort that follows. Over a few months you will know which habits raise your rate.",
    ],
  },
  {
    heading: "Recording sheet and checklist",
    paragraphs: [
      "Keep a short record for every product you research. It makes your numbers comparable and your decisions repeatable.",
    ],
    bullets: [
      "Date of the check.",
      "Marketplace and exact search words.",
      "Sold count and the period it covers.",
      "Active listing count.",
      "Formula used, and the result with the counts beside it.",
      "Days of supply.",
      "Typical sold price and your profit per sale.",
      "Notes: season, new competitors, multi-quantity listings, variations.",
    ],
  },
  {
    "heading": "Track sell-through over time",
    "paragraphs": [
      "One reading is a snapshot. A series of readings is a trend. If you check the same product every two weeks, you can see whether demand is rising, falling or steady before you commit more money.",
      "Keep a simple sheet with the date, search words, sold count, active count and typical price. Add a column for the rate. After a few entries you will see patterns that a single check cannot show."
    ],
    "bullets": [
      "Date and search words.",
      "Sold count and period.",
      "Active listings count.",
      "Sell-through by your chosen formula.",
      "Typical sold price.",
      "Notes: seasonal event, new competitor, price change."
    ]
  },
  {
    "heading": "Improving your own sell-through",
    "paragraphs": [
      "You can also apply the idea to your own store. Divide the items you sold in a month by the items you had listed. If the rate is low, look at the slow listings first.",
      "The usual causes are price, title, photos and timing. Compare each slow listing with sold results for the same item. If your price is well above sold prices, lower it. If your title lacks the words buyers use, rewrite it. If your photos are dark, retake them. Small changes often move a slow listing."
    ]
  },
  {
    "heading": "Do not chase the highest number",
    "paragraphs": [
      "A very high rate can mean strong demand, but it can also mean a tiny supply of items that are hard to source. A very low rate can mean weak demand, but it can also mean a good product in a crowded field where a better listing could win.",
      "Use the rate to narrow your list, then use margin, sourcing and competition to decide. The best product is rarely the one with the top number on a single measure."
    ]
  }
];
