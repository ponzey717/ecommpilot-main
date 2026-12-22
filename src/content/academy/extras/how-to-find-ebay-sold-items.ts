import type { GrowthGuide } from "@/content/growth-guides";

type Section = GrowthGuide["sections"][number];

// Extra long-form sections. Examples are plain arithmetic on eBay.com 13.6% + $0.40 per order ($0.30 up to $10).
export const soldExtra: Section[] = [
  {
    heading: "Five ways to see eBay sold items, and what each one is good for",
    paragraphs: [
      "There is no single place for all sold data. Each method answers a different question, and each has its own time limit. Pick the one that matches your goal.",
      "Method one is the Sold Items filter in normal search. It is free, open to any eBay user and shows the price buyers paid. Sellers commonly report that it covers about the last 90 days. Use it for quick price checks.",
      "Method two is the eBay app. The filter menu has the same idea, but the labels and layout change between app versions, so look for the sold option in the filter list instead of following a memorised path.",
      "Method three is your own sales in Seller Hub or My eBay. eBay says you can view sold items from the past 2 years in either place. Use it to review your own prices, fees and profit.",
      "Method four is Product Research in Seller Hub. eBay says it covers the last 3 years of sales data, and you can choose any period from one day to 3 years. Use it for trends, seasonality and sell-through.",
      "Method five is your own record. A simple sheet with the date, search words, sold count, active count and typical price lets you build a history that no tool gives you. After a few months it is the most useful method of all, because it holds your exact questions and your exact answers.",
    ],
    table: {
      caption: "Where to see sold data and how far back it goes",
      headers: ["Method", "Whose sales", "Time range", "Cost", "Best for"],
      rows: [
        ["Sold Items filter in search", "Any seller", "About 90 days, as reported by sellers", "Free", "Quick price check"],
        ["Seller Hub or My eBay orders", "Your own", "2 years (eBay help)", "Free", "Reviewing your own sales"],
        ["Product Research", "All sellers", "Up to 3 years (eBay help)", "Called free by eBay UK; Pro sellers only on eBay Australia", "Trends and sell-through"],
        ["Your own research log", "Your searches", "As long as you keep it", "Free", "Spotting changes month to month"],
      ],
    },
  },
  {
    heading: "How to see your own sold items in Seller Hub",
    paragraphs: [
      "Everything above is about other sellers' sales. If you want your own, eBay's help page says to go to the Orders tab in Seller Hub and choose Orders from the dropdown. In My eBay, open Orders under Selling. You can search by buyer, order status or time frame.",
      "eBay says you can view sold items from the past 2 years in either place. That is useful for tax time, for checking which products earned the most, and for finding the real price you got after a Best Offer.",
      "Each completed sale gets a 12-digit order number. It refers to the whole order and does not replace the item number. If one buyer bought three of your items together, you will see one order number and three items inside it. Keep this in mind when you count your sales, because orders and items are not the same thing.",
      "You can also filter by status, such as awaiting payment, awaiting postage, paid and posted, or awaiting feedback. A sale in one of the early statuses is not yet money in your pocket, so do not count it as profit.",
      "eBay also uses its own words. Items you are selling are active listings. Items you have sold are called completed or ended listings. If a help page uses one of those terms, it is talking about the same things you know as active and sold.",
    ],
  },
  {
    heading: "Product Research: what it shows, who can use it and its limits",
    paragraphs: [
      "Product Research is eBay's own sales-data tool. On eBay.com it lives in the Seller Hub Research tab and in the mobile apps. eBay's UK Seller Centre says desktop access is open to all sellers who have opted in to Seller Hub and have made at least one sale. On mobile, it says you need one active listing or a listing that sold in the last 90 days.",
      "On eBay Australia, the help page says the tool is for Pro sellers. Check which plan you have before you plan around it. Team access can also be used to give it to other users on your account.",
      "What does it show? eBay lists sales trends, average sold price, sold price range, average shipping cost, the share of listings with free shipping, the sell-through rate, the number of sellers who sold the item and the selling format. The UK page also says actual sold prices include accepted Best Offer prices, which the plain search page does not always make clear.",
      "You can filter by date range, product codes such as MPN, UPC, EAN or ISBN, price range, listing format, item condition, buyer and seller location, marketplace and category. Category filters such as brand or colour are also offered.",
      "There are limits, and eBay lists them. Sell-through rate is only available for items sold 90 days ago or less. Results are narrow, because a listing must closely match your keywords and filters. Some listings cannot be opened if they were removed. That means a Product Research count can be smaller than what you see in plain search, and neither one is wrong.",
      "The best habit is to use both. Run the quick search first. If the product looks promising, open Product Research, choose a period of 90 days, then a period of 12 months, and compare. A product that is strong in both is much safer than one that is strong in only one.",
    ],
  },
  {
    heading: "How to see eBay sold items older than 90 days",
    paragraphs: [
      "The public Sold Items filter is a short window, so you cannot judge a seasonal product from it. If you need a longer view, you have three honest options.",
      "First, use Product Research. eBay says it covers up to 3 years, so you can compare the same month across years. A garden product that sold well in May may fall in November, and you want to know that before you buy stock.",
      "Second, use your own orders if you already sold the product. Seller Hub keeps 2 years of them, and they show your real prices, not an average.",
      "Third, keep a log from today. Write the date, search words, sold count and middle price every time you check. In six months you will have your own history. Paid third-party tools also offer longer views, but we have not tested them, so compare their claims with eBay's own numbers before you pay.",
    ],
  },
  {
    heading: "Why you may not see sold items, and how to fix it",
    paragraphs: [
      "If the sold filter shows nothing, the cause is usually small. Work through this list in order.",
    ],
    bullets: [
      "Your search words are too narrow. Remove a colour or a size and try again.",
      "The sold filter is not ticked, or it was cleared when you changed another filter.",
      "You are on a different eBay site. Sold results on eBay.co.uk are not the same as on eBay.com.",
      "The item sells rarely. Zero sold in the window can be a real answer, not an error.",
      "The sale is older than the window you are looking at. For your own sales, try a wider time frame in Seller Hub.",
      "You do not have Product Research. On desktop you need to have opted in to Seller Hub and made a sale. On eBay Australia it is for Pro sellers.",
      "The listing was removed. eBay says some listings cannot be opened in Product Research if the seller or eBay removed them.",
    ],
  },
  {
    heading: "Sold, completed and ended: what the words mean",
    paragraphs: [
      "You will see three words used for similar things. A sold listing ended with a buyer. eBay uses completed and ended for listings that are no longer active. Some sellers use completed to mean both sold and unsold. Always check what a filter or a tool means.",
      "The difference is big. A product with 100 ended listings and 10 that sold is not a product that sells 100 times. If you ever see a number labelled completed, ask whether it includes the unsold ones. When in doubt, count only the ones with a sale price.",
      "The same care applies to our own numbers. In this guide, sold means that a buyer paid. Active means still listed. Sell-through uses both. If your count is different, write down your own definition, so next month you use the same one.",
    ],
  },
  {
    heading: "What a sold count really means",
    paragraphs: [
      "A sold number is not always the number of buyers. A listing with a quantity of 10 can show many sales, so one listing can hide a lot of demand. In the other direction, one buyer can buy several units in one order. The 12-digit order number groups those items, so one order can be many items.",
      "Best Offer adds another trap. The listed price may not be the price paid. Product Research includes accepted Best Offer prices in its actual sold price, according to eBay's UK page. In plain search, the price you see on a Best Offer sale may be the listed price. Treat those prices with care, and use the middle of the range.",
      "Variations matter too. A listing with several colours can show one sold count that mixes them all. If one colour is the real seller, the others are dead weight. Open the listing and look at what moved.",
      "Finally, a sold item can still be a loss for the seller. A price that sold well may have been below cost, a clearance or a mistake. Sold evidence shows demand at a price. It does not show that the seller earned a profit.",
    ],
  },
  {
    heading: "How to turn sold prices into your own price",
    paragraphs: [
      "Once you have a list of sold prices, you need one number to price with. Do not use the highest. Do not blindly use the average.",
      "Here is a worked example with ten sold prices for one used model: $14, $15, $15, $16, $16, $16, $17, $18, $19 and $29. The average is $17.50. The middle price, called the median, is $16. The $29 sale pulls the average up. If you remove it, the average of the other nine is $16.22. The median is a better guide because it ignores one odd result.",
      "Now check whether $16 makes sense. Say the item costs you $9 to land. At $16 with free shipping, eBay.com fees are 13.6% of $16, which is $2.18, plus $0.40, a total of $2.58. Profit is $16 − $2.58 − $9 = $4.42.",
      "If you charged $20 with $4 shipping and paid $4 to ship, the order total is $20. Fees are $2.72 plus $0.40, a total of $3.12. Profit is $20 − $3.12 − $9 − $4 = $3.88. Charging shipping can look like more revenue, but the fee is taken on it too, so profit can be lower. Our break-even calculator shows the same result.",
      "Last, decide your position. Pricing at the median gives you average speed. Pricing a little below the median can sell faster, but your margin is thinner. Pricing above the median needs a reason, such as better photos, faster delivery or a bundle. Do not price high and hope.",
    ],
    table: {
      caption: "Pricing from the ten sold prices above (eBay.com, 13.6% plus $0.40, landed cost $9, free shipping)",
      headers: ["Price", "Fees", "Profit", "Margin", "Comment"],
      rows: [
        ["$15.00", "$2.44", "$3.56", "23.7%", "Below the middle; sells faster, thinner profit"],
        ["$16.00", "$2.58", "$4.42", "27.6%", "The median; a fair default"],
        ["$18.50", "$2.92", "$6.58", "35.6%", "Above the middle; needs a reason to win the sale"],
      ],
    },
  },
  {
    heading: "Spotting odd sold prices",
    paragraphs: [
      "Before you trust a list, look for the sales that do not belong. A very low price may be damaged goods, an auction that nobody bid on, or a seller clearing stock. A very high price may be a bundle, a rare colour or a new-in-box item among used ones.",
      "Open two or three of the odd ones. The title and photos usually explain them. If you cannot explain a price, leave it out and say so in your notes. Do not delete it silently, because next month you will not remember why.",
      "Also check the date. A price from three months ago may belong to a different market, especially after a holiday or a new model launch. Recent sales count more than old ones.",
    ],
  },
  {
    heading: "eBay sold items on eBay UK and eBay Australia",
    paragraphs: [
      "The method is the same on every site: search, tick the sold filter, read the prices. What changes is the currency, the fees and who can use the research tool.",
      "Do not mix sites. A price sold on eBay.co.uk is in pounds and carries UK fees. A price sold on eBay.com.au is in Australian dollars and has GST rules. If you sell on more than one site, run the research on each one and use each site's own fee page.",
      "Product Research on the UK site is described as open to sellers who opted in to Seller Hub and made a sale. The Australian help page describes it as a tool for Pro sellers. The US help page says sellers with Seller Hub access can use it. Because plans change, always read the help page for your own site.",
    ],
  },
  {
    heading: "Using sold items when you dropship",
    paragraphs: [
      "Dropshippers have one more job: they must link a sold eBay price to a supplier cost. Find the sold price first. Then find the same product at your supplier, with delivery and tax. Subtract fees. If the profit is thin, stop.",
      "Match the product exactly. A sold listing for a branded item does not prove demand for a similar unbranded one. Pack sizes, colours and what is included all change the price. Also check how long delivery takes. A buyer who paid for fast delivery may leave poor feedback if your parcel takes weeks.",
      "Never fill a gap with a guess. If you do not know how many sold, write unknown. A decision built on a guess is worse than no decision.",
    ],
  },
  {
    heading: "Quality checks before you trust your numbers",
    paragraphs: [
      "Run through these checks before you buy stock. Each takes a minute.",
    ],
    bullets: [
      "Did you search the exact model, not a family of products?",
      "Are new and used counted separately?",
      "Is the sold sample large enough to show a pattern, or is it a handful of sales?",
      "Did you compare two periods, for example 90 days and 12 months, to catch seasons?",
      "Did you remove or explain odd prices?",
      "Did you add shipping you charge to the sold price, and subtract what you pay?",
      "Did you use the current fee page for your site?",
      "Is the profit still good if one in twenty orders is refunded?",
    ],
  },
  {
    "heading": "Three products compared with sold evidence",
    "paragraphs": [
      "Numbers make the method concrete. Here are three imaginary products researched the same way: exact search, sold filter, active count, then a margin check on eBay.com. The sell-through column uses sold ÷ (sold + active).",
      "Product A has 60 sold and 40 active, so 60% sell-through. It sells near $22 and costs $12 landed. Fees are $3.39, profit is $6.61 and the margin is 30%. Demand and margin are both reasonable.",
      "Product B has 12 sold and 188 active, so 6%. It sells near $45 and costs $20 landed. Fees are $6.52, profit is $18.48 and the margin is 41%. The margin is attractive, but with so little demand and so many listings, it may sit for months.",
      "Product C has 90 sold and 30 active, so 75%. It sells near $9 and costs $6 landed. Fees are $1.52 (the per-order fee is $0.30 at this price), profit is $1.48 and the margin is 16%. Demand is strong, but each sale earns very little.",
      "The lesson: no single number decides. A is balanced. B has margin without demand. C has demand without margin. You choose based on how much stock you can hold and how much time each order costs."
    ],
    "table": {
      "caption": "Three products, same method",
      "headers": [
        "Product",
        "Sold / active",
        "Sell-through",
        "Price",
        "Landed cost",
        "Profit",
        "Margin"
      ],
      "rows": [
        [
          "A",
          "60 / 40",
          "60%",
          "$22.00",
          "$12.00",
          "$6.61",
          "30.0%"
        ],
        [
          "B",
          "12 / 188",
          "6%",
          "$45.00",
          "$20.00",
          "$18.48",
          "41.1%"
        ],
        [
          "C",
          "90 / 30",
          "75%",
          "$9.00",
          "$6.00",
          "$1.48",
          "16.4%"
        ]
      ]
    }
  },
  {
    "heading": "A repeatable research routine",
    "paragraphs": [
      "Doing this once is easy. Doing it well every time needs a routine. Keep it short enough that you will actually follow it."
    ],
    "bullets": [
      "Write the exact product name or model.",
      "Search and tick Sold Items. Note count and date.",
      "Note the middle of the price range, not the highest sale.",
      "Clear the filter and count active listings with the same condition.",
      "Calculate sell-through with your chosen formula.",
      "Run fees and break-even with the sold price.",
      "Record the result and a decision: buy, test small, or skip."
    ]
  },
  {
    "heading": "What to look for in competing listings",
    "paragraphs": [
      "Sold research tells you about demand. Reading the listings that sold tells you about the competition. Open several sold listings and compare titles, photos, delivery promises and seller feedback.",
      "If the winners all have clear photos and fast delivery and you cannot match that, the product may be harder than the numbers suggest. If most sold listings are weak, with dark photos and thin titles, there is room for a better listing to win."
    ]
  },
  {
    "heading": "Keep your research honest",
    "paragraphs": [
      "It is tempting to stop when the numbers look good. Try the opposite. Look for a reason the product might not work: a seasonal peak, one seller dominating, a large share of used items, or a recent price crash.",
      "If you cannot find a reason after a careful look, the product has passed a real test. If you find one, you saved yourself money. Either way, the research did its job."
    ]
  }
];
