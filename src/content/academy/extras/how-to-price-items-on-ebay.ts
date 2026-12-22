import type { GrowthGuide } from "@/content/growth-guides";

type Section = GrowthGuide["sections"][number];

// Extra long-form sections. Examples are plain arithmetic on eBay.com 13.6% + $0.40 per order ($0.30 up to $10).
export const priceExtra: Section[] = [
  {
    "heading": "Break-even by landed cost",
    "paragraphs": [
      "A quick reference helps when you source many products. The table shows the break-even price on eBay.com for different landed costs, using the fee rules above. Notice that break-even is always higher than cost by more than the fee rate alone suggests, because the fixed fee and the percentage both apply.",
      "Use it as a sanity check. If a competitor lists below the break-even for your cost, you cannot match them without losing money."
    ],
    "table": {
      "caption": "Break-even price and $5-profit price by landed cost (eBay.com, no buyer shipping)",
      "headers": [
        "Landed cost",
        "Break-even price",
        "Price for $5 profit"
      ],
      "rows": [
        [
          "$5",
          "$6.13",
          "$12.04"
        ],
        [
          "$10",
          "$12.04",
          "$17.82"
        ],
        [
          "$20",
          "$23.61",
          "$29.40"
        ],
        [
          "$40",
          "$46.76",
          "$52.55"
        ],
        [
          "$80",
          "$93.06",
          "$98.84"
        ]
      ]
    }
  },
  {
    "heading": "Test prices without guessing",
    "paragraphs": [
      "Once you have a floor and a target, you can test. Change one thing at a time and give each price enough time to show a result. A week is often too short for slow items and too long for fast ones, so judge by sales, not by the calendar.",
      "A simple test: list at your target price. If it does not sell in a reasonable time, lower the price in small steps, never below break-even plus a minimum profit. If it sells at once, you may be too cheap, so try a higher price on the next batch."
    ]
  },
  {
    "heading": "When to raise your price",
    "paragraphs": [
      "Sellers rarely raise prices, but it is often the right move. Raise when your cost goes up, when stock runs low, when sold prices rise, or when you add something that increases value, such as a bundle or better packaging.",
      "A small increase, such as one or two dollars, often goes unnoticed by buyers and adds directly to profit."
    ]
  },
  {
    "heading": "Pricing a bundle",
    "paragraphs": [
      "Bundles can help. Two items sold together share one per-order fee and one delivery, so the profit per item can be better than selling each alone. Add up both landed costs, then run break-even on the total.",
      "Price the bundle slightly below the sum of the single prices so buyers feel they are saving, but keep it above break-even with room for profit."
    ]
  }
];
