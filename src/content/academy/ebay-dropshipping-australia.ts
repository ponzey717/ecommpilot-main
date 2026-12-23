import type { GrowthGuide } from "@/content/growth-guides";

// Policy and fee facts: eBay Australia help pages (dropshipping policy, third-party fulfilment policy, selling fees, Pro selling fees), checked 22 December 2026. Worked examples use an ASSUMED fee rate that is labelled as an assumption. Tax rules are not quoted; sellers are pointed to the ATO.
export const guide: GrowthGuide = {
  slug: "ebay-dropshipping-australia",
  title: "eBay Dropshipping Australia: Rules, Fees and GST",
  description: "eBay dropshipping Australia guide: what eBay.com.au allows, the free-selling threshold, Pro fees, GST on fees, local supplier checks and profit examples.",
  primaryKeyword: "ebay dropshipping australia",
  region: "Australia",
  status: "published",
  datePublished: "2027-01-03T06:00:00Z",
  dateModified: "2026-12-22",
  topic: "Start selling",
  readingMinutes: 22,
  lead: "To dropship on eBay Australia, you need a supply arrangement that fits eBay's rules, a clear view of the fees you pay in Australian dollars, and a plan for GST and delivery across a very large country. This guide covers what eBay.com.au says, how the free-selling threshold and Pro plans work, how to check a local supplier, and how to work out profit with GST in mind.",
  introSummary: "eBay Australia allows dropshipping when you have pre-purchased the stock and meet its third-party fulfilment conditions. Buying an item from another retailer or marketplace after a sale, to ship to your buyer, is not allowed. Australia-based sellers can sell free up to $25,000 in sales over 12 months. Above that, Pro fees apply, and fees are shown including 10% GST.",
  processFlowTitle: "How to start eBay dropshipping in Australia the safe way",
  processFlow: ["Read eBay.com.au's policy", "Set up as a seller", "Choose a local supplier", "Price with fees and GST", "List with honest delivery times", "Review fees at the threshold"],
  sections: [
    {
      heading: "1. What eBay dropshipping means for an Australian seller",
      paragraphs: [
        "Dropshipping is selling items that another business stores and ships for you. The buyer pays you on eBay. You pay your supplier. The supplier sends the item to the buyer. You keep the difference after fees and costs.",
        "In Australia, three things change the picture compared with advice written for the United States.",
        "First, eBay.com.au has its own wording of the dropshipping policy and its own fee pages in Australian dollars. Second, GST affects both eBay's fees and your own sales. Third, distance. Australia is large, and delivery times and postage costs vary a lot between a capital city and a remote town.",
        "Most online guides are written for American sellers and then lightly edited. This one starts from what eBay Australia's own pages say.",
        "Throughout, we say clearly what we could verify and what you must check yourself. We do not give tax advice. For tax, use the Australian Taxation Office and an accountant.",
      ],
    },
    {
      heading: "2. Is dropshipping allowed on eBay Australia?",
      paragraphs: [
        "Yes, with conditions. eBay Australia's dropshipping help page says dropshipping is permitted on eBay, provided you have pre-purchased the stock. It also says you must follow the third-party fulfilment policy.",
        "The same page says what is not allowed. You must not list an item on eBay, then buy it from another retailer or marketplace that ships it to your customer.",
        "It also says you remain responsible for safe delivery within the time frame in your listing, and for the buyer's overall satisfaction.",
        "eBay says it may remove listings, issue warnings, restrict activity or suspend accounts if sellers break the rules.",
      ],
      subsections: [
        {
          heading: "The third-party fulfilment policy in plain words",
          paragraphs: [
            "eBay Australia's third-party fulfilment policy lists conditions that must all be met. Here they are in simple terms.",
            "You pre-purchased or own the stock. You are clearly identified as the seller on all packing slips and invoices. The arrangement does not mislead or confuse the buyer about where the purchase came from, for example through branded packaging. You make sure the item is fulfilled safely within the terms of your listing. Your provider is contractually barred from using or sharing eBay order information, including buyer names and contact details, for anything other than fulfilling that order.",
            "The policy also forbids misrepresenting where your stock is located. And it says that listing an item then buying it from another retailer or marketplace to ship it directly to your customer is prohibited, including with presale listings.",
          ],
        },
        {
          heading: "What this means for your supplier choice",
          paragraphs: [
            "The pre-purchased stock condition is the key. It points toward three routes. You buy stock and hold it yourself. You buy stock that a partner stores and ships under your name. Or you work with a supplier under an arrangement that fits the policy and that you have checked with eBay's wording.",
            "A retail website or marketplace that you order from after each sale does not fit the wording. We say this as a reading of eBay's text. You should read the pages yourself, because eBay can change them.",
          ],
        },
      ],
    },
    {
      heading: "3. Fees on eBay Australia: what we verified",
      paragraphs: [
        "Fees decide whether your business makes money. Here is what eBay Australia's help pages said when we checked on 22 December 2026. All fees are in Australian dollars. They can change, so check the live pages before you decide.",
      ],
      subsections: [
        {
          heading: "Free selling up to a threshold",
          paragraphs: [
            "eBay Australia's selling fees page says it is free for Australia-based sellers with up to $25,000 in sales over the past 12 months to sell on eBay.com.au. Sales are totalled across all eBay sites, and they include postage and tax.",
            "Read that carefully. The threshold is on sales, not profit. And it counts postage and tax, so your total can reach $25,000 sooner than the item prices alone suggest.",
            "eBay's Pro fee page says Australia-based sellers who go over $25,000 in sales over the trailing 12 months are moved automatically to the Pro Starter plan.",
          ],
        },
        {
          heading: "Listing fees",
          paragraphs: [
            "The selling fees page lists 250,000 free listings per month. Excess listings cost $1.00 each, including GST. Optional upgrades have their own prices, such as $1.00 for listing in a second category and $2.20 for a subtitle.",
          ],
        },
        {
          heading: "Pro plans",
          paragraphs: [
            "The Pro selling fees page lists a monthly subscription for each plan. Pro Starter has no monthly fee. Pro Basic is $27.45 per month, Pro Featured is $82.45 and Pro Anchor is $604.95, all including GST.",
            "It lists a fixed order fee for all categories. That is $0.30 per order for Pro Starter, and $0.33 per order for Basic, Featured and Anchor, including GST.",
            "The final value fee depends on the category group and the plan. The page also says an extra percentage applies on the part of a sale over $4,000. The table on that page was hard for us to read on the day we checked, so we do not copy the percentages here. Open the page, find your category group, and use that number.",
          ],
        },
        {
          heading: "Other fees you may meet",
          paragraphs: [
            "The pages list an international sales fee, which applies when the buyer's delivery address is outside Australia. They list a seller currency conversion charge of 3.25% for Australia-registered sellers. They list a dispute fee of $24.20 including GST per dispute.",
            "They also list a performance fee of 5.5% including GST for Below Standard status or for a Very High item not as described return rate. It rises to 6.6% after four or more consecutive months.",
          ],
        },
        {
          heading: "GST on eBay's fees",
          paragraphs: [
            "The selling fees page says that if your registered address is in Australia, Australian GST of 10% is payable on eBay fees. Fees are shown including GST, unless you have provided an ABN and registered for tax-exempt status.",
            "In plain words, the fee you see may already include GST. Whether you can claim that GST back depends on your own tax situation. Ask your accountant, and enter the number your accountant tells you into your calculator.",
          ],
        },
      ],
    },
    {
      heading: "4. How to work out profit in Australian dollars",
      paragraphs: [
        "The formula is the same everywhere. Net profit is the buyer's total payment, minus landed supplier cost, minus eBay fees, minus ads and returns.",
        "Landed cost is the supplier's item price, plus supplier shipping, plus any tax that applies to you on that purchase. Add what you pay to post the item to the buyer if your supplier does not include delivery.",
        "For the examples below, we need a fee rate. We cannot tell you your rate, because it depends on your plan and your category. So we use an assumption and label it clearly.",
        "Assumption for the examples: a final value fee of 13.4% of the total sale plus a $0.30 order fee. We chose 13.4% because it appears on eBay's Australian fee pages, in the table for sellers outside Australia and in a Pro Starter worked example. Your own rate may be lower or higher. Replace it with the number for your category and plan.",
        "Also remember that for sellers under the free-selling threshold, the selling fee may be zero. We show that case too.",
      ],
    },
    {
      heading: "5. A worked example with an assumed fee rate",
      paragraphs: [
        "Take a made-up item. Your landed cost is $24.00. That is $18.00 for the item and $6.00 for delivery to the buyer. These numbers are invented for the example.",
        "You list at $40.00 with free postage. At the assumed 13.4%, the fee is $5.36. Add the $0.30 order fee. Total fees are $5.66.",
        "Net profit is $40.00 minus $24.00 minus $5.66. That is $10.34. The margin is 25.9%.",
        "The table shows other prices with the same cost and the same assumed rate.",
        "Look at the bottom row. At $30.00 you earn $1.68. That is 5.6%. One small cost rise or one return would wipe it out.",
      ],
      table: {
        caption: "Worked example: landed cost $24.00, assumed fee 13.4% + $0.30 per order (an assumption; use your own rate), free postage to the buyer, all amounts in AUD",
        headers: ["Selling price", "Assumed eBay fees", "Net profit", "Margin"],
        rows: [
          ["$30.00", "$4.32", "$1.68", "5.6%"],
          ["$35.00", "$4.99", "$6.01", "17.2%"],
          ["$40.00", "$5.66", "$10.34", "25.9%"],
          ["$45.00", "$6.33", "$14.67", "32.6%"],
        ],
      },
    },
    {
      heading: "6. The same example under the free-selling threshold",
      paragraphs: [
        "If you are an Australia-based seller under the $25,000 threshold, eBay's page says selling is free. In that case the eBay selling fee in the example is zero.",
        "At $40.00 with a $24.00 landed cost, profit is $16.00. That is a 40.0% margin. At $30.00 profit is $6.00, which is 20.0%.",
        "This looks wonderful, but think ahead. The free level is a starting ramp, not a permanent state. You will cross the threshold if you succeed. In this example, $25,000 of sales is 625 orders at $40.00 each.",
        "So price for the future. If you build your whole margin on a zero fee, your profit shrinks when fees start. A smarter approach is to test products at a price that still works with fees. Then the free period becomes extra cushion, not the foundation.",
        "Also check what counts toward the threshold. Sales are totalled across all eBay sites and include postage and tax. If you sell on other eBay sites, they count too.",
      ],
      table: {
        caption: "Same item, same landed cost of $24.00, with and without the assumed fee (AUD)",
        headers: ["Selling price", "Profit with no selling fee", "Profit with assumed 13.4% + $0.30"],
        rows: [
          ["$30.00", "$6.00", "$1.68"],
          ["$35.00", "$11.00", "$6.01"],
          ["$40.00", "$16.00", "$10.34"],
          ["$45.00", "$21.00", "$14.67"],
        ],
      },
    },
    {
      heading: "7. Would a Pro subscription save you money?",
      paragraphs: [
        "Pro plans charge a monthly fee but offer a lower rate in some category groups. Whether that pays depends on your volume.",
        "Here is a simple way to test it. Work out how many dollars you would save per order, then divide the monthly price by that number.",
        "Take Pro Basic at $27.45 per month, as listed on eBay's page. Suppose, as an assumption only, that the plan lowers your fee rate by 2 points on a $40.00 sale. That saves $0.80 per order. Divide $27.45 by $0.80 and you get 34.3. You would need about 35 orders in the month for the saving to match the subscription.",
        "The real figure depends on your category group and plan, and the fixed order fee also differs: $0.33 for Basic against $0.30 for Pro Starter. Use eBay's fee table for your category, not our assumption.",
        "If you sell far fewer orders than that, a subscription costs more than it saves. If you sell far more, it may pay off. Review the numbers every few months.",
      ],
    },
    {
      heading: "8. GST: what to think about",
      paragraphs: [
        "GST touches three places in your business. We explain the questions to ask. We do not give tax advice.",
        "First, eBay's fees. The selling fees page says Australian GST of 10% is payable on eBay fees for Australian-registered sellers, and fees are shown including GST unless you have provided an ABN and registered for tax-exempt status.",
        "Second, your supplier's invoice. A supplier may charge GST on your purchase. Whether you can claim it back depends on your registration.",
        "Third, your own sales. If your business must be registered for GST, part of what the buyer pays is GST that you pass on. The price you list and the profit you keep must be worked out with that in mind.",
        "Because these rules depend on you, check the Australian Taxation Office website and ask a registered tax agent or accountant. Ask them three things. Do I need an ABN? Do I need to register for GST? How should I record eBay fees and supplier purchases?",
        "Then put the answers into your calculator. Many Australian sellers get this wrong at the start, and it is worth a short meeting to get it right.",
      ],
    },
    {
      heading: "9. Choosing a supplier in Australia",
      paragraphs: [
        "A local supplier solves several problems at once. Parcels travel less. Delivery is faster. Returns are easier. Your buyer deals with a parcel from inside the country.",
        "The drawback is a higher unit price, and many Australian suppliers have minimum orders. That is the price of reliability.",
        "We do not name suppliers in this guide. We cannot verify them for you, and supplier details change. Instead, here is how to judge any supplier.",
      ],
      bullets: [
        "Is it a real business with a verifiable business number you can look up on a public register?",
        "Does it hold the stock in Australia, and can it show where?",
        "Does it offer trade pricing, not only retail prices?",
        "Will it dispatch single orders to your buyers under your name?",
        "Will the packing slip show your business, with no other shop's prices or branding?",
        "Does it supply tracking for every parcel?",
        "What is its dispatch time, and how fast is delivery to a capital city and to a regional town?",
        "How does it handle returns, and who pays for them?",
        "Will it put in writing that it uses buyer details only to fulfil your order?",
        "Does it update stock in a way you can rely on?",
      ],
      subsections: [
        {
          heading: "Ask for a sample and a test order",
          paragraphs: [
            "Order one item to your own address, using the same shipping option you will use for buyers. Record the order date, the dispatch date, the delivery date, the packaging and the quality. Do it again to a regional address if you can.",
            "A supplier that answers messages quickly, ships on time and packs well is worth more than one with a slightly lower price.",
          ],
        },
        {
          heading: "A note on overseas supply",
          paragraphs: [
            "Overseas suppliers may offer low prices. But your buyer's delivery time becomes long, your lost-parcel risk rises, and eBay's wording about pre-purchased stock applies. If you import stock to hold yourself, you also meet currency conversion, border costs and tax rules. Check these with your government's customs and tax pages before you rely on the margin.",
            "eBay's fee page lists a 3.25% seller currency conversion charge for Australia-registered sellers. Include it if you convert currency.",
          ],
        },
      ],
    },
    {
      heading: "10. Delivery across a large country",
      paragraphs: [
        "Australia has big distances between cities and remote areas with slower service. Buyers know this. They accept honest delivery estimates. They hate surprises.",
        "eBay's delivery date page, which we read on eBay.com, says handling time is measured in business days, and that eBay recommends no more than 2 days, with shorter being better. It says estimated delivery dates depend on your handling time, the services you offer, your past delivery performance, carrier performance, item location and the buyer's address.",
        "We could not confirm that every detail of that page matches eBay.com.au, so check the same help topic on eBay Australia. The principle holds anyway. Your estimate rests on your history, so a slow supplier damages it.",
        "Ask your supplier for typical delivery times to several places, not only the capital cities. Use the slow end of the range when you promise a date.",
        "Postage costs vary by size, weight and distance. Do not guess. Get the real cost from your supplier or carrier for a few sample addresses, then add it to your landed cost.",
      ],
      subsections: [
        {
          heading: "Free postage or buyer-paid postage",
          paragraphs: [
            "eBay's fee page says the percentage fee applies to the total sale amount, which includes postage. So moving cost between the price and the postage line does not change the fee.",
            "Many buyers like a single price with free postage. Others compare the item price first. Test both and watch your sold results. Our guide on free shipping or buyer-pays covers the choice.",
          ],
        },
      ],
    },
    {
      heading: "11. Setting up: what to sort before you list",
      paragraphs: [
        "Before your first listing, get the basics in place. Use eBay.com.au's own pages for exact steps, because screens change.",
        "Decide how you will sell: as an individual, or as a business. Fees and tax rules can differ. Ask an accountant.",
        "Set up your shipping and returns business policies. Know what you promise before you promise it.",
        "Check eBay's rules on prohibited and restricted items for the Australian site. Some items need approval or cannot be listed.",
        "Prepare a simple record system. Keep supplier invoices, tracking numbers, buyer messages and refunds.",
        "Think about consumer rights. Australian consumer law has rules about refunds and repairs that apply to sellers. We do not summarise them here. Read the consumer protection agency's guidance for businesses, and make sure your return policy does not promise less than the law requires.",
      ],
    },
    {
      heading: "12. Finding products that sell in Australia",
      paragraphs: [
        "Demand in Australia is not the same as demand in the United States. A product that sells well there may not sell here.",
        "Use eBay's Product Research tool in Seller Hub and select the Australian marketplace. eBay's help page says it gives access to the last three years of sales data and lets you filter from one day to three years.",
        "Look at sold results, not active listings. Active listings show what sellers hope to get. Sold results show what buyers paid.",
        "Open individual sold items. Check they match your product in model, size, colour, pack count and condition. Note the price range of valid matches and whether postage was free.",
        "Compare the sold price with your break-even price. If buyers pay less than you need, skip the item.",
        "Keep a note of where you found each fact, and the date. In a few months, check again.",
      ],
    },
    {
      heading: "13. Writing listings that build trust",
      paragraphs: [
        "Your listing is the only thing the buyer sees. Make it honest and clear.",
        "Write your own title and description. Use photos you have the right to use. Describe the item as you have checked it.",
        "State the delivery time honestly, including how long it may take to remote areas. A buyer who knows the wait at checkout rarely complains later.",
        "Do not claim stock is in Australia if it is not. eBay's third-party fulfilment policy says misrepresenting where your stock is located breaks the item location policy.",
        "Match your return policy to what you and your supplier can really do.",
      ],
    },
    {
      heading: "14. Returns, refunds and problems",
      paragraphs: [
        "Decide in advance how returns work. Who pays return postage? Where does the item go? Will your supplier refund you? Write down the answers.",
        "Remember the buyer deals with you only. If a parcel is damaged or late, the buyer expects you to fix it.",
        "Add a return allowance to your price. Suppose one order in twenty comes back and the item cannot be resold. With a $24.00 landed cost, that costs an average of $1.20 per order on cost alone. That is 5% of $24.00. In our $40.00 example, profit of $10.34 would fall to about $9.14. This is a simplified model, and it ignores fee treatment on refunds, which depends on eBay's rules.",
        "Our return cost calculator lets you test your own rate.",
      ],
    },
    {
      heading: "15. Postage cost by destination: why one price does not fit all",
      paragraphs: [
        "If you offer free postage, you pay the real cost for every parcel. In a country this size, that cost is not the same for every buyer.",
        "Suppose your supplier charges more to deliver to remote areas. If you set one free-postage price based on a cheap city delivery, you lose money on each remote order. If you base it on the most expensive area, your price is too high for most buyers.",
        "You have three simple options. You can average the cost across your likely buyers and accept small losses on some orders. You can charge postage and let buyers pay by distance. Or you can exclude certain areas where the cost is too high, using your shipping settings.",
        "Pick one on purpose. Ask your supplier for real delivery costs to a few typical places. Write them down. Then run the profit sum for the cheapest, the middle and the most expensive case.",
        "A made-up example: your item cost is $18.00. Delivery to a city costs $5.00, to a regional town $8.00 and to a remote area $12.00. Landed cost is $23.00, $26.00 or $30.00. At a $40.00 price with the assumed 13.4% + $0.30 fee ($5.66), profit is $11.34, $8.34 or $4.34. The same listing earns about two and a half times as much in one case as in the other.",
        "That gap is why you should know where your buyers are. After your first few dozen orders, look at where parcels went. Compare the real postage cost with what you assumed. Adjust your price or your shipping settings if the mix is different from your plan.",
        "Also keep an eye on parcel size. A product that fits a small satchel costs far less to post than one that needs a box. If you can choose between two similar products, the lighter one usually leaves more room for profit. Confirm the real rates with your carrier or supplier, and do not guess them.",
        "Finally, watch for changes in postage prices. Carriers adjust their rates from time to time. When that happens, re-run your profit sum for every listing, and raise prices where the margin has shrunk below your minimum.",
      ],
      table: {
        caption: "Same item and price, different delivery cost (assumed fee 13.4% + $0.30; invented costs; AUD)",
        headers: ["Delivery area", "Landed cost", "Profit at $40.00"],
        rows: [
          ["City", "$23.00", "$11.34"],
          ["Regional town", "$26.00", "$8.34"],
          ["Remote area", "$30.00", "$4.34"],
        ],
      },
    },
    {
      heading: "16. Holding a small batch of stock: an Australian example",
      paragraphs: [
        "Because eBay Australia's page asks for pre-purchased stock, many sellers buy small batches. Let us look at the cash side.",
        "Suppose you buy 20 units of an item at $18.00 each from a supplier. You spend $360.00 before a single sale. Suppose each unit costs $6.00 to post to a buyer.",
        "At a $40.00 price and the assumed fee, profit per unit is $40.00 minus $18.00 minus $6.00 minus $5.66. That is $10.34, as before. If all 20 sell, you make $206.80.",
        "But if only 12 sell in the first month, you have 8 units, or $144.00 of stock, still waiting, and you have so far made $124.08 of profit. Cash flow matters as much as margin.",
        "This is why you should buy a small first batch. Test demand with a few units, then reorder the winners. Let sold results guide you, not hope.",
        "Also plan for storage and packaging. Stock needs somewhere dry and safe. Packaging costs money, and you must include it in your numbers.",
      ],
    },
    {
      heading: "17. Records to keep for tax time",
      paragraphs: [
        "We cannot tell you what the Australian Taxation Office needs from you. Ask a registered tax agent. But good habits help whatever the answer is.",
      ],
      bullets: [
        "Keep every supplier invoice and receipt.",
        "Keep eBay's fee statements and sales reports.",
        "Record refunds and cancellations with the reason.",
        "Match tracking numbers to orders.",
        "Note your sales total against the $25,000 threshold so there are no surprises.",
        "Record stock you buy and stock you hold at the end of each month.",
        "Save messages with suppliers about prices, stock and data use.",
      ],
    },
    {
      heading: "18. Keeping your seller standing",
      paragraphs: [
        "Your seller level affects both your fees and your visibility. eBay's Australian fee pages list a performance fee of 5.5% including GST for Below Standard status or a Very High item not as described return rate. It rises to 6.6% after four or more consecutive months.",
        "On a $40.00 sale, 5.5% is $2.20. That is a large bite out of a $10.34 profit.",
        "The best protection is boring: accurate listings, honest delivery times, reliable suppliers and fast replies. Check your performance in Seller Hub regularly.",
        "Late dispatch and cancelled orders are the usual causes in dropshipping. Pause listings when stock is uncertain. Do not promise what your supplier cannot deliver.",
      ],
    },
    {
      heading: "19. Selling to buyers outside Australia",
      paragraphs: [
        "It is tempting to open your listings to overseas buyers. Check the costs first.",
        "eBay's page lists an international sales fee when the buyer's delivery address is outside Australia. The selling fees page shows 3% including GST. The Pro page shows 1.1% including GST. Which applies to you depends on your plan, so check your plan.",
        "Add customs rules, longer delivery, higher postage and more difficult returns. For many new sellers, domestic sales are the better place to learn.",
        "On a $40.00 sale, a 3% fee costs $1.20. A 1.1% fee costs $0.44. These are small next to postage and risk, but they come on top.",
      ],
    },
    {
      heading: "20. A 30-day start plan for an Australian seller",
      paragraphs: [
        "A careful first month beats a rushed one.",
      ],
      subsections: [
        {
          heading: "Week one: rules and money",
          paragraphs: [
            "Read eBay.com.au's dropshipping policy, the third-party fulfilment policy and the fee pages. Talk to an accountant about ABN, GST and records. Open Product Research.",
          ],
        },
        {
          heading: "Week two: products and suppliers",
          paragraphs: [
            "Shortlist ten products with sold evidence on the Australian site. Contact suppliers with the questions in section nine. Order samples.",
          ],
        },
        {
          heading: "Week three: numbers and first listings",
          paragraphs: [
            "Work out landed cost, break-even and profit for each product at your real fee rate. Drop the ones below your minimum. List three to five with honest delivery times.",
          ],
        },
        {
          heading: "Week four: review",
          paragraphs: [
            "Compare views, sales and fees with your calculator. Fix prices. Add listings slowly. Track total sales against the $25,000 threshold.",
          ],
        },
      ],
    },
    {
      heading: "21. Mistakes Australian sellers often make",
      paragraphs: [
        "Avoid these.",
      ],
      bullets: [
        "Copying a United States guide and assuming the fees and policy are the same.",
        "Ordering from a retail website after each sale and shipping to the buyer.",
        "Ignoring GST on fees and sales.",
        "Forgetting that postage and tax count toward the $25,000 threshold.",
        "Basing prices on a zero fee and then being surprised when fees start.",
        "Promising delivery dates that ignore regional addresses.",
        "Skipping a sample order.",
        "Listing before checking sold results on the Australian site.",
        "Not tracking the supplier price.",
        "Treating profit as certain before refunds and ads.",
      ],
    },
    {
      heading: "22. Frequently asked questions",
      paragraphs: [
        "Is dropshipping legal and allowed on eBay Australia? eBay Australia's page says dropshipping is permitted provided you have pre-purchased the stock and follow the third-party fulfilment policy. Buying from another retailer or marketplace after a sale and shipping to your customer is not allowed. For legal and tax questions, ask a professional.",
        "How much does it cost to sell on eBay Australia? eBay says it is free for Australia-based sellers with up to $25,000 in sales over the past 12 months. Above that, Pro plans and fees apply. Check eBay's current Pro fee page for your category.",
        "Do I pay GST on eBay fees? eBay's page says Australian GST of 10% is payable on eBay fees for sellers with an Australian registered address, and fees are shown including GST unless you have provided an ABN and registered for tax-exempt status. Ask your accountant how it affects you.",
        "Can I dropship from AliExpress to eBay Australia? Ordering from a retail marketplace after each sale and having it shipped to your buyer is what many sellers do, but eBay's policy words it as not allowed, and eBay Australia asks for pre-purchased stock. Ordering a small batch first, so you hold the stock, is the safer way. Read the current policy and decide for yourself.",
        "Do I need an ABN to sell on eBay Australia? That depends on how you sell and on your situation. Check the Australian Taxation Office and ask a registered tax agent.",
        "What is the Pro subscription? It is eBay's plan for sellers over the free threshold. The page lists Pro Starter with no monthly fee, and paid plans of $27.45, $82.45 and $604.95 per month including GST. It also lists a per-order fee.",
        "How long should delivery take in my listing? Use the real delivery times from your supplier, including regional areas, and add a margin. eBay recommends a handling time of no more than 2 days.",
        "How do I find products that sell in Australia? Use Product Research in Seller Hub on the Australian marketplace and check sold results, not active listings.",
      ],
    },
  ],
  tools: [
    { label: "eBay dropshipping profit calculator", href: "/free-tools/ebay-dropshipping-profit-calculator" },
    { label: "Break-even calculator", href: "/free-tools/ebay-break-even-calculator" },
    { label: "eBay fee calculator", href: "/free-tools/ebay-fee-calculator" },
    { label: "Return cost calculator", href: "/free-tools/ebay-return-cost-calculator" },
  ],
  sources: [
    { label: "eBay Australia dropshipping policy", url: "https://www.ebay.com.au/help/policies/selling-policies/drop-shipping-policy?id=4176", checkedAt: "2026-12-22" },
    { label: "eBay Australia third-party fulfilment policy", url: "https://www.ebay.com.au/help/policies/selling-policies/selling-practices-policy/thirdparty-fulfilment-policy?id=4718", checkedAt: "2026-12-22" },
    { label: "eBay Australia selling fees", url: "https://www.ebay.com.au/help/selling/fees-credits-invoices/selling-fees?id=4822", checkedAt: "2026-12-22" },
    { label: "eBay Australia Pro selling fees", url: "https://www.ebay.com.au/help/selling/fees-credits-invoices/pro-selling-fees?id=4809", checkedAt: "2026-12-22" },
    { label: "eBay delivery date options for sellers (eBay.com)", url: "https://www.ebay.com/help/selling/shipping-items/delivery-date-options-sellers?id=4086", checkedAt: "2026-12-22" },
    { label: "eBay Product Research", url: "https://www.ebay.com/help/selling/selling-tools/product-research?id=4853", checkedAt: "2026-12-22" },
  ],
  screenshotRequirements: [],
};
