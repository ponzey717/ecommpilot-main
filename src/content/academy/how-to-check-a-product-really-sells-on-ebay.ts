import type { GrowthGuide } from "@/content/growth-guides";

// Facts: eBay.com help pages (finding sold items, Product Research), eBay UK Seller Centre announcement, checked 22 December 2026. Example numbers are invented practice figures and are labelled as such.
export const guide: GrowthGuide = {
  slug: "how-to-check-a-product-really-sells-on-ebay",
  title: "eBay Sold Listings: How to Check a Product Sells",
  description: "Use eBay sold listings to prove demand: a 7-point test, how to read sold prices and counts, common traps and a decision table. Worked examples included.",
  primaryKeyword: "ebay sold listings",
  region: "US, UK and Australia",
  status: "published",
  datePublished: "2026-12-23T00:00:00Z",
  dateModified: "2026-12-22",
  topic: "Research",
  readingMinutes: 15,
  lead: "A product is not proven because many people list it. It is proven when buyers pay for it, again and again, at a price that leaves you a profit. eBay sold listings show those payments. This guide gives you a seven-point test to turn a page of sold results into a clear yes, no or not-yet.",
  introSummary: "To check that a product really sells, search eBay sold listings for the exact item, keep only results that match in model, condition and pack, note the dates and prices paid, then count them in a set period. If enough recent, matching sales exist at a price that leaves profit, demand is supported.",
  processFlowTitle: "How to prove a product sells",
  processFlow: ["Search the exact item", "Open sold results", "Remove poor matches", "Count by date", "Check price and shipping", "Record and decide"],
  sections: [
    {
      heading: "1. Why sold listings are the proof, not active ones",
      paragraphs: [
        "When you search eBay, most results are active listings. An active listing means a seller wants to sell. It does not mean anyone wants to buy. A product can have a thousand active listings and no sales.",
        "A sold listing means a buyer paid. That is the evidence you need. It shows that someone wanted the item at that price, on that day, with that shipping offer.",
        "There is a second reason to trust sold data. Prices on active listings are hopes. Prices on sold listings are results. If most sellers ask $40 and the items sell for $28, then $28 is closer to the real price.",
        "Sold data has limits, and we will cover them. But it is still the best free evidence of demand. This guide shows how to use it with care.",
      ],
    },
    {
      heading: "2. Three places to find sold data",
      paragraphs: [
        "There are three main places to see sold information. Each answers a different question.",
      ],
      table: {
        caption: "Where to look, and what each source gives you",
        headers: ["Source", "What it shows", "Period eBay states", "Best use"],
        rows: [
          ["Public search, sold or completed results", "Other sellers' recent sold items and prices", "eBay's help page says completed listings search covers the previous 90 days", "Quick check of an exact item"],
          ["Product Research in Seller Hub", "Sold prices, price range, sales trend, number of sellers, sell-through, accepted Best Offer prices", "Up to three years, with a filter from one day up", "Deeper checks and seasons"],
          ["Your own sold items in Seller Hub or My eBay", "Your own orders", "eBay's help page says the last 2 years", "Your own history, not the market"],
        ],
      },
      subsections: [
        {
          heading: "Public sold results",
          paragraphs: [
            "On a search results page, look in the filter list for an option called Sold items, or Completed items, or look under a Show only heading. The name and position can differ by country and change over time. If you cannot find it, use Product Research.",
            "These results come from other sellers' listings that ended recently. eBay's help page says listings sold in the past 90 days or still active can be opened, and others may have been removed.",
          ],
        },
        {
          heading: "Product Research in Seller Hub",
          paragraphs: [
            "Product Research is eBay's own tool, formerly known as Terapeak. eBay's pages say it is free for sellers and covers up to three years. It also shows accepted prices for Best Offer sales, which a normal listing page does not. See our guide to using Terapeak free for each step.",
          ],
        },
        {
          heading: "Your own sold items",
          paragraphs: [
            "eBay's help page says sellers can find their sold items in Seller Hub or My eBay for the last 2 years. That helps you review your own sales. It tells you nothing about the wider market.",
          ],
        },
      ],
    },
    {
      heading: "3. Run a clean search",
      paragraphs: [
        "A dirty search gives dirty proof. Take a minute to set it up well.",
        "Write the exact product first. Include the model, size, colour and pack count. Use the words a buyer would use. Search in the eBay site where you will sell.",
        "Turn on the sold or completed filter. Choose the condition that matches your plan, usually new. If a category filter is available, pick the category that matches the item.",
        "Sort the results so the most recent sales are easy to see, if the page allows it. Old sales tell you less.",
        "Try more than one wording. If a buyer might say cutting board or chopping board, search both and keep the results apart. Do not add them together until you check for overlap, because the same listing can appear in both.",
        "Write down the search words, the site, the filters and the date you ran it. If you cannot repeat a search, you cannot check it later.",
      ],
    },
    {
      heading: "4. The seven-point test",
      paragraphs: [
        "Open the first 20 sold results and test each one against these seven questions. Keep the results that pass. Throw away the ones that do not.",
      ],
      table: {
        caption: "Seven checks for every sold result",
        headers: ["Check", "Ask yourself", "Keep or discard"],
        rows: [
          ["1. Same item", "Same type, model and size as the product you plan to sell?", "Discard near matches and accessories"],
          ["2. Same pack", "Same quantity, such as one item or a set of three?", "Discard a different pack"],
          ["3. Same condition", "New against new? Used against used?", "Discard the wrong condition"],
          ["4. Recent", "Did it sell in your chosen period?", "Discard old sales"],
          ["5. Real price", "What did the buyer actually pay, with shipping?", "Record total price"],
          ["6. Same market", "Same eBay site and buyer country?", "Discard other markets"],
          ["7. Different sellers", "Are the sales spread across several sellers?", "Flag results from one seller"],
        ],
      },
      subsections: [
        {
          heading: "Why check seven things?",
          paragraphs: [
            "Each check removes a common error. Check 1 stops you counting a different product. Check 2 stops a three-pack sale counting as a single. Check 3 stops used sales from making a new item look cheap. Check 4 keeps demand current. Check 5 gives you a true price. Check 6 keeps your data in your market. Check 7 warns you if all the sales come from one seller who may have a special reason.",
          ],
        },
      ],
    },
    {
      heading: "5. Count the sales in a set period",
      paragraphs: [
        "Now count. Pick a period before you count, such as the last 30 days. Count only the results that passed all seven checks and fall inside it.",
        "Write the count with its meaning. For example: 10 matching sold results in 30 days in the US market, new condition, sets of three. Do not write 10 sales a month without that detail.",
        "Know what the count means. A sold result is one listing that sold. If a listing has several items in stock, it may have sold more than one. A page that says a number sold may be a lifetime figure, not a 30-day one. If you cannot tell which, write unverified beside the number.",
        "Do not turn a count into a forecast. Ten sales in the last 30 days is a fact about the past. It does not promise ten next month. It does give you a base to plan from.",
        "If you need a larger sample, use a longer period and then compare it to a recent one. A product with a long, steady record and a healthy last 30 days is safer than a product with one big week.",
      ],
    },
    {
      heading: "6. A worked example: reading ten sold prices",
      paragraphs: [
        "These ten prices are invented for practice. They stand for ten matching sold results after the seven-point test, each shown as the total the buyer paid.",
        "The ten prices are $24.99, $26.99, $27.99, $28.50, $29.99, $29.99, $29.99, $30.50, $31.00 and $34.99. The lowest is $24.99. The highest is $34.99. The average is $29.49. The middle value, the median, is $29.99.",
        "Now suppose one more result appears at $79.99. Adding it lifts the average to $34.08, but the median stays at $29.99. That one price would mislead anyone who used the average. So open an outlier and find out why. It might be a bundle, a rare edition, or a mistake. Do not delete it without a reason, and do not let it pull your price up.",
        "The middle of the range is a sensible price to test. Say you choose $29.99 and your landed cost is $13.00. On eBay.com, the fee is 13.6% of $29.99 = $4.08, plus $0.40 = $4.48. Profit is $29.99 - $13.00 - $4.48 = $12.51. That is a 41.7% margin.",
        "Always run a profit check after the price check. A sold price tells you what buyers pay. It does not tell you whether you can make money at that price. Use our profit calculator for the sums.",
      ],
      table: {
        caption: "Practice example: ten matching sold results (invented prices)",
        headers: ["Measure", "Value"],
        rows: [
          ["Lowest sold price", "$24.99"],
          ["Highest sold price", "$34.99"],
          ["Average", "$29.49"],
          ["Median (middle value)", "$29.99"],
          ["With an outlier of $79.99: average", "$34.08"],
          ["With an outlier of $79.99: median", "$29.99"],
        ],
      },
    },
    {
      heading: "7. Price is more than the number on the page",
      paragraphs: [
        "A buyer pays the item price plus shipping. Always look at both. A listing that sold for $24.99 with free shipping brought the buyer a total of $24.99. A listing at $19.99 with $5.00 shipping brought the buyer $24.99 too. They are the same deal.",
        "This matters for your price. eBay's fees page says the total sale amount includes the item price, handling, buyer-paid shipping and sales tax. So compare totals, then set your own item price and shipping to land near the same total.",
        "Check how many sold with free shipping. Product Research shows the average shipping cost and how many sold with free shipping. If most buyers got free shipping, a high shipping charge makes your listing look dearer.",
        "Best Offer changes the picture. A listing may show a high asking price, but the item sold for less after an accepted offer. eBay says Product Research shows the actual accepted price. A normal listing page may show only the asking price. If you rely on asking prices, you may price too high.",
        "Auctions can mislead you too. An auction can end low because only one buyer bid, or high because of a bidding war. Compare fixed-price sales and auction results separately.",
      ],
    },
    {
      heading: "8. Check who is selling",
      paragraphs: [
        "A product that sells through many sellers is a different market from one that sells through one seller. Look at the sold list and note the sellers.",
        "If one seller has most of the sales, ask why. They might have a brand, a strong store or a very low price. It is hard to compete with that seller with the same item.",
        "If many sellers each have a few sales, the market is open. A new seller can get a share. That is a good sign, as long as profit holds.",
        "Count how many sellers are active. Product Research shows the number of sellers who sold the item. Write it next to your sales count.",
      ],
    },
    {
      heading: "9. Compare sold with active listings",
      paragraphs: [
        "Demand needs context. Ten sales against ten active listings is not the same as ten sales against five hundred.",
        "Search the same item without the sold filter. Count the active listings that truly match. Use the same market, condition and pack as before.",
        "Here is a practice example. Say 40 matching items sold in 30 days and 200 comparable active listings exist. A simple ratio is 40 / 200 = 20%. If 12 matching items sold and 88 are active, the ratio is 12 / 88 = 13.6%. Other sellers divide sold by sold plus active instead. Pick one formula, label it and use it every time.",
        "This ratio is your own calculation. It is not the same as eBay's sell-through rate in Product Research, which eBay says applies to searches for items sold 90 days ago or less. Our sell-through calculator does the arithmetic for you from the two counts you enter.",
        "Use the ratio to compare ideas, not to promise sales. Two products with different counts are easier to rank when you use the same method.",
      ],
    },
    {
      heading: "10. Common traps in sold data",
      paragraphs: [
        "These traps catch sellers every week. Check for each one.",
      ],
      bullets: [
        "Old sales. A product that sold well a year ago may be dead now.",
        "Wrong match. A search for a model also returns cases, covers and parts for it.",
        "A one-off sale. A single high price does not set a market.",
        "Lifetime sold numbers on a listing. These are not 30-day sales.",
        "Variation blindness. A listing with many options may show a total that hides which option sold.",
        "Bundles. A sale that includes extra items is not a single-item price.",
        "Seasonal peaks. A holiday week can make a normal product look hot.",
        "Another country's market. A UK sale does not prove US demand.",
        "Removed listings. eBay's help page says listings sold more than 90 days ago may have been removed, so older public results can disappear.",
        "Returns and cancellations. A sold result may not show whether the order was later returned or cancelled, so treat sales as a signal, not a guarantee.",
      ],
    },
    {
      heading: "11. Turn the evidence into a decision",
      paragraphs: [
        "At the end of the check, give the product one of three labels. Write the reason next to it.",
      ],
      table: {
        caption: "Decision table for sold evidence",
        headers: ["Label", "What the evidence looks like", "Next step"],
        rows: [
          ["Supported", "Enough matching, recent sales; several sellers; price range is tight; profit works at the middle price", "Check supplier and test with a small listing"],
          ["Unclear", "Few matches, wide price range, mixed items, or a count you cannot verify", "Narrow the search, try Product Research, or wait"],
          ["Not supported", "Almost no matching recent sales, or profit does not work at the sold price", "Move on and record why"],
        ],
      },
      subsections: [
        {
          heading: "Set your own number",
          paragraphs: [
            "How many matching sales are enough? There is no official figure. As a starting rule, we look for around 30 or more matching sales in 30 days. This is our own working rule, not an eBay rule. You may accept fewer for a higher-priced item or ask for more for a low-priced one. Decide before you search, and write it down.",
          ],
        },
        {
          heading: "Zero results",
          paragraphs: [
            "If a search returns no matching sold results, check the spelling, the category and the market first. A zero result describes that search. It does not prove nobody wants the item. Try different words before you give up.",
          ],
        },
      ],
    },
    {
      heading: "12. A walkthrough on a practice product",
      paragraphs: [
        "Here is the whole check on an invented product. Nothing here is real data. It shows the order of the steps and the kind of notes to write.",
        "The product is a silicone baking mat, set of 2, new, for the US market. You search silicone baking mat set of 2. You turn on the sold filter and choose new condition.",
        "The first page shows 20 sold results. You apply the seven checks. Four are single mats, so you discard them on check 2. Two are used, so you discard them on check 3. One is a very large commercial size, so you discard it on check 1. Thirteen remain.",
        "You check the dates. Ten of the thirteen are inside the last 30 days. The other three are older. You count ten for the period, and note that three more fall outside it.",
        "You look at the total prices. They run from $12.99 to $18.99 with a middle value of $15.49. Seven had free shipping. Six sellers made the ten sales, and none made more than two.",
        "You search the active listings and count 60 that match. A simple ratio is 10 / 60 = 16.7%. You write it as your own ratio, for the last 30 days.",
        "Your label is Unclear, not Supported. Ten sales in 30 days is below your starting rule of around 30, the price is low for the fees, and the sample is small. You decide to look at Product Research for the longer trend before you do anything else.",
        "This is the right outcome. The check did not say yes or no. It told you what to look at next. A good check often does.",
      ],
    },
    {
      heading: "13. Special checks if you dropship",
      paragraphs: [
        "A dropshipper must confirm one more thing: that the exact item the supplier sends is the item that sold.",
        "Compare the supplier option with the sold listings. Match the model, the pack, the size and the colour. A supplier page can show many options, and sold listings may be for only one of them.",
        "Check the price room. Put your landed cost, your delivery cost and eBay's fees against the middle sold price. If there is no profit at that price, the sales do not help you.",
        "Think about delivery time. If sold listings promise fast delivery and your supplier is slow, buyers may choose the faster sellers. Be honest about delivery in your listing.",
        "Think about returns. If similar listings carry many complaints in their feedback, the product may cause returns. Our return cost calculator shows what a return rate can do to profit.",
      ],
    },
    {
      heading: "14. Repeat the check when things change",
      paragraphs: [
        "Sold evidence ages. Check again when the season changes, when a competitor drops price, when your supplier changes cost, or when sales feel slower. A quick re-check takes a few minutes with your saved record.",
        "Compare the new numbers with the old note. Did the count rise or fall? Did the median move? Did new sellers arrive? Write down what changed and what you did about it.",
      ],
    },
    {
      heading: "15. Keep a record you can check later",
      paragraphs: [
        "Save a short note for each product. Include the product name, the market, the search words, the filters, the date and period, the number of matching sales and what they describe, the price range and median, the number of sellers, the active listing count, and your label with the reason.",
        "Keep links or screenshots for the best examples, with account details removed. Note anything you could not verify. Missing facts stay missing. Do not fill a gap with a guess.",
        "A record also protects you from yourself. A product you rejected for good reasons will look tempting again in a month. The note will remind you why you said no.",
      ],
    },
    {
      heading: "16. Frequently asked questions",
      paragraphs: [
        "How do I see sold listings on eBay? Search for the item, then use the filter list on the results page to choose Sold items or Completed items. The name and position can vary by country. If you cannot find it, use Product Research in Seller Hub.",
        "How far back do eBay sold listings go? eBay's help page says the completed listings search covers the previous 90 days. Product Research covers up to three years, and you can filter from one day up to three years. Sellers can see their own sold items for the last 2 years.",
        "Do sold listings show the real price? They show what the item sold for, but check shipping and Best Offer. eBay says Product Research shows the actual accepted price for Best Offer sales, while a normal listing page may show only the asking price.",
        "How many sales prove a product sells? There is no official number. Look for several matching, recent sales from different sellers at a price that gives you profit. As a starting rule we look for around 30 or more in 30 days, but you should set your own.",
        "Why does a listing show a sold number that looks too high? It may be a lifetime figure for a listing that has been live a long time, and for listings with variations it may cover all options. Do not treat it as a 30-day count.",
        "Can I trust sold data from another country? Only for ideas. Prices, fees, shipping and buyer habits differ. Check demand in the market where you will sell.",
        "Is a high sold count enough to list a product? No. Check competition, profit, supplier stock and risk too. A product can sell well and still lose you money.",
        "What is the difference between sold listings and sell-through? Sold listings show individual sales. Sell-through compares sales with supply. eBay shows its own rate in Product Research for items sold within 90 days, and you can calculate your own ratio from two counts, as long as you label it clearly.",
      ],
    },
  ],
  tools: [
    { label: "eBay sell-through rate calculator", href: "/free-tools/ebay-sell-through-rate-calculator" },
    { label: "eBay profit calculator", href: "/free-tools/profit-margin-calculator" },
    { label: "eBay fee calculator", href: "/free-tools/ebay-fee-calculator" },
    { label: "eBay dropshipping profit calculator", href: "/free-tools/ebay-dropshipping-profit-calculator" },
  ],
  sources: [
    { label: "eBay help: Product Research", url: "https://www.ebay.com/help/selling/selling-tools/product-research?id=4853", checkedAt: "2026-12-22" },
    { label: "eBay help: finding your sold items", url: "https://www.ebay.com/help/selling/listings/finding-sold-items?id=4108", checkedAt: "2026-12-22" },
    { label: "eBay UK Seller Centre: Product Research tool", url: "https://www.ebay.co.uk/sellercentre/news/2024-october/product-research-tool", checkedAt: "2026-12-22" },
    { label: "eBay.com selling fees", url: "https://www.ebay.com/help/selling/fees-credits-invoices/selling-fees?id=4822", checkedAt: "2026-12-22" },
  ],
  screenshotRequirements: [],
};
