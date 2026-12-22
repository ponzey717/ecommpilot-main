import type { GrowthGuide } from "@/content/growth-guides";

type Section = GrowthGuide["sections"][number];

// Extra long-form sections. Examples are plain arithmetic on eBay.com 13.6% + $0.40 per order ($0.30 up to $10).
export const soldExtra: Section[] = [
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
