import type { GrowthGuide } from "@/content/growth-guides";

type Section = GrowthGuide["sections"][number];

// Extra long-form sections, inserted before the final FAQ. Examples are plain arithmetic on eBay.com 13.6% + $0.40 per order ($0.30 up to $10).
export const priceExtra: Section[] = [
  {
    "heading": "10. Free shipping and your margin",
    "paragraphs": [
      "The fee applies to the total the buyer pays, including shipping you charge. That changes margin in two ways. First, charged shipping raises revenue and the fee base. Second, free shipping lowers the money you collect while your delivery cost stays the same.",
      "Example: landed item cost $15, delivery cost to you $6. Option A: price $30 plus $6 shipping charged. Total $36, fees $5.30, profit $9.70, margin 27.0%. Option B: price $30 with free shipping. Total $30, fees $4.48, profit $4.52, margin 15.1%.",
      "Notice that margin is measured against what the buyer pays. When shipping is charged, the denominator is bigger. Compare options by dollar profit as well as percentage. Our shipping profit calculator runs both cases side by side."
    ]
  },
  {
    "heading": "11. Ads, returns and tax: what to add to the formula",
    "paragraphs": [
      "The basic formulas leave out three things that change margin. Add them once you have the basics."
    ],
    "subsections": [
      {
        "heading": "Ad rate",
        "paragraphs": [
          "If you use Promoted Listings, the ad fee is another percentage of the sale. The target-margin formula just subtracts it too: price = (cost + fixed fee) ÷ (1 − fee rate − ad rate − margin). We do not know your ad rate, so here is an illustration with an assumed 5% ad rate. For a $22 cost and a 20% margin, price = 22.40 ÷ (1 − 0.136 − 0.05 − 0.20) = 22.40 ÷ 0.614 = $36.48, against $33.73 without ads. The ad rate you pay is shown in your Promoted Listings campaign, and ads only apply to sales that come through them."
        ]
      },
      {
        "heading": "Returns",
        "paragraphs": [
          "A return can cost you the item, the delivery and the fee you cannot recover. Use your own return rate. As an illustration only: if one order in twenty is lost completely and your landed cost is $22, the average cost per order is 0.05 × 22 = $1.10. Profit on a $40 sale falls from $12.16 to about $11.06. Our return cost calculator models this properly."
        ]
      },
      {
        "heading": "Sales tax",
        "paragraphs": [
          "eBay's page says the total sale amount, which the final value fee is calculated on, includes sales tax. A calculator that ignores tax can understate your fees slightly. Check your own sold-order fee detail in Seller Hub to see the fee eBay actually charged."
        ]
      }
    ]
  },
  {
    "heading": "12. Build your own margin sheet",
    "paragraphs": [
      "A simple spreadsheet keeps your numbers in one place. Put these labels in column A and your values in column B. We write the formulas in plain words so you can copy them into Excel or Google Sheets."
    ],
    "bullets": [
      "B1 Landed cost: type the number.",
      "B2 Fee rate: 0.136 (change it if your category differs).",
      "B3 Fixed fee: 0.40 (use 0.30 if the order is $10 or less).",
      "B4 Target margin: for example 0.25.",
      "B5 Break-even price: =(B1+B3)/(1-B2)",
      "B6 Target price: =(B1+B3)/(1-B2-B4)",
      "B7 Profit at target price: =B6-B1-(B6*B2+B3)",
      "B8 Check margin: =B7/B6 (it should equal B4)."
    ],
    "subsections": [
      {
        "heading": "Keep it honest",
        "paragraphs": [
          "Update column B whenever your supplier price, delivery cost or fee changes. Add a column for the date you last checked each cost. A price built on last quarter's cost is the most common reason margins slip without anyone noticing."
        ]
      }
    ]
  },
  {
    "heading": "13. How to choose a target margin",
    "paragraphs": [
      "No official figure exists for a good eBay margin. eBay does not publish one, and any number you read online is somebody's opinion. Your target should come from your own situation."
    ],
    "bullets": [
      "Return rate: higher returns need a higher margin.",
      "Order value: low-priced items need a higher percentage to be worth the work.",
      "Volume: a seller with many orders can accept less per order.",
      "Ads: if you rely on Promoted Listings, build the ad rate into the target.",
      "Time: count the minutes each order takes and what your time is worth.",
      "Cash tied up: slow-moving stock needs more margin to justify waiting."
    ],
    "subsections": [
      {
        "heading": "A simple way to decide",
        "paragraphs": [
          "Start with the dollar profit per order that makes the work worthwhile. Convert it to a margin using your typical price. If you want at least $5 on a $30 item, that is a margin of about 17%. If you want $5 on a $12 item, you need about 42%. This is why cheap items are harder than they look."
        ]
      }
    ]
  },
  {
    "heading": "14. Margin mistakes to avoid",
    "paragraphs": [
      "These errors turn a healthy-looking sheet into a loss."
    ],
    "bullets": [
      "Calling markup 'margin'. They differ, and the gap grows as cost rises.",
      "Leaving out the fixed per-order fee.",
      "Forgetting that the fee applies to shipping you charge.",
      "Using list price instead of the price buyers actually paid.",
      "Counting free shipping as zero cost.",
      "Using an old supplier price.",
      "Setting one margin for every product.",
      "Ignoring returns and ad spend.",
      "Pricing at break-even to 'win the sale' and then paying for ads on top."
    ]
  },
  {
    "heading": "15. How to check sold prices against your margin",
    "paragraphs": [
      "A margin target is only useful if buyers will pay the price it demands. Search eBay for the exact item, filter to sold items and read the middle of the price range. Compare like with like: same condition, pack size and delivery terms.",
      "Then run three checks. One: is the median sold price above your break-even? If not, stop. Two: at the median sold price, what margin do you get? If it meets your target, you have a viable product. Three: is your target-margin price inside the range buyers pay? If it sits above the top of the range, you will struggle to sell unless you offer something special.",
      "If the item fails, you have three choices: find a cheaper source, improve the offer, for example with a bundle or faster delivery, or pick another product. Do not lower your margin target just to make one product fit."
    ]
  },
  {
    "heading": "16. Three products, three different margin problems",
    "paragraphs": [
      "Numbers make this clearer. Here are three imaginary items, each sold on eBay.com at the typical fee. They are examples, not market data."
    ],
    "subsections": [
      {
        "heading": "The low-cost item",
        "paragraphs": [
          "Landed cost $5, price $8. Fees are $1.39, profit is $1.61, margin 20.1%. A margin near 20% looks acceptable, but the profit is under two dollars. One return wipes out the profit from several sales. Low-cost items work only in volume or in multi-item orders."
        ]
      },
      {
        "heading": "The mid-range item",
        "paragraphs": [
          "Landed cost $25, price $45. Fees are $6.52, profit is $13.48, margin 30.0%. This is a comfortable zone. There is room for a 10% discount: at $40.50 profit is still $9.59, a margin of 23.7%."
        ]
      },
      {
        "heading": "The high-cost item",
        "paragraphs": [
          "Landed cost $200, price $260. Fees are $35.76, profit is $24.24, margin 9.3%. The profit is $24.24, yet the margin is thin, and $200 of cash is tied up in one item. A single return could cost more than several sales earn. Expensive items need a close look at return risk and at how fast they sell."
        ]
      }
    ]
  },
  {
    "heading": "17. Orders with more than one item",
    "paragraphs": [
      "eBay's order fee applies per order, not per item. When a buyer takes two items in one order, you pay the fixed fee once. That helps your margin slightly.",
      "Example: two items, each priced $20 with a landed cost of $11. Sold separately, fees are 2 × $3.12 = $6.24 and profit is $11.76. Sold in one $40 order, fees are $5.84 and profit is $12.16. The saving is just the second $0.40 fixed fee. It is small, but it is real. Offering a small discount for buying two can still pay if it raises order size.",
      "Check your own order fee detail to confirm how eBay applies it to your sales."
    ]
  },
  {
    "heading": "18. A short decision process",
    "paragraphs": [
      "When you meet a new product, run this routine. It takes about five minutes once you have the numbers."
    ],
    "bullets": [
      "Step 1: write the landed cost with every cost included.",
      "Step 2: compute break-even with the formula or the break-even calculator.",
      "Step 3: find the middle sold price for the exact item.",
      "Step 4: compute the margin at that price. Compare it with your target.",
      "Step 5: if it falls short, find the maximum cost you could pay and see whether a supplier can meet it.",
      "Step 6: set your lowest acceptable offer and write it down.",
      "Step 7: record the date, so you know when to recheck."
    ],
    "subsections": [
      {
        "heading": "When to say no",
        "paragraphs": [
          "Say no when the median sold price is at or below break-even, when your margin at the sold price is under your target and you cannot lower cost, or when your delivery estimate is unreliable. A skipped product costs nothing. A bad product costs stock, time and seller metrics."
        ]
      }
    ]
  },
  {
    "heading": "19. How to use our tools with this guide",
    "paragraphs": [
      "The break-even calculator finds your floor. Enter your costs and fee rate. It returns the lowest price that covers them. Use it first.",
      "The profit calculator shows profit, margin and return on cost for a price you choose. Use it to test the target price from the formulas above.",
      "The Best Offer calculator turns your target profit into a lowest acceptable offer. The fee calculator shows what eBay will take from an order. Each tool uses the rates you type in, so enter the fee rate and fixed fee that apply to your category and market. The results are estimates. Your eBay order and payout reports are the final word."
    ]
  },
  {
    "heading": "20. Review your margins on a schedule",
    "paragraphs": [
      "Margins drift. Supplier prices move, delivery costs change and eBay can update its fees. Once a month, sort your listings by margin and look at the bottom ten. Fix, reprice or end each one.",
      "Also check your best sellers. A product that sells well at a thin margin is a risk, because a small cost rise can turn it into a loss. Keep a column for the date each cost was last checked and update the oldest first."
    ]
  },
  {
    "heading": "21. A full walk-through: from supplier quote to listed price",
    "paragraphs": [
      "Here is the whole method on one imaginary product. The supplier price is $14.50 and delivery to you or the buyer is $3.50. Packing costs $0.50. We buy and sell in the same currency and claim no tax back.",
      "Step 1. Landed cost = 14.50 + 3.50 + 0.50 = $18.50.",
      "Step 2. Break-even = (18.50 + 0.40) ÷ 0.864 = $21.88.",
      "Step 3. We check sold prices and find that comparable items mostly sold between $29 and $35. The middle is about $32. This is an assumption for the example, not real data.",
      "Step 4. At $32 the fee is $4.75, profit is $8.75 and margin is 27.3%. Our target is 30%, so this item falls short.",
      "Step 5. The price for a 30% margin is (18.50 + 0.40) ÷ (1 − 0.136 − 0.30) = $33.51. That is inside the sold range but above the middle, so we would need an edge, such as faster delivery or a better listing.",
      "Step 6. Another option is to cut cost. The maximum landed cost for a 30% margin at $32 is 32 × 0.564 − 0.40 = $17.65. We would ask the supplier for a better price or look for a cheaper delivery option.",
      "Step 7. Set the lowest acceptable offer. For a 15% minimum margin, the price is (18.90) ÷ 0.714 = $26.47. Offers below this are declined.",
      "The result is a clear decision. List at a price inside the sold range only if we accept a lower margin, improve the offer, or lower the cost. Without the numbers, we would have listed at $32 and thought we were doing fine."
    ]
  }
];
