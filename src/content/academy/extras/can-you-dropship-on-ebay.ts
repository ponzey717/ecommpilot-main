import type { GrowthGuide } from "@/content/growth-guides";

type Section = GrowthGuide["sections"][number];

// Extra long-form sections, inserted before the final FAQ. Examples are plain arithmetic on eBay.com 13.6% + $0.40 per order ($0.30 up to $10).
export const dropExtra: Section[] = [
  {
    "heading": "11. When the supplier runs out of stock",
    "paragraphs": [
      "This is the main operational risk. If you cannot fulfil an order, you must cancel it, and cancellations can hurt your seller performance. Look at your seller standards in Seller Hub to see how eBay measures this for your account, because the rules can change.",
      "Reduce the risk in three ways. Check stock on your best sellers on a schedule. Pause a listing when stock is uncertain. Keep a standby supplier for your top products. Record the supplier price on the day you list and recheck break-even when it changes."
    ]
  },
  {
    "heading": "12. Returns, refunds and disputes",
    "paragraphs": [
      "Decide before the first sale how returns will work. Who pays return shipping? Where does the returned item go? Will the supplier refund you, and how fast? Write down the answers and set your returns policy to match.",
      "In dropshipping a return can be worse than in normal selling, because the item may travel to a distant warehouse that does not want it back. Some sellers refund the buyer without a return and absorb the cost. If you do, put that cost into your margin. Use our return cost calculator to see how much a given return rate takes from your profit.",
      "If a buyer opens a case, answer on time, stay factual and use your records. Tracking, supplier messages and photos are your evidence."
    ]
  },
  {
    "heading": "13. How much can you earn? A simple monthly model",
    "paragraphs": [
      "Nobody can promise earnings, and we do not have data on yours. But you can build a model from your own numbers. Use these steps.",
      "Take a product with $12.16 profit per order, from the example above. Suppose you sell 20 of them in a month. That is 20 × 12.16 = $243.20 before ads and returns. If returns cost $1.10 per order on average, subtract $22 and the month is about $221.20. Suppose instead the price is $30, with profit of $3.52. The same 20 orders give $70.40.",
      "These are not predictions of sales. They show how much a price decision matters. Test with a small number of products, track real results and only then scale."
    ]
  },
  {
    "heading": "14. Dropshipping versus holding your own stock",
    "paragraphs": [
      "Dropshipping is easy to start but harder to control. Holding stock costs money up front but gives you speed and quality control. The table compares the two on the points that matter."
    ],
    "table": {
      "caption": "Dropshipping or your own stock",
      "headers": [
        "Point",
        "Dropshipping",
        "Own stock"
      ],
      "rows": [
        [
          "Upfront cost",
          "Low",
          "Higher"
        ],
        [
          "Delivery speed",
          "Depends on supplier",
          "You control it"
        ],
        [
          "Quality check",
          "Only by sample",
          "Check every item"
        ],
        [
          "Stock risk",
          "Supplier can run out",
          "You can run out too, but you can see it"
        ],
        [
          "Returns",
          "Complex",
          "Simple, the item comes to you"
        ],
        [
          "Margin",
          "Often thinner",
          "Often better with trade pricing"
        ]
      ]
    },
    "subsections": [
      {
        "heading": "A middle path",
        "paragraphs": [
          "Many sellers start with a few dropshipped products, find the best sellers, and then buy small amounts of stock for those. The best sellers get faster delivery, and the slow ones stay low risk."
        ]
      }
    ]
  },
  {
    "heading": "15. A 30-day starter plan",
    "paragraphs": [
      "A plan keeps the first month small and safe."
    ],
    "bullets": [
      "Week 1: read eBay's dropshipping policy, set up your account and Seller Hub, and choose five products using sold data.",
      "Week 2: contact suppliers, ask the questions above and order samples for your top two products.",
      "Week 3: price the products with fees, write honest listings and publish a small number.",
      "Week 4: handle the first orders with your routine, record every problem and recalculate your margins from real results.",
      "After day 30: drop products that fail, and look again at those that work."
    ]
  },
  {
    "heading": "16. Common mistakes",
    "paragraphs": [
      "These errors appear again and again."
    ],
    "bullets": [
      "Listing a product with no sold history.",
      "Pricing from competitors without checking cost.",
      "Ignoring the fee on shipping you charge.",
      "Copying photos and text from other sellers.",
      "Promising delivery times you have not tested.",
      "Using one supplier for everything.",
      "Not checking stock before ordering.",
      "Skipping a sample order.",
      "Forgetting returns in the margin.",
      "Treating the eBay policy as optional."
    ]
  },
  {
    "heading": "17. Why sellers dropship, and what it really costs",
    "paragraphs": [
      "Dropshipping appeals for good reasons. You do not buy stock up front. You can test many products without a spare room full of boxes. You can start with a small budget.",
      "The costs show up later. Margins are usually thinner than when you buy in bulk. You depend on someone else for stock, quality and speed. You cannot inspect the item before it ships. And you carry the blame when things go wrong, because the buyer only sees your name.",
      "So the real question is not whether dropshipping works. It is whether a given product, at a given price, from a given supplier, leaves you enough profit after the problems. This guide helps you answer that one product at a time."
    ],
    "bullets": [
      "Good: low start-up cost, wide product choice, easy testing.",
      "Bad: thin margins, no quality control, stock and price changes you do not control.",
      "Ugly: you are responsible for delivery time and buyer satisfaction even when you did nothing wrong."
    ]
  },
  {
    "heading": "18. What a sale looks like from start to finish",
    "paragraphs": [
      "A walk through one order helps you see where time and money go. This is an imagined example with round numbers.",
      "Day 0: a buyer pays $40 for your listing. You see the order in Seller Hub. Day 0, same day: you check your supplier has stock, place the order with the buyer's address and pay the supplier $22 including delivery. Day 1: the supplier confirms dispatch and sends you a tracking number. You add it to the eBay order. Days 2 to 9: the parcel travels. You watch the tracking and answer any buyer question. Day 10: the buyer receives the parcel. Later: eBay pays out the sale, less fees, and the order closes.",
      "Your result on that order, using the eBay.com fee: $40.00 minus $22.00 minus $5.84 equals $12.16. If the buyer had asked for a return, you would also have return shipping, a refund and a supplier dispute to deal with.",
      "Notice that the supplier is paid on day 0 and your payout comes later. Watch your cash. A run of orders can need more supplier money than you have received from eBay."
    ]
  },
  {
    "heading": "19. Types of supplier, and what to check in each",
    "paragraphs": [
      "Not every supplier is the same. Knowing the type helps you judge risk."
    ],
    "subsections": [
      {
        "heading": "Manufacturers",
        "paragraphs": [
          "They make the product. They offer the lowest prices and often have minimum orders. They are less likely to send single orders to your buyers, so ask first."
        ]
      },
      {
        "heading": "Wholesalers and distributors",
        "paragraphs": [
          "They buy in bulk and sell to businesses. Many offer a dropshipping service. They usually have trade accounts, price lists and stock feeds. This is the type eBay's policy points to."
        ]
      },
      {
        "heading": "Retail marketplaces",
        "paragraphs": [
          "These are shops open to everyone. Their sellers may be wholesalers in practice, but the platform is a retail site. eBay's policy says buying from another retailer or marketplace after a sale is not allowed. Treat them with care and decide for yourself how you can show that your source is a wholesale supplier."
        ]
      }
    ],
    "table": {
      "caption": "A simple supplier scorecard. Score each line 1 (poor) to 5 (strong)",
      "headers": [
        "Check",
        "What good looks like"
      ],
      "rows": [
        [
          "Identity",
          "Registered business with clear contact details"
        ],
        [
          "Trade terms",
          "Written prices, minimums and payment terms"
        ],
        [
          "Stock",
          "Stock levels you can see and a way to check them"
        ],
        [
          "Dispatch",
          "Stated dispatch time that held in your sample order"
        ],
        [
          "Packaging",
          "Plain, protective, no other shop's branding"
        ],
        [
          "Returns",
          "A written returns process and refund time"
        ],
        [
          "Support",
          "A real person who answers within a day"
        ]
      ]
    }
  },
  {
    "heading": "20. Plan your delivery promise with a buffer",
    "paragraphs": [
      "eBay holds you to the time frame in your listing. Your supplier's time is not the same as the time you should promise. Add a buffer.",
      "Suppose your sample order took 9 days from payment to arrival. You ordered it on a quiet day. Real orders will include slow days, weekends and holidays. If you promise 9 days, half your orders could be late. Adding a few days of cover gives you room. Choose the buffer from your own test orders, not from a guess.",
      "Test more than one order. Three sample orders on different days show the spread, not just one result. Use the slowest as a guide, and then add a margin for safety. Late parcels create messages, cases and refunds, all of which cost more than a slightly longer promise.",
      "Remember too that a longer promised time can lower your sales. You are trading conversion for safety. A seller who is sometimes late loses more than a seller who is always on time and slightly slower."
    ]
  },
  {
    "heading": "21. Tracking and proof of delivery",
    "paragraphs": [
      "Tracking protects you. When a buyer says an item never arrived, tracking is your evidence. Ask suppliers for tracking on every order and add it to the eBay order as soon as you have it.",
      "Keep a simple record for each order: eBay order number, supplier order number, tracking number, dates and any messages. If a supplier cannot give tracking for a product, think twice about selling it.",
      "Check your tracking regularly. A parcel that stops moving for several days needs action before the buyer asks."
    ]
  },
  {
    "heading": "22. Items to avoid when you start",
    "paragraphs": [
      "Some products add risk you do not need in the first months."
    ],
    "bullets": [
      "Branded goods you have no right to sell.",
      "Fragile items that break in transit.",
      "Items with many sizes and colours.",
      "Products with safety or legal rules, such as electrical or child products.",
      "Heavy or bulky items that cost a lot to post.",
      "Anything on eBay's list of prohibited or restricted items. Check eBay's current list for your market.",
      "Items where you cannot confirm the supplier's stock."
    ],
    "subsections": [
      {
        "heading": "Start with simple",
        "paragraphs": [
          "A small, light, non-fragile product with one or two options and steady recent sales is the easiest to dropship. Prove your process on those first. Add harder products when your routine is solid."
        ]
      }
    ]
  },
  {
    "heading": "23. Tools and automation: use with care",
    "paragraphs": [
      "Tools can help with research, pricing and order handling. A research tool shows sold history. A calculator tells you your margin. Some software passes orders to suppliers. Others update stock.",
      "Automation saves time but can also repeat mistakes at speed. If a price feed is wrong, it can reprice hundreds of listings wrongly. If a stock feed fails, you can oversell. Test any tool on a few products first, check its results by hand, and read the terms of both the tool and any supplier site you connect.",
      "Whatever tool you use, you stay responsible to the buyer and to eBay. Do not use a tool to break the policy faster."
    ]
  },
  {
    "heading": "24. Tax and paperwork",
    "paragraphs": [
      "Tax rules depend on where you live, where you sell and what you sell. We cannot cover them all. Keep records of every supplier invoice, every eBay order and every payout. Ask whether you can claim back any purchase tax. eBay's fee page says the final value fee is calculated on the total sale amount, which includes sales tax, so your fees can be a little higher than a simple price-based sum.",
      "Speak to an accountant for your own situation. Records kept from day one make that conversation short and cheap."
    ]
  },
  {
    "heading": "25. Numbers to track every week",
    "paragraphs": [
      "Once orders start, a few numbers tell you if the business is healthy. Write them down weekly."
    ],
    "bullets": [
      "Orders and net profit per order.",
      "Margin by product.",
      "Late deliveries and cancellations.",
      "Returns and refunds, with the reason for each.",
      "Buyer messages and cases.",
      "Supplier price changes.",
      "Cash paid to suppliers against payouts received."
    ],
    "subsections": [
      {
        "heading": "What to do with the numbers",
        "paragraphs": [
          "Drop products with repeated late deliveries or returns, even if the margin looks good on paper. Reprice products whose supplier cost has moved. Add more of the products that sell steadily with few problems. Put one change at a time into the business, so you can see what caused each result."
        ]
      }
    ]
  },
  {
    "heading": "26. Free shipping or buyer pays: the dropshipping sums",
    "paragraphs": [
      "Many dropshipped items carry supplier delivery in the price. You can show it as free shipping or charge it separately. The fee applies to the total either way, so the profit is the same if the total is the same.",
      "Example: supplier price $16, supplier delivery $6. Option A: list at $34 and charge $6 shipping. Total $40, fees $5.84, profit $12.16. Option B: list at $40 with free shipping. Same total, same profit. Option C: list at $34 with free shipping. Total $34, fees $5.02, profit $6.98. Never offer free shipping without raising the item price, because the delivery cost does not go away.",
      "See our guide to free shipping on eBay for how buyers see each option, and use the shipping profit calculator to compare them for your own item."
    ]
  },
  {
    "heading": "27. Three products compared",
    "paragraphs": [
      "Here is how the process helps you decide. These are imagined products with round numbers, not market data. The sold price is the assumed middle of recent sold prices."
    ],
    "table": {
      "caption": "Which product passes? Landed cost vs assumed sold price (eBay.com, no ads)",
      "headers": [
        "Product",
        "Landed cost",
        "Assumed sold price",
        "Break-even",
        "Profit at sold price",
        "Margin"
      ],
      "rows": [
        [
          "A",
          "$22.00",
          "$40.00",
          "$25.93",
          "$12.16",
          "30.4%"
        ],
        [
          "B",
          "$22.00",
          "$28.00",
          "$25.93",
          "$1.79",
          "6.4%"
        ],
        [
          "C",
          "$9.00",
          "$15.00",
          "$10.88",
          "$3.56",
          "23.7%"
        ]
      ]
    },
    "subsections": [
      {
        "heading": "How to read the table",
        "paragraphs": [
          "Product A has comfortable room. Product B has a break-even of $25.93, so the assumed sold price leaves only $1.79 per order, and one return erases several sales. Product C is cheap, and its profit of $3.56 per order is small, though the margin looks good at 23.7%. Decide whether the profit per order, not just the margin, repays the work."
        ]
      }
    ]
  },
  {
    "heading": "28. Messages to buyers: short templates",
    "paragraphs": [
      "Good communication prevents many cases. Keep three short messages ready and adapt them. They are written in plain words on purpose.",
      "When you dispatch: Thank you for your order. It has been dispatched and the tracking number is on your order page. Delivery should take about the time shown in the listing. Tell me if you have any question.",
      "When a delivery is late: I am sorry that your parcel has not arrived. I have checked the tracking and contacted the supplier. I will update you by a stated date. If it does not arrive, I will refund you.",
      "When an item is out of stock: I am very sorry. The item is no longer available and I must cancel your order. Your payment will be refunded in full. I am sorry for the trouble.",
      "Honest, quick and polite messages keep buyers on your side. Never blame the supplier in the message. The buyer bought from you."
    ]
  },
  {
    "heading": "29. Your seller standards come first",
    "paragraphs": [
      "eBay measures seller performance, and cancellations, late delivery and cases can all affect it. We do not quote the thresholds here, because they change and differ by market. Open the seller standards page in Seller Hub for the current rules for your account.",
      "Dropshippers are exposed to these measures more than most, because they depend on someone else for stock and speed. If your numbers slip, stop adding listings and fix the cause. More sales on a broken process only make the numbers worse."
    ]
  },
  {
    "heading": "30. Test a product before you scale it",
    "paragraphs": [
      "Do not list fifty products on day one. List a few, learn from the first orders and then grow.",
      "Set a rule before you start. For example: after ten orders of a product, keep it only if every order shipped within your promised time, returns were low, and margin held at your target. Write the rule down and keep to it. A rule made after the fact tends to bend toward what you hope.",
      "Use real figures from the test. If the first ten orders at $40 with a $22 cost produced $121.60 before returns, check what actually reached your account. If the real number is lower, find the cause. It might be a supplier price rise, an ad fee, a return or a fee you left out."
    ]
  },
  {
    "heading": "31. Handling offers on dropshipped items",
    "paragraphs": [
      "Best Offer can help you sell, but every accepted offer cuts your profit. Compute your lowest acceptable price before you turn offers on.",
      "On a $22 landed cost, the price for a 15% margin is 22.40 ÷ (1 − 0.136 − 0.15) = $31.37. Set auto-decline below that. Anything that meets it is a sale you can accept without checking. Our Best Offer calculator does the sum for you.",
      "Do not accept an offer just to avoid a quiet day. A sale at break-even uses your time and risks a return for no profit."
    ]
  },
  {
    "heading": "32. What buyers expect, and how to meet it",
    "paragraphs": [
      "Buyers on eBay do not care whether you hold stock. They care that the item matches the listing, arrives on time and can be returned if it is wrong. Meet those three and most of the work is done.",
      "Match the listing: describe size, colour, material and contents exactly as the supplier lists them, and check against your sample. Arrive on time: promise what you tested. Handle returns calmly: reply fast, follow your policy, and learn from each one.",
      "Each return is a clue. If many buyers say the colour is wrong, fix the photos or drop the item. If many say it arrived late, change the delivery promise or the supplier."
    ]
  },
  {
    "heading": "33. A pre-launch checklist",
    "paragraphs": [
      "Before you publish a dropshipped listing, go through this list."
    ],
    "bullets": [
      "I have read eBay's current dropshipping policy.",
      "My supplier is a wholesaler, or I own the item.",
      "I have tested the product myself.",
      "My break-even price is below the sold price range.",
      "My delivery time is honest and tested.",
      "I know how returns will work.",
      "I have a plan to check stock and a standby supplier.",
      "My photos and text are my own."
    ]
  }
];
