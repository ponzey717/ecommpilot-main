import type { GrowthGuide } from "@/content/growth-guides";

// Fee figures: eBay.com, UK and Australia official fee pages, checked 22 December 2026. Every example is plain arithmetic on the stated assumptions.
export const guide: GrowthGuide = {
  slug: "ebay-dropshipping-profit-margins",
  title: "Dropshipping Profit Calculator: eBay Margin Guide",
  description: "Use a dropshipping profit calculator the right way: the formula, every cost to enter, worked eBay examples, break-even prices and common mistakes to avoid.",
  primaryKeyword: "dropshipping profit calculator",
  region: "US, UK and Australia",
  status: "published",
  datePublished: "2027-02-22T06:00:00Z",
  dateModified: "2026-12-22",
  topic: "Economics",
  readingMinutes: 17,
  lead: "A dropshipping profit calculator tells you what you keep from one sale after the supplier, eBay and your other costs are paid. This guide shows the formula, every number to enter, and worked eBay examples you can check with a pencil. It also shows how ads, returns and supplier price rises can wipe out a margin that looked fine.",
  introSummary: "A dropshipping profit calculator works out net profit per sale: the selling price, minus supplier cost, supplier shipping, tax and eBay fees. Divide the profit by the selling price to get your margin. On eBay.com the fee is 13.6% of the total sale plus $0.30 or $0.40 per order for most categories. Add ads and returns before you trust the result.",
  processFlowTitle: "How to work out profit on one dropshipped sale",
  processFlow: ["Find the landed cost", "Add the eBay fees", "Subtract from the price", "Add ads and returns", "Check break-even", "Decide to list or skip"],
  sections: [
    {
      heading: "1. What a dropshipping profit calculator actually does",
      paragraphs: [
        "A dropshipping profit calculator answers one question. If a buyer pays this price, how much money is left after every cost for that order?",
        "It does the same sum you could do on paper. The calculator just does it fast, and it lets you test many prices without making mistakes.",
        "The sum has three parts. First, the money you receive from the buyer. Second, the money you must pay your supplier to get the item to the buyer. Third, the money eBay takes in fees. What is left is your net profit.",
        "Most beginners only see part two. They compare the eBay price with the supplier price and think the gap is profit. It is not. eBay takes a large slice, and so does everything else on the list below.",
        "This guide uses eBay.com rates for the worked examples because they are public and easy to check. UK and Australian sellers get a section of their own, because the fee rules are different there.",
      ],
      bullets: [
        "Net profit is the money left after all costs for one order.",
        "Margin is net profit divided by the selling price.",
        "ROI is net profit divided by what you paid your supplier.",
        "Break-even price is the lowest price where profit is zero.",
      ],
    },
    {
      heading: "2. The formula in plain words",
      paragraphs: [
        "Here is the full formula. Keep it somewhere you can see it.",
        "Net profit = what the buyer pays you, minus landed supplier cost, minus eBay fees, minus ad cost, minus the cost of returns.",
        "Landed supplier cost is the supplier's item price, plus the supplier's shipping, plus any tax you pay on that purchase. It is what it costs to get the item to your buyer's door. Do not call it product cost. Product cost leaves out shipping, and shipping is often a large part of the bill.",
        "Margin = net profit divided by the buyer's total payment, times 100. ROI = net profit divided by landed supplier cost, times 100.",
        "These two percentages answer different questions. Margin tells you how much of each sale you keep. ROI tells you how hard your money works. A sale can have a low margin and still have a high ROI when the item is cheap. Both are useful, so look at both.",
      ],
    },
    {
      heading: "3. The numbers you must collect before you start",
      paragraphs: [
        "A calculator is only as good as the numbers you type in. Collect these first. Each one has a place where you can check it.",
      ],
      bullets: [
        "Selling price: the price you plan to list at. Use sold prices of the same item, not wishful prices.",
        "Shipping charged to the buyer: zero if you offer free shipping.",
        "Supplier item price: the price on the supplier page on the day you check it.",
        "Supplier shipping: the exact cost to your buyer's country, not the cheapest option on the page.",
        "Purchase tax: GST, VAT or sales tax that the supplier adds, where it applies to you.",
        "eBay final value fee rate: from eBay's fee page for your site and category.",
        "eBay per-order fee: also from the fee page.",
        "Ad rate: your Promoted Listings rate, if you use ads.",
        "Return rate: the share of orders that come back. Start with an honest guess and replace it with real data.",
        "Other costs: packaging, payment currency conversion and anything else you pay per order.",
      ],
      subsections: [
        {
          heading: "Where to find the eBay fee numbers",
          paragraphs: [
            "Use eBay's own fee page for your country. The links are in the source list at the end of this guide. Fees change, so check the date on the page you use. The fee calculator on our site uses the same published rates.",
            "Your own seller account is the final word. After a few sales, compare the fees on your statement with your calculator results. If they differ, find out why before you list more items.",
          ],
        },
        {
          heading: "Why supplier shipping needs its own line",
          paragraphs: [
            "Shipping is the most common reason a margin looks better on paper than in real life. A supplier page may show a low item price and a high shipping cost. Another may show a higher item price and free shipping. The total is what matters.",
            "Always add the two together before you compare suppliers. Then check that the delivery time is one you can honestly promise your buyer.",
          ],
        },
      ],
    },
    {
      heading: "4. A worked example on eBay.com, step by step",
      paragraphs: [
        "Let us work through one sale with simple numbers. These are example numbers. They are not data from a real product.",
        "Assume the supplier item price is $14.00 and supplier shipping is $4.00. There is no purchase tax. The landed cost is $18.00.",
        "Assume you list at $35.00 with free shipping, so the buyer pays $35.00 in total. The category uses the standard eBay.com rate.",
        "Step one: the final value fee is 13.6% of $35.00. That is $4.76.",
        "Step two: the per-order fee is $0.40, because the order is above $10.00. Total eBay fees are $5.16.",
        "Step three: net profit is $35.00 minus $18.00 minus $5.16. That is $11.84.",
        "Step four: margin is $11.84 divided by $35.00. That is 33.8%. ROI is $11.84 divided by $18.00. That is 65.8%.",
        "Notice what happened. The gap between the eBay price and the supplier item price was $21.00. You kept $11.84. The rest went to shipping and fees.",
      ],
      table: {
        caption: "Worked example: landed cost $18.00 (item $14.00 + supplier shipping $4.00), eBay.com, 13.6% + $0.40, free shipping to the buyer",
        headers: ["Line", "Amount"],
        rows: [
          ["Buyer pays", "$35.00"],
          ["Supplier item price", "-$14.00"],
          ["Supplier shipping", "-$4.00"],
          ["Final value fee (13.6%)", "-$4.76"],
          ["Per-order fee", "-$0.40"],
          ["Net profit", "$11.84"],
          ["Margin / ROI", "33.8% / 65.8%"],
        ],
      },
    },
    {
      heading: "5. How the selling price changes everything",
      paragraphs: [
        "Because eBay takes a percentage, a price drop hurts you twice. You receive less, and your costs stay the same. A small price cut can remove most of your profit.",
        "The table below keeps the same $18.00 landed cost and changes only the price. Every row is simple arithmetic at 13.6% plus $0.40 per order.",
        "Look at the bottom of the table. At $22.00 you keep 61 cents. At $24.00 you keep $2.34. One refund, one lost parcel or one small ad bill would turn those sales into losses.",
        "Now look at the top. At $45.00 you keep $20.48. That is why sellers who test a slightly higher price often find the item still sells.",
        "Never treat the bottom rows as acceptable just because the number is above zero. Your profit has to cover mistakes. Set your own minimum profit per sale and refuse to list below it.",
      ],
      table: {
        caption: "Same product, different selling prices (landed cost $18.00, eBay.com, free shipping to the buyer)",
        headers: ["Selling price", "eBay fees", "Net profit", "Margin", "ROI"],
        rows: [
          ["$22.00", "$3.39", "$0.61", "2.8%", "3.4%"],
          ["$24.00", "$3.66", "$2.34", "9.7%", "13.0%"],
          ["$25.00", "$3.80", "$3.20", "12.8%", "17.8%"],
          ["$30.00", "$4.48", "$7.52", "25.1%", "41.8%"],
          ["$35.00", "$5.16", "$11.84", "33.8%", "65.8%"],
          ["$40.00", "$5.84", "$16.16", "40.4%", "89.8%"],
          ["$45.00", "$6.52", "$20.48", "45.5%", "113.8%"],
        ],
      },
    },
    {
      heading: "6. Find your break-even price",
      paragraphs: [
        "The break-even price is the lowest price where you make nothing and lose nothing. Any price below it loses money on every sale.",
        "Because the fee is a percentage of the price, you cannot just add the fees to your costs. The fee grows when the price grows. You need a small formula.",
        "Break-even price = (landed cost + per-order fee) divided by (1 minus the fee rate).",
        "With a landed cost of $18.00, a $0.40 order fee and a 13.6% rate, that is $18.40 divided by 0.864. The answer is $21.30. At exactly that price you earn nothing.",
        "You can go one step further and ask for a target margin. Target price = (landed cost + per-order fee) divided by (1 minus the fee rate minus the margin you want).",
        "The table shows what price you need for several margins. These are examples. Pick your own targets.",
        "Compare the price in the table with the prices you can see in sold listings. If the sold price range sits below your required price, the product does not work at this cost. Find a cheaper supplier or skip the item.",
        "Our break-even calculator does this sum for you, including the order fee.",
      ],
      table: {
        caption: "Price needed for a target margin (landed cost $18.00, eBay.com 13.6% + $0.40)",
        headers: ["Target margin", "Price needed", "Net profit at that price"],
        rows: [
          ["0% (break-even)", "$21.30", "$0.00"],
          ["10%", "$24.08", "$2.41"],
          ["15%", "$25.77", "$3.87"],
          ["20%", "$27.71", "$5.54"],
          ["25%", "$29.97", "$7.49"],
          ["30%", "$32.62", "$9.79"],
        ],
      },
    },
    {
      heading: "7. Add ads and returns before you trust any number",
      paragraphs: [
        "The first four sections gave you a clean profit. Real life adds two more costs. Many sellers leave them out, and that is why their calculator shows a profit and their bank account does not.",
        "Ads first. If you use Promoted Listings, you pay a percentage of the sale price on sales the ad brings. Say you use a 5% ad rate on the $35.00 sale. That is $1.75. Profit falls from $11.84 to $10.09. To keep the example simple, we assume every order came from an ad. In real life only some do.",
        "Returns next. Suppose 5 out of every 100 orders come back, and you cannot sell the returned item again. In this example, assume the refunded fees are credited back to you, and the ad fee is not. Actual fee treatment on refunds can differ, so check your statement.",
        "Each kept order earns $10.09 after ads. Each lost order costs you the $18.00 landed cost and the $1.75 ad fee. That is minus $19.75.",
        "Average profit per order is 95% of $10.09 plus 5% of minus $19.75. That is $8.60.",
        "Compare that with the first number we calculated. With no ads and no returns, 100 orders looked like $1,184 in profit. With a 5% ad rate and a 5% return rate, the same 100 orders give about $860. That is nearly $324 less.",
        "This is why you should never stop at the first calculator result. A profit that looks good before ads and returns may be thin after them.",
      ],
      table: {
        caption: "From a clean profit to a realistic profit (price $35.00, landed cost $18.00, per 100 orders)",
        headers: ["Step", "Profit per order", "Profit per 100 orders"],
        rows: [
          ["Fees only", "$11.84", "$1,184"],
          ["After 5% ad rate", "$10.09", "$1,009"],
          ["After 5% of orders returned and lost", "$8.60", "$860"],
        ],
      },
      subsections: [
        {
          heading: "How to choose a return rate",
          paragraphs: [
            "Do not guess forever. Start with a cautious number, then replace it with your own history. After a few dozen sales, count the returns and refunds. Divide by the number of orders.",
            "Some products come back more than others. Items with sizes, fits or compatibility problems are the usual trouble makers. Our return cost calculator lets you test different return rates and shows the rate at which your profit disappears.",
          ],
        },
        {
          heading: "A note on ad rates",
          paragraphs: [
            "Do not copy another seller's ad rate. Your rate should come from your margin. If your profit is $11.84 and the ad rate costs you $1.75, the ad is affordable on a sale it brings. If the ad cost is bigger than your profit, you lose money on every ad sale.",
            "Optional ad spend is not part of the basic profit formula in this guide. When you show a profit figure to anyone, say whether it includes ads.",
          ],
        },
      ],
    },
    {
      heading: "8. Margin, markup and ROI are not the same thing",
      paragraphs: [
        "People mix these terms up, and the mix-up causes bad pricing. Here is the difference.",
        "Markup compares your price with your cost. A $18.00 cost sold at $36.00 is a 100% markup. It sounds great. But it ignores fees, so it is not profit.",
        "Margin compares profit with the selling price. The $35.00 sale above has a 33.8% margin after fees.",
        "ROI compares profit with the money you spent. The same sale has a 65.8% ROI.",
        "When someone says they use a 50% markup rule, ask whether eBay fees are inside it. A simple rule that ignores a 13.6% fee leaves a hole you can drive a truck through.",
        "Use margin when you set prices. Use ROI when you decide where to put limited money. Never use markup alone.",
      ],
    },
    {
      heading: "9. What happens when the supplier raises the price",
      paragraphs: [
        "Supplier prices move. A dropshipping profit that looked solid last month can change without any notice.",
        "Say you list an item at $24.99. The landed cost is $12.70, made of $9.50 for the item and $3.20 for shipping. On eBay.com the fee is $3.80. Net profit is $8.49, a 34.0% margin.",
        "Now the supplier raises the item price by $2.00. The landed cost becomes $14.70. Profit falls to $6.49, a margin of 26.0%. A $2.00 rise cut your profit by almost a quarter.",
        "If you sell at a lower price, the same rise hurts more. At $19.99 with the original $12.70 cost, profit is only $4.17. Add the $2.00 rise and it falls to $2.17.",
        "The lesson is simple. Record the supplier price on the day you list. Check it again on a schedule. Re-run your calculator whenever the price changes. If the new profit is below your minimum, raise the price or pause the listing.",
      ],
      table: {
        caption: "Supplier price rise example (eBay.com 13.6% + $0.40, free shipping to the buyer)",
        headers: ["Case", "Landed cost", "Price", "Net profit", "Margin"],
        rows: [
          ["Original cost", "$12.70", "$24.99", "$8.49", "34.0%"],
          ["Item price up $2.00", "$14.70", "$24.99", "$6.49", "26.0%"],
          ["Lower price, original cost", "$12.70", "$19.99", "$4.17", "20.9%"],
        ],
      },
    },
    {
      heading: "10. Free shipping or buyer-paid shipping",
      paragraphs: [
        "Shipping you charge the buyer counts inside the total sale amount, and eBay takes its percentage from the total. eBay's fee page says the final value fee applies to the total sale amount.",
        "That means a buyer who pays $25.00 for the item and $5.00 for shipping produces the same fee as a buyer who pays $30.00 with free shipping. On eBay.com, the fee in both cases is $4.48.",
        "So moving the shipping cost between the price and the shipping line does not change your fee. What changes is how the buyer sees your offer. Some buyers prefer a single price with free shipping. Others compare item price first.",
        "In your calculator, enter the total the buyer pays, and keep the supplier shipping in your landed cost. Do not subtract the supplier shipping twice. Do not forget it either.",
        "We have a separate guide on whether to offer free shipping or let the buyer pay. Use it when you decide how to display your price.",
      ],
    },
    {
      heading: "11. UK and Australia: what changes in the calculator",
      paragraphs: [
        "The method is the same everywhere. The fee numbers are not. Do not use eBay.com rates for a UK or Australian listing.",
      ],
      subsections: [
        {
          heading: "United Kingdom",
          paragraphs: [
            "eBay's UK fee page for business sellers lists final value fees that depend on the category. For example, it shows 12.9% for the Everything Else group. Some categories have lower or higher rates, and some are tiered.",
            "The same page lists a per-order fee of 30p for orders of £10.00 or less and 40p above that. It also lists a regulatory operating fee of 0.35% of the total sale amount. Fees on that page are shown without VAT.",
            "Private sellers have a separate page. Read the one that matches how you sell. Then enter your category rate, the order fee and the 0.35% fee into the calculator. If you are VAT registered, think about how VAT affects both your costs and your price.",
          ],
        },
        {
          heading: "Australia",
          paragraphs: [
            "eBay Australia's fee page says Australia-based sellers with up to $25,000 in sales over the past 12 months can sell on eBay.com.au for free, with sales counted across all eBay sites. Above that, sellers move to eBay's Pro subscription, which has its own fee page and a per-order fee.",
            "Fees on the Australian pages are shown including GST, unless you have registered for tax-exempt status. So the number you see may not be the number you should enter, if your business can claim GST back. Check this with an accountant.",
            "The Pro fee page also changes over time and has several category groups. We do not copy the percentages here. Open the page, find your category group, and type that rate into the calculator. Our Australia guide shows an example with a clearly marked assumed rate.",
          ],
        },
      ],
    },
    {
      heading: "12. Extra fees that can sneak into your numbers",
      paragraphs: [
        "A few eBay.com charges apply only in some cases. They matter when they apply, so know them.",
        "The international fee on eBay.com is 1.65% of the total sale. It applies if you do not use eBay International Shipping and the delivery address, or the buyer's registered address, is outside the US. On a $30.00 sale, that is about 50 cents.",
        "A performance surcharge applies if your seller level falls to Below Standard, or if your item not as described rate is Very High. eBay's page lists extra percentage points on top of your final value fee. Late shipments and cancelled orders can push you there, and dropshipping makes both more likely when your supplier is slow.",
        "There is also a seller currency conversion charge of 3.25% for US-registered sellers, if you convert currency. Cross-border sellers should add it to their model.",
        "None of these belong in every calculation. Add each one only when it applies to the sale you are testing.",
      ],
    },
    {
      heading: "13. A shortlist method: test ten products in thirty minutes",
      paragraphs: [
        "A calculator helps most when you use it on a list. Here is a quick way to do that.",
        "Make a simple sheet with one row per product. Columns: item name, supplier item price, supplier shipping, landed cost, sold price range, planned price, eBay fees, net profit, margin, break-even price, and notes.",
        "Fill in the sold price from real sold listings, not from active ones. Active listings show what sellers hope to get. Sold listings show what buyers paid.",
        "Mark any row where the planned price is within a few dollars of the break-even price. These are fragile. A small supplier rise will turn them into losses.",
        "Mark any row where your profit is below the minimum you set. Remove those rows. Do not hope they will improve.",
        "Keep the rows left over. These are the products worth deeper research. Then check stock, delivery time and supplier reliability before you list.",
        "Finally, keep the sheet. Add the date. In a month, update the supplier prices and run it again. Margins drift, and your sheet will show it.",
      ],
    },
    {
      heading: "14. Build the same calculator in a spreadsheet",
      paragraphs: [
        "You do not need special software. A spreadsheet with six cells does the job. Put these labels in column A and your numbers in column B.",
        "B1 is the selling price. B2 is the supplier item price. B3 is the supplier shipping. B4 is purchase tax, or zero. B5 is the fee rate, for example 0.136. B6 is the per-order fee.",
        "Landed cost is B2 plus B3 plus B4. Fees are B1 times B5, plus B6. Net profit is B1 minus landed cost minus fees. Margin is net profit divided by B1.",
        "For an order total of $10.00 or less on eBay.com the per-order fee is $0.30. Above $10.00 it is $0.40. In a spreadsheet, use an IF formula on the total.",
        "Add a row for the ad rate times the price. Add another for the return rate times the landed cost. Then you have the realistic profit from section seven.",
        "A spreadsheet is fine. A purpose-built calculator saves time, because it already has the fee rules in it and stops you mistyping a formula.",
      ],
    },
    {
      heading: "15. Common mistakes that make a calculator lie",
      paragraphs: [
        "These mistakes show up again and again. Check your own work against the list.",
      ],
      bullets: [
        "Leaving out supplier shipping.",
        "Using the active listing price instead of the sold price.",
        "Applying the fee to the item price only, when eBay applies it to the total sale amount.",
        "Forgetting the per-order fee, which matters most on cheap items.",
        "Using one flat fee rate for every category and country.",
        "Ignoring ad cost, because ads are optional.",
        "Ignoring returns, because the first sales had none.",
        "Not rechecking supplier prices.",
        "Treating markup as profit.",
        "Counting a sale as profit before the supplier order is paid and delivered.",
      ],
    },
    {
      heading: "16. Make sure the sale is allowed before you count the profit",
      paragraphs: [
        "A profit number means nothing if the listing gets removed. eBay's dropshipping help page says dropshipping from a wholesale supplier is allowed. It says listing an item and then buying it from another retailer or marketplace to ship to your customer is not allowed.",
        "eBay also says you remain responsible for delivery within the time frame in your listing. If a supplier is slow, the penalty is yours. eBay may remove listings, warn, restrict or suspend an account when rules are broken.",
        "Our guide on whether you can dropship on eBay explains the rules in more detail. Read it before you build a business on a margin table.",
      ],
    },
    {
      heading: "17. Frequently asked questions",
      paragraphs: [
        "What is a dropshipping profit calculator? It is a tool that works out your net profit and margin on one sale. It subtracts supplier cost, supplier shipping, tax, eBay fees and other costs from the selling price.",
        "How do I calculate profit margin in dropshipping? Divide net profit by the buyer's total payment, then multiply by 100. For example, $11.84 profit on a $35.00 sale is a 33.8% margin.",
        "What is a good profit margin for eBay dropshipping? There is no official figure, and eBay does not publish one. Set a minimum profit in dollars per sale that covers ads, returns and surprises. Then test whether sold prices let you reach it.",
        "How much does eBay take from each sale? On eBay.com, most categories pay 13.6% of the total sale amount up to $7,500, plus 2.35% above that, plus $0.30 per order up to $10.00 or $0.40 above. Other categories and other countries differ.",
        "Are eBay fees charged on shipping? Yes. eBay's fee page says the final value fee applies to the total sale amount, and that includes shipping the buyer pays.",
        "Should I include returns in my profit calculation? Yes. Even a small return rate takes a real bite. Our worked example shows a 5% lost-return rate cutting profit by about $1.49 per order.",
        "Why does my real profit differ from the calculator? Common reasons are a changed supplier price, ad fees, returns, currency conversion and category fee differences. Compare your eBay statement with your calculator line by line.",
        "Can I use the same calculator for UK and Australian sales? Only if you enter the correct local rates. The UK has category rates and an extra regulatory fee. Australia has a free-selling threshold and Pro plans. Always use the fee page for your own site.",
      ],
    },
  ],
  tools: [
    { label: "eBay dropshipping profit calculator", href: "/free-tools/ebay-dropshipping-profit-calculator" },
    { label: "Break-even calculator", href: "/free-tools/ebay-break-even-calculator" },
    { label: "Return cost calculator", href: "/free-tools/ebay-return-cost-calculator" },
    { label: "eBay fee calculator", href: "/free-tools/ebay-fee-calculator" },
  ],
  sources: [
    { label: "eBay.com selling fees", url: "https://www.ebay.com/help/selling/fees-credits-invoices/selling-fees?id=4822", checkedAt: "2026-12-22" },
    { label: "eBay UK business seller fees", url: "https://www.ebay.co.uk/help/selling/fees-credits-invoices/selling-fees?id=4809", checkedAt: "2026-12-22" },
    { label: "eBay Australia selling fees", url: "https://www.ebay.com.au/help/selling/fees-credits-invoices/selling-fees?id=4822", checkedAt: "2026-12-22" },
    { label: "eBay dropshipping policy", url: "https://www.ebay.com/help/selling/posting-items/setting-postage-options/drop-shipping?id=4176", checkedAt: "2026-12-22" },
  ],
  screenshotRequirements: [],
};
