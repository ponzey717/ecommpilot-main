import type { GrowthGuide } from "@/content/growth-guides";

// Product Research facts: eBay.com help and Seller Center pages, eBay UK, Australia and Canada Seller Centre pages, checked 22 December 2026. Example numbers are invented for practice and labelled as such.
export const guide: GrowthGuide = {
  slug: "how-to-use-terapeak-free",
  title: "Terapeak on eBay: How to Use It Free, Step by Step",
  description: "Terapeak is now eBay's free Product Research tool. See who can use it, how to open it, read sold prices and sell-through, and know its limits. With examples.",
  primaryKeyword: "terapeak",
  region: "US, UK, Australia and Canada",
  status: "published",
  datePublished: "2027-02-12T06:00:00Z",
  dateModified: "2026-12-22",
  topic: "Research",
  readingMinutes: 15,
  lead: "Terapeak began as a separate research service that eBay later built into Seller Hub. On eBay's own pages it now appears as Product Research, and eBay says it is free for sellers. This guide shows who can use it, where to find it, how to run your first search, how to read each number, and where it stops being useful.",
  introSummary: "Terapeak is eBay's Product Research tool in Seller Hub. eBay's pages say it is free for sellers. Open Seller Hub, choose the Research tab, search a keyword or product code, set a date range of up to three years, and read sold prices, shipping and sell-through. It shows sales, not your profit.",
  processFlowTitle: "How to use Terapeak in six steps",
  processFlow: ["Open Seller Hub Research", "Search a product", "Set dates and filters", "Read sold prices", "Check sell-through", "Decide with your own costs"],
  sections: [
    {
      heading: "1. What Terapeak is today",
      paragraphs: [
        "Terapeak started as a separate research service. eBay later brought the tool into its own site. Today, eBay's help pages describe it as Product Research. The page address still contains the word terapeak, and eBay's UK page is titled Product Research (Terapeak). Many sellers still use the old name when they search.",
        "The tool shows you what has sold on eBay. That is its main value. Instead of guessing what buyers want, you can look at real sold prices, how many sellers sold an item, and how sales changed over time.",
        "It does not tell you whether you will make a profit. It knows what buyers paid on eBay. It does not know what your supplier charges, what you pay for shipping, or what your fees will be. You must add those yourself. We show you how in section 8.",
        "A second tool sits next to it, called Sourcing Insights. It looks at categories rather than single products. We explain it in section 10.",
      ],
    },
    {
      heading: "2. Is Terapeak free, and who can use it?",
      paragraphs: [
        "eBay's own pages say yes. The eBay.com research tools page says Product Research is free for all sellers. The UK, Australian and Canadian Seller Centre pages say the same.",
        "Access has a condition on desktop. eBay's UK Seller Centre announcement says desktop access is for sellers who have opted in to Seller Hub, and that you must have made at least one sale and then click Start using Seller Hub. The same page says the mobile version is open to sellers with one active listing, or who listed and sold within the last 90 days, and it needs the latest eBay app.",
        "The eBay.com help page says the insights are open to sellers with access to Seller Hub. It does not state a price or a subscription. If you cannot see the Research tab, check that Seller Hub is turned on for your account, and read eBay's current page for your country.",
        "Other websites sometimes tell you that Terapeak costs money or has other limits. Rules change, so trust eBay's own page for your site and the date you read it. We read the pages above on 22 December 2026.",
      ],
      table: {
        caption: "What eBay's pages say about access (checked 22 December 2026)",
        headers: ["Item", "What eBay's page says", "Where we read it"],
        rows: [
          ["Product Research price", "Free for all sellers", "eBay.com, UK, Australia and Canada pages"],
          ["Desktop access", "Seller Hub opt-in, with at least one sale", "eBay UK Seller Centre announcement"],
          ["Mobile access", "One active listing, or listed and sold in the last 90 days", "eBay UK Seller Centre announcement"],
          ["Sourcing Insights (US)", "Basic Store subscription or above, no extra cost", "eBay.com help page"],
          ["Sourcing Insights (UK)", "Free for Business Shop subscribers", "eBay UK Seller Centre"],
          ["Sourcing Insights (Australia)", "Free for all Store subscribers", "eBay Australia Seller Centre"],
        ],
      },
    },
    {
      heading: "3. How to open it",
      paragraphs: [
        "Sign in to eBay, open Seller Hub and choose the Research tab. On eBay.com the research area has the address ebay.com/sh/research. On eBay Australia it is ebay.com.au/sh/research. You can also use the eBay mobile app.",
        "You will see a dashboard with two parts: Product Research and Sourcing Insights. Start with Product Research.",
        "If you do not have a Seller Hub yet, you need to opt in first. If you have never sold on eBay, eBay's UK page says you need at least one sale to use the desktop tool. Check your own site, because rules can differ.",
      ],
    },
    {
      heading: "4. Your first search, step by step",
      paragraphs: [
        "Follow these steps. Use a real product you might sell.",
      ],
      bullets: [
        "Open Seller Hub, choose Research, then Product Research.",
        "Type a keyword or a product code in the search box. Use the plainest words a buyer would type.",
        "Pick the eBay marketplace where you sell. Sold data from another country is not proof of demand in yours.",
        "Set the date range. eBay's page says you can filter from one day up to three years.",
        "Choose the sold view to see what has sold, then review the summary figures and the list.",
        "Open a few listings and check that they match your product. If the match is poor, change the keywords.",
        "Write down what you found: the search words, the market, the dates and the main numbers.",
      ],
    },
    {
      heading: "5. Search tips: words, codes and operators",
      paragraphs: [
        "A loose search gives a loose answer. A tight search gives a useful one. eBay's help page lists the tools you can use.",
        "You can search with a product code. The page lists MPN, UPC, ePID, EAN and ISBN. A code finds one exact product, so the numbers are cleaner than a keyword search that mixes many items.",
        "Keywords follow simple rules. The page says multiple words act as AND, so every word must appear. Use AND NOT, or a minus sign, to exclude a word. Use OR with parentheses to allow either word. For example, a search for a bamboo cutting board might exclude the word set if you want single boards only.",
        "Run several searches. Try the exact model first, then the product type, then an alternate name buyers use. Save each one. Do not mix their numbers into a single total.",
        "Be careful with very broad searches. A search for phone case includes thousands of different items. The average price of a mixed group does not describe any one product.",
      ],
    },
    {
      heading: "6. Date range and filters",
      paragraphs: [
        "The date range changes the story. eBay says Product Research covers the last three years of eBay sales, and you can pick from one day up to three years.",
        "Start with the last 30 days if you want to see current demand. Then look at a longer period to see the season. A garden item can look dead in winter and strong in spring. A short window alone will fool you.",
        "eBay's page lists these filters: sale price range, listing format, item condition, buyer and seller locations, eBay marketplace and category. When you choose a category, extra filters such as condition, model and colour can appear.",
        "Use filters to remove noise. Choose new if you plan to sell new. Choose the listing format that matches your plan. Use the buyer location to match the market you serve.",
        "Change one filter at a time. Note how the numbers move. If a filter removes almost every result, check the wording. A zero-result search describes that search. It does not prove nobody wants the item.",
      ],
    },
    {
      heading: "7. How to read the numbers",
      paragraphs: [
        "eBay's help page lists the main data fields. Here is what each one tells you, and how it can mislead you.",
      ],
      table: {
        caption: "Product Research figures and what to check",
        headers: ["What you see", "What it tells you", "How it can mislead"],
        rows: [
          ["Sales trend (up or down)", "Whether sales for this search are rising or falling", "A mixed search can hide that one product is rising and another falling"],
          ["Average sale price", "The mean price buyers paid", "A few very high or low sales move the mean. Compare it with the range"],
          ["Sold price range", "The lowest and highest prices paid", "Different conditions, packs or models can sit in one range"],
          ["Average shipping and free shipping count", "How buyers are used to paying for delivery", "Your supplier shipping cost may be far higher or lower"],
          ["Sell-through rate", "eBay says it applies only to searches for items sold 90 days ago or less", "It is eBay's figure for that search. Do not mix it with your own ratios"],
          ["Number of sellers", "How many sellers sold the item", "Many sellers means competition. Few sellers might mean a gap or a bad idea"],
          ["Selling format", "Whether buyers bought by auction or fixed price", "Format affects price. Compare like with like"],
          ["Actual sale price, including Best Offer", "eBay says it shows the accepted Best Offer price, not the asking price", "Listing pages show asking prices, so the two can differ"],
        ],
      },
    },
    {
      heading: "8. A worked example: from sold prices to a price you can list",
      paragraphs: [
        "These numbers are made up for practice. They are not real eBay data. They show how to use the tool's figures in a profit check.",
        "Say your search gives these results for a new bamboo cutting board set, in the market where you sell, over the last 30 days. The average sale price is $28.40. The sold price range runs from $24.99 to $32.00. Many sales include free shipping.",
        "Your supplier landed cost is $14.00. You plan to match the average price with free shipping. On eBay.com, the standard fee is 13.6% plus $0.40 for orders over $10. The fee on $28.40 is $3.86 + $0.40 = $4.26. eBay pays you $24.14. Your profit is $24.14 - $14.00 = $10.14. That is a 35.7% margin and a 72.4% return on landed cost.",
        "Now test the edges of the range. At the low end of $24.99, the fee is $3.80 and profit is $7.19, which is a 28.8% margin. At the top end of $32.00, the fee is $4.75 and profit is $13.25, a 41.4% margin. So the market gives you a range of about $7 to $13 per sale before ads and returns.",
        "Next, add your own ratio. Imagine you count 30 sold items in the last 30 days and 120 comparable active listings today. A simple sold-to-active ratio is 30 / 120 = 25%. This is our own calculation from two counts you enter. It is not eBay's sell-through rate. Use our sell-through calculator for the sum, and write down the period and the item definition with it.",
        "The decision is not make or don't make. It is: does this give enough profit for the work and the risk, and is there room to compete? You still need to check supplier stock, delivery times and return risk.",
      ],
      table: {
        caption: "Practice example: profit at three prices (landed cost $14.00, 13.6% + $0.40, no ads)",
        headers: ["Sale price", "eBay fees", "Net profit", "Margin"],
        rows: [
          ["$24.99", "$3.80", "$7.19", "28.8%"],
          ["$28.40", "$4.26", "$10.14", "35.7%"],
          ["$32.00", "$4.75", "$13.25", "41.4%"],
        ],
      },
    },
    {
      heading: "9. Use Terapeak to study the competition",
      paragraphs: [
        "Product Research is also a way to study how other sellers list. eBay's research tools page says you can compare top-performing listings' photos, prices and item specifics to find ways to improve your own listings and keywords.",
        "Open a few listings that sold well. Read each title and its item specifics. Look at the main photo and the number of photos. Note the shipping offer and the price. Ask what the buyer saw that made them choose it.",
        "eBay's UK page also mentions a Sell one like this feature, which creates a new listing pre-filled from a previously sold one. If you use it, change everything that is not true for your product. Do not copy photos or text that belong to another seller.",
        "Look for gaps. Is there a size or colour few sellers offer? Do most listings lack clear photos? Is the delivery slow? A gap is only an opportunity if buyers also want the item, so go back to the sold numbers to check.",
        "Write down what you learn about titles. Our guide on how to write an eBay title shows how to use those words.",
      ],
    },
    {
      heading: "10. Sourcing Insights: the category view",
      paragraphs: [
        "Sourcing Insights looks at categories and trends rather than single items. eBay's help page lists sold single-stock listings, so you can see what is in or out of stock, and category research on high demand and low inventory. The eBay.com research tools page also mentions categories with high demand and low supply marked Great Opportunity, seasonal trends, and top item specifics.",
        "It has a separate access rule. On eBay.com, the help page says it is for business sellers with a Basic Store subscription or above, at no extra cost. The UK page says it is free for Business Shop subscribers, and the Australian page says free for all Store subscribers.",
        "Use it to find areas worth a closer look. Then switch back to Product Research to check exact products. A hot category is not the same as a good product.",
      ],
    },
    {
      heading: "11. What Terapeak cannot tell you",
      paragraphs: [
        "Good research includes knowing the limits of the tool. Product Research is strong on eBay sales. It is silent on many things you need.",
        "It does not know your supplier cost, your shipping cost or your fees. It does not know whether your supplier has stock. It does not know the quality of a product or the return risk. It does not tell you which variation, such as which colour or size, a buyer picked. It cannot say what will sell next month.",
        "The help page we read does not list an export option, a cap on results or a full list of marketplaces, so check the tool itself for those. Do not assume features that eBay has not described.",
        "Be careful with data from other countries. eBay's UK page says the tool offers cross-border research into 22 global marketplaces. That is useful for ideas. It is not proof that buyers in your country will pay the same price.",
        "Treat the numbers as evidence, not as a promise. A sold price shows what one buyer paid in the past. It helps you set a realistic price. It does not guarantee the next sale.",
      ],
    },
    {
      heading: "12. Using Terapeak on your phone",
      paragraphs: [
        "eBay also offers Product Research in its mobile apps. The UK Seller Centre announcement says the mobile version is open to sellers with one active listing, or who have listed and sold within the last 90 days, and that it needs the latest eBay app. It also says the mobile version lacks some desktop features, and that eBay is developing them.",
        "The phone is handy for quick checks. For example, you can look up an item while you shop for stock. For deeper work, such as comparing several searches and writing down numbers, use the desktop version.",
      ],
    },
    {
      heading: "13. Reading a trend and a price range, a second example",
      paragraphs: [
        "Numbers become useful when you ask what they mean for your decision. Here is another practice example. The figures are invented.",
        "Say a search for a travel bottle set shows a falling sales trend over three years, but the last 30 days are steady, and the sold price range is wide, from $9.99 to $39.99. A falling long trend may mean a market that shrank, or a search that is too broad. A wide range may mean different packs, different sizes, or different quality.",
        "Your next move is to narrow the search. Add the pack size and the material. Filter by condition. Look again. If the range tightens to $14.99 to $19.99 and the 30-day count stays steady, you now have a price band to work with. If the count collapses, the product you want may have little demand.",
        "This is the habit to build. Never stop at the first number. Ask whether the search matches your product, then ask what the figure would be after you narrow it.",
        "Also compare average sale price with the middle of the range. If most sales are near the low end and a few expensive sales pull the average up, your realistic price is lower than the average.",
      ],
    },
    {
      heading: "14. A checklist for dropshippers",
      paragraphs: [
        "If you dropship, Product Research is the first half of the job. These checks cover the second half.",
      ],
      bullets: [
        "Does the sold item match what your supplier will send, in pack, size and colour?",
        "Is your landed cost low enough for a profit at the middle of the sold range?",
        "Is the supplier delivery time acceptable for eBay buyers in your market?",
        "Is the supplier stocked for the exact option you sell?",
        "Have you checked the shipping cost to your buyer's location?",
        "Could returns or damage wipe out your profit? Try our return cost calculator.",
        "Is there a standby supplier?",
        "Did you record the date you checked each number?",
      ],
    },
    {
      heading: "15. A simple routine for every new product idea",
      paragraphs: [
        "Use the same steps each time. A routine keeps you honest.",
      ],
      bullets: [
        "Write the exact product and the market.",
        "Search with a code if you have one, otherwise with the plainest keywords.",
        "Set 30 days, then a longer period for season.",
        "Filter by condition and format. Exclude wrong items.",
        "Record average price, range, shipping and number of sellers.",
        "Open ten sold listings. Check that they match your product.",
        "Count active listings for the same item.",
        "Run the profit sums with your own costs and eBay's fees.",
        "Decide: go, check more, or stop. Write down why.",
      ],
    },
    {
      heading: "16. Common mistakes with Terapeak",
      paragraphs: [
        "We would check these first when a result looks too good.",
      ],
      bullets: [
        "Searching too broadly and trusting a mixed average.",
        "Reading only the average price and ignoring the range.",
        "Using one short date window for a seasonal item.",
        "Using another country's data for your market.",
        "Treating eBay's sell-through rate and your own ratio as the same thing.",
        "Forgetting that the tool shows sales, not profit.",
        "Copying a competitor listing instead of learning from it.",
        "Skipping the supplier and shipping check.",
      ],
    },
    {
      heading: "17. Frequently asked questions",
      paragraphs: [
        "Is Terapeak free? eBay's own pages say Product Research, which is the tool formerly sold as Terapeak, is free for all sellers. The desktop version needs Seller Hub access, and eBay's UK page says at least one sale. Sourcing Insights has separate rules and needs a Store subscription in some countries.",
        "What happened to Terapeak? eBay built it into Seller Hub. Today eBay's pages call it Product Research, and the web address still includes terapeak. The older name is still widely used.",
        "Where do I find Terapeak on eBay? Open Seller Hub and choose the Research tab. On eBay.com the area is at ebay.com/sh/research. You can also use the eBay mobile app.",
        "How far back does Terapeak data go? eBay's help page says Product Research covers the last three years of eBay sales, and you can filter from one day up to three years. It says the sell-through rate applies only to searches for items sold 90 days ago or less.",
        "Does Terapeak show sold prices? Yes. eBay says it shows average sale price, the sold price range and the actual sale price, including accepted Best Offer prices.",
        "Can I use Terapeak to find dropshipping products? You can use it to check demand and prices. It does not show supplier costs, stock or your profit, so add those from your supplier and a profit calculator.",
        "What is a good sell-through rate? There is no single right number. It depends on the item and the period. Use eBay's figure as one signal, and compare items that you define the same way.",
        "Can I search for sold items without Terapeak? Yes. You can search eBay's public results for sold items, but eBay's help page says completed listings search only covers the previous 90 days, while Product Research covers up to three years. Product Research also shows more detail.",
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
    { label: "eBay Seller Center: research tools", url: "https://www.ebay.com/sellercenter/growth/ebay-research-tools", checkedAt: "2026-12-22" },
    { label: "eBay UK Seller Centre: Product Research", url: "https://www.ebay.co.uk/sellercentre/selling/terapeak", checkedAt: "2026-12-22" },
    { label: "eBay UK Seller Centre: Product Research tool announcement", url: "https://www.ebay.co.uk/sellercentre/news/2024-october/product-research-tool", checkedAt: "2026-12-22" },
    { label: "eBay Australia Seller Centre: Product Research", url: "https://www.ebay.com.au/sellercentre/terapeak-research", checkedAt: "2026-12-22" },
    { label: "eBay Canada Seller Centre: research tools", url: "https://www.ebay.ca/sellercentre/growth/ebay-research-tools", checkedAt: "2026-12-22" },
    { label: "eBay.com selling fees", url: "https://www.ebay.com/help/selling/fees-credits-invoices/selling-fees?id=4822", checkedAt: "2026-12-22" },
  ],
  screenshotRequirements: [],
};
