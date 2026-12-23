import type { GrowthGuide } from "@/content/growth-guides";

// Policy facts: eBay.com and eBay Australia help pages, checked 22 December 2026. Fee facts: eBay.com fee page. All examples are plain arithmetic on stated assumptions; the product and prices are invented for illustration.
export const guide: GrowthGuide = {
  slug: "aliexpress-to-ebay-shipping-trap",
  title: "AliExpress to eBay Dropshipping: The Shipping Trap",
  description: "AliExpress to eBay dropshipping looks easy, but eBay's policy and slow delivery create real risk. See the rules, the maths and safer ways to source stock.",
  primaryKeyword: "aliexpress to ebay dropshipping",
  region: "US, UK and Australia",
  status: "published",
  datePublished: "2026-12-30T06:00:00Z",
  dateModified: "2026-12-22",
  topic: "Suppliers",
  readingMinutes: 15,
  lead: "AliExpress to eBay dropshipping is the most copied method online, and the one that most often goes wrong. The problem is not only profit. eBay's policy names the practice, and long delivery times break the promises in your listing. This guide shows the rule, the shipping trap, the maths and safer ways to use AliExpress as a source.",
  introSummary: "AliExpress to eBay dropshipping means listing an item on eBay, then buying it from AliExpress and having it sent to your buyer. eBay's policy says you must not list an item, then buy it from another retailer or marketplace that ships it directly to your customer. Slow delivery adds a second problem, because you answer for the delivery date in your listing.",
  processFlowTitle: "How to judge an AliExpress-sourced product safely",
  processFlow: ["Read eBay's policy", "Separate sourcing from fulfilment", "Price the real delivery", "Test a sample", "Buy stock first", "Ship it yourself"],
  sections: [
    {
      heading: "1. What the method is and why people use it",
      paragraphs: [
        "The method is simple to describe. You find a cheap item on AliExpress. You list it on eBay at a higher price. When a buyer pays you, you place an order on AliExpress and enter your buyer's address as the delivery address. The item travels from the AliExpress seller to your buyer.",
        "It is popular for good reasons. You need no stock. You need little money. The product range looks endless. Videos and courses show screenshots of big margins.",
        "What they often skip is the rulebook, the delivery clock and the true cost of problems. This guide covers those three things.",
        "We are not telling you what to do with your business. We are showing you what eBay's own pages say, plus the arithmetic. You decide.",
      ],
    },
    {
      heading: "2. What eBay's policy says about this method",
      paragraphs: [
        "eBay's dropshipping help page lists what is allowed and what is not. Dropshipping from a wholesale supplier is allowed. The page then names one practice that is not allowed: listing an item on eBay, then buying it from another retailer or marketplace that ships it directly to your customer.",
        "eBay Australia's version of the page adds a condition. It says dropshipping is permitted provided you have pre-purchased the stock.",
        "Now compare that to the method above. AliExpress is a retail marketplace. In the usual method, you list first, then buy from the marketplace after the sale, and the marketplace seller ships to your buyer. eBay's help page words that practice as not allowed, and plenty of sellers still source this way. The rest of this guide helps you do it with fewer surprises.",
        "This is our reading of eBay's words. It is not legal advice, and we do not decide what eBay enforces. The choice is yours. If you source from AliExpress, protect yourself: use honest listings, realistic delivery times, quick tracking and a clear returns plan.",
        "eBay says it may remove listings, issue a warning, restrict your activity or suspend your account when its policies are broken. So it helps to keep your margin healthy enough to absorb a bad month.",
      ],
      subsections: [
        {
          heading: "The extra conditions in the third-party fulfilment policy",
          paragraphs: [
            "eBay Australia also publishes a longer third-party fulfilment policy. It lists conditions that must all be met. You pre-purchased or own the stock. You are clearly identified as the seller on all packing slips and invoices. The arrangement does not mislead the buyer about where the purchase came from, for example through branded packaging. You ensure safe fulfilment within the terms of your listing. And your provider is contractually barred from using buyer details for anything except that order.",
            "The same policy says you must not misrepresent where your stock is located. It also says that listing an item, then buying it from another retailer or marketplace to ship to your customer, is prohibited, and that this includes presale listings.",
            "Ask yourself whether a marketplace seller you have never spoken to can meet those conditions. Most cannot. They did not agree to protect your buyer's details. Their parcel may carry their own paperwork. They have no contract with you.",
            "The page for eBay.com's version of this policy did not load for us when we checked. Please read the policy on your own eBay site before you act.",
          ],
        },
      ],
    },
    {
      heading: "3. The shipping trap: the promise you cannot keep",
      paragraphs: [
        "Even if policy were not an issue, shipping would be. Here is the trap.",
        "Your listing states a handling time and shows an estimated delivery date. eBay's delivery page says the estimate depends on your handling time, the delivery services you offer, your past delivery performance, item location and the buyer's address. You promise a delivery time. You are held to it.",
        "eBay's dropshipping page says you remain responsible for the safe delivery of the item within the time frame stated in your listing. Say your listing promises delivery in under two weeks. If the parcel takes five weeks, that is your failure, not the supplier's.",
        "Now think about what the buyer sees. They compare your listing with sellers who ship from the buyer's own country. Those sellers deliver in days. Your listing needs a long delivery window to be honest, and long windows lose sales.",
        "So you face a squeeze. List an honest long delivery time and few people buy. List a short, optimistic time and many parcels arrive late. Either way the model works against you.",
      ],
    },
    {
      heading: "4. How late parcels damage your account",
      paragraphs: [
        "eBay's delivery page says late shipments can affect your late delivery rate. Cancelled orders and unhappy buyers also feed into your seller standing.",
        "On eBay.com, the fee page says a Below Standard seller level adds 6% to final value fees the following month, and 7% after four or more consecutive months. A Very High item not as described rate adds 5% in affected categories, and 6% after four or more months. If both apply, only the Below Standard surcharge applies.",
        "On eBay Australia's page the performance fee is 5.5% including GST for the same two situations, rising to 6.6% after four or more consecutive months.",
        "A surcharge of 6% on a thin margin is a heavy blow. We show the arithmetic in section six.",
        "The slow route also invites buyer messages, cases and refunds. Each takes your time. Time is a cost, even when no money moves.",
      ],
    },
    {
      heading: "5. The money: a worked example",
      paragraphs: [
        "Here is a made-up product, with prices chosen to be easy to follow. Nothing here is a real AliExpress price.",
        "Assume the item costs $9.50 and the shipping costs $3.20. The landed cost is $12.70. Assume you list at $24.99 on eBay.com with free shipping.",
        "The final value fee is 13.6% of $24.99, which is $3.40. Add the $0.40 per-order fee. Fees total $3.80.",
        "Net profit is $24.99 minus $12.70 minus $3.80. That is $8.49. The margin is 34.0%.",
        "That looks good. Now look at what one failed order does. If a parcel is lost and you refund the buyer in full, and the supplier refunds you nothing, you lose the $12.70 landed cost. In this example, assume eBay credits the fees back. Real fee treatment on refunds can differ, so check your statement.",
        "One lost parcel erases the profit from about 1.5 good orders. Put another way, in a month of 100 orders with 5 lost parcels, profit is $7.43 per order on average, not $8.49. That is about $106 less in the month, and it ignores your time.",
      ],
      table: {
        caption: "Illustrative example: landed cost $12.70 ($9.50 item + $3.20 shipping), eBay.com 13.6% + $0.40, price $24.99",
        headers: ["Case", "Result per 100 orders"],
        rows: [
          ["All 100 orders arrive on time", "$849 profit"],
          ["5 of 100 parcels lost, supplier refunds nothing, fees credited back", "About $743 profit"],
          ["Difference", "About $106 less"],
        ],
      },
    },
    {
      heading: "6. What a surcharge does to the same sale",
      paragraphs: [
        "Take the same $24.99 sale. An extra 6% Below Standard surcharge costs about $1.50 on the order. Profit falls from $8.49 to about $6.99.",
        "A 1.65% international fee, which eBay.com charges when you do not use eBay International Shipping and the buyer or delivery address is outside the US, would cost about 41 cents on this sale.",
        "None of these changes your landed cost, yet they eat your margin. That is why a calculator that only shows price minus supplier cost misleads you.",
        "Use our dropshipping profit calculator to add ads, returns and fees. Then your real margin shows up before you list.",
      ],
    },
    {
      heading: "7. Returns: the second trap",
      paragraphs: [
        "Returns from a buyer to a supplier on another continent are slow and often not worth the postage. Many sellers end up refunding the buyer and keeping the item or writing it off.",
        "Say a buyer returns an item and you refund $24.99. The supplier will not take it back. You have lost the landed cost of $12.70 and you gained nothing. You also paid fees on the sale, subject to how eBay treats fees on refunds.",
        "Think about the types of products that come back more. Items with sizes, colours or compatibility needs are the usual problem. Cheap electronics with unclear specifications too.",
        "Your return policy should match what you can really do. If you cannot get stock back, say what you will do instead. Our return cost calculator shows how many returns you can afford before profit disappears.",
      ],
    },
    {
      heading: "8. Quality and listing risk",
      paragraphs: [
        "Product pages on marketplaces are written to sell. Photos can show a better version than the one that ships. Sizes can be confusing. Specifications can be wrong.",
        "If you copy the photos and text without checking, you can carry those mistakes into your listing. A buyer who receives something different from the listing may open an item not as described case. That counts against you, and a high rate triggers the surcharge in section four.",
        "Also remember that photos and text belong to someone. Use your own, or ones you have the right to use.",
        "The parcel itself can cause trouble. If it arrives with another seller's name, invoice or price, the buyer may be confused about who sold the item. eBay's policy says the arrangement must not mislead or confuse the buyer about where the purchase came from.",
      ],
    },
    {
      heading: "9. Safer ways to use AliExpress as a source",
      paragraphs: [
        "None of this means you can never use a marketplace to find products. It means you should separate two jobs: finding a product and fulfilling an order.",
      ],
      subsections: [
        {
          heading: "Use it for research, not fulfilment",
          paragraphs: [
            "A marketplace can show you what products exist and what they might cost. Treat it as a catalogue. Then check demand on eBay, in your market, using sold results, and look for a proper supplier.",
          ],
        },
        {
          heading: "Buy stock before you list",
          paragraphs: [
            "Order a small batch to your own address first. When it arrives, you own the stock. You can check the quality, photograph it yourself, pack it and post it from your own location. This fits eBay Australia's wording that you must have pre-purchased the stock, and it avoids the practice that eBay names as not allowed.",
            "It also fixes delivery. Your buyer gets a parcel from you, in your country, with your name on it.",
          ],
        },
        {
          heading: "Find a wholesaler who will ship for you",
          paragraphs: [
            "Some marketplace sellers are really manufacturers. Ask them to be a proper supplier. Request a written agreement on stock, packing slips with your name and buyer data use. If they say no, treat that as your answer.",
          ],
        },
        {
          heading: "Use a local supplier",
          paragraphs: [
            "A supplier in your buyer's country can offer faster delivery and simpler returns. The unit price may be higher. The total outcome is often better because late parcels and refunds fall.",
          ],
        },
      ],
    },
    {
      heading: "10. The pre-purchase example: slower profit, cleaner business",
      paragraphs: [
        "Let us compare with a made-up batch purchase. Assume you buy ten units. Each costs $9.50. Bulk shipping to your address costs $12.00 for all ten, so $1.20 per unit. You then post each unit to a buyer for $4.50.",
        "Your cost per order is $9.50 plus $1.20 plus $4.50. That is $15.20.",
        "At $24.99 the fee is $3.80, as before. Profit is $24.99 minus $15.20 minus $3.80. That is $5.99. The margin is 24.0%.",
        "The margin is lower than the 34.0% in the risky example. But a few things changed. Delivery is quicker. You can check each item. You are not exposed to lost parcels from a distant seller. You can see why the profit is smaller, and why many sellers accept it.",
        "Ten units like this give $59.90 of profit if all sell. You also tie up money in stock until they do.",
        "The point is not that this is a great business. The point is that the trade is honest. You swap some margin for control and fewer surprises. The price must still beat your break-even, and sold results must support it.",
      ],
      table: {
        caption: "Two ways to source the same made-up item (price $24.99, eBay.com 13.6% + $0.40)",
        headers: ["Route", "Landed cost", "Profit", "Margin", "Main risk"],
        rows: [
          ["Order after sale, marketplace seller ships to buyer", "$12.70", "$8.49", "34.0%", "Policy breach, late parcels, lost stock"],
          ["Pre-purchase, hold, post yourself", "$15.20", "$5.99", "24.0%", "Cash tied up, unsold units"],
        ],
      },
    },
    {
      heading: "11. How to run an honest delivery test",
      paragraphs: [
        "A delivery test tells you what your buyer will really live through. Do it before you list, not after the first complaint.",
        "Order the item to your own address, using the same shipping option you would use for a buyer. Write down the day you ordered. Write down the day the seller marked it as shipped. Write down the day tracking first moved. Write down the day it reached you.",
        "Notice the gaps. Many delays hide between the order and the first tracking scan. Your handling time on eBay starts when the buyer pays, so a seller who takes days to ship uses up your clock.",
        "Repeat the test if you can, with a second order on another day. One fast delivery is luck. Two or three give you a range.",
        "Then compare the range with your listing. Your promised delivery window must cover the slow end, not the fast end.",
        "Finally, open the parcel. Check the quality against the photos. Look at the packaging and the paperwork. If it carries a price tag, another shop's name or an invoice, a buyer will see that too.",
      ],
    },
    {
      heading: "12. What buyers compare you against",
      paragraphs: [
        "A buyer does not see your supplier. They see a list of offers for similar items. Your listing sits among sellers who may be in their own country.",
        "Those sellers show shorter delivery windows and simpler returns. Your offer must justify the wait with a lower price, a better product or a clearer description. A lower price is hard to give when your margin is already thin.",
        "This is why slow shipping and thin margins work against each other. You need a low price to attract buyers, yet you need a high price to cover fees, refunds and surcharges.",
        "Before you list, search for the same item on the eBay site where you sell. Look at sold results and active offers. Ask honestly whether you can beat the best offers on delivery, price or quality. If not, the item is a poor choice for you, whatever the marketplace page says.",
      ],
    },
    {
      heading: "13. Border costs and local taxes",
      paragraphs: [
        "When a parcel crosses a border, extra costs can appear. These may include import taxes, duties or handling fees. Who pays depends on the countries, the value and the rules at that time.",
        "We are not quoting thresholds here, because they change and differ by country. Check your own government's customs and tax pages, and ask an accountant. Then decide whether a cost falls on you or the buyer, and say so clearly in your listing.",
        "Remember eBay's fees too. On eBay.com the final value fee applies to the total sale amount. Australian fee pages show fees including GST unless you are registered for tax-exempt status. In the UK, business seller fees on eBay's page are shown without VAT. Enter the correct version in your calculator.",
        "A buyer who is surprised by a customs bill at the door often blames the seller. Plan for this before you list.",
      ],
    },
    {
      heading: "14. A lost-parcel timeline, and what it costs",
      paragraphs: [
        "Here is an imagined timeline. It shows how one problem order eats time and money. The numbers are invented.",
        "Day 0: the buyer pays $24.99. You order from the supplier the same day. Day 6: tracking shows the parcel has left the origin country. Day 14: tracking stops updating. Day 18: the buyer messages you and asks where the item is.",
        "You contact the supplier. They say it is on its way. Day 26: the buyer asks for a refund. You refund in full. The supplier does not refund you.",
        "Count what you lost. The $12.70 landed cost is gone. Your time for the supplier chats and buyer messages is gone. The sale counts as a problem order in your record. And the buyer may leave a poor review.",
        "Now compare that with the $8.49 you hoped to earn. You went from a profit of $8.49 to a loss of $12.70. The swing is $21.19 on one order.",
        "You can reduce this risk by choosing suppliers with reliable tracking, by testing deliveries, and by buying stock before you list. You cannot remove it altogether while you depend on a distant parcel.",
      ],
    },
    {
      heading: "15. A checklist before you list any marketplace-sourced item",
      paragraphs: [
        "Answer each question with a yes. If an answer is no, stop and fix it before you list.",
      ],
      bullets: [
        "Have I read eBay's current dropshipping and fulfilment policy for my site?",
        "Do I own or have pre-purchased the stock, or does a true wholesaler ship for me?",
        "Will the parcel show my name and no other shop's prices or branding?",
        "Have I ordered a sample and measured the real delivery time?",
        "Does my listing promise only what I can deliver?",
        "Are my photos and text mine, or do I have the right to use them?",
        "Does sold evidence in my market support my price?",
        "Is my profit above my minimum after fees, ads and a return allowance?",
        "Do I know what I will do when a parcel is late or lost?",
      ],
    },
    {
      heading: "16. How to price when delivery is slow",
      paragraphs: [
        "If you do choose a slower supply route that complies with eBay's rules, price in the cost of slowness. Do not pretend it is free.",
        "Add a return and refund allowance. Add a cushion for surcharges if your delivery risks late shipments. Use the break-even calculator to find your floor, then set your price above it.",
        "Keep the delivery estimate honest. A buyer who knows the wait in advance is less likely to open a case.",
        "Review the numbers monthly. Compare your calculator results with eBay's fee statements and your refund records. If real profit is lower, change the price or drop the product.",
      ],
    },
    {
      heading: "17. Frequently asked questions",
      paragraphs: [
        "Is AliExpress to eBay dropshipping allowed? eBay's policy does not allow listing an item, then buying it from another retailer or marketplace that ships it directly to your customer. AliExpress is a retail marketplace, so the usual method matches that wording. Read the policy for your own eBay site.",
        "Why do people still do it? It needs little money, and many courses teach it. Some sellers have also been lucky or have not yet been caught. We would not rely on luck.",
        "What happens if eBay finds a seller breaking the policy? eBay says it may remove listings, issue a warning, restrict activity or suspend the account.",
        "Can I use AliExpress to find products? You can use any catalogue for ideas. Then check sold results on eBay in your market and find a supplier whose arrangement fits eBay's rules.",
        "Is it allowed if I buy the stock first and ship it myself? eBay Australia's page permits dropshipping when you have pre-purchased the stock, and holding your own stock is ordinary selling. Check the current wording on your eBay site.",
        "How long should I tell buyers delivery will take? Use the real time from your own test order, and add a margin. eBay recommends a handling time of no more than 2 days, and shorter is better.",
        "Who pays when a parcel is lost? You do. eBay says you remain responsible for safe delivery within the time frame in your listing. Whether the supplier refunds you depends on that supplier, so do not assume it.",
        "Do eBay fees apply to refunded orders? Fee treatment on refunds depends on eBay's rules. Check your statement and eBay's help page rather than assuming.",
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
    { label: "eBay dropshipping policy (eBay.com)", url: "https://www.ebay.com/help/selling/posting-items/setting-postage-options/drop-shipping?id=4176", checkedAt: "2026-12-22" },
    { label: "eBay Australia dropshipping policy", url: "https://www.ebay.com.au/help/policies/selling-policies/drop-shipping-policy?id=4176", checkedAt: "2026-12-22" },
    { label: "eBay Australia third-party fulfilment policy", url: "https://www.ebay.com.au/help/policies/selling-policies/selling-practices-policy/thirdparty-fulfilment-policy?id=4718", checkedAt: "2026-12-22" },
    { label: "eBay.com selling fees", url: "https://www.ebay.com/help/selling/fees-credits-invoices/selling-fees?id=4822", checkedAt: "2026-12-22" },
    { label: "eBay Australia selling fees", url: "https://www.ebay.com.au/help/selling/fees-credits-invoices/selling-fees?id=4822", checkedAt: "2026-12-22" },
    { label: "eBay delivery date options for sellers", url: "https://www.ebay.com/help/selling/shipping-items/delivery-date-options-sellers?id=4086", checkedAt: "2026-12-22" },
  ],
  screenshotRequirements: [],
};
