import type { GrowthGuide } from "@/content/growth-guides";

type Section = GrowthGuide["sections"][number];

// Extra long-form sections. Examples are plain arithmetic on eBay.com 13.6% + $0.40 per order ($0.30 up to $10).
export const promoExtra: Section[] = [
  {
    "heading": "Two products, two answers",
    "paragraphs": [
      "The same ad rate can be sensible for one product and foolish for another. Compare two products that both sell at $40 on eBay.com.",
      "Product X cost $22 landed, so fees are $5.84 and profit is $12.16 before ads. Its break-even ad rate is 30.4%. A 5% ad costs $2.00 and leaves $10.16.",
      "Product Y cost $31 landed, so fees are $5.84 and profit is $3.16 before ads. Its break-even ad rate is only 7.9%. A 5% ad costs $2.00 and leaves $1.16, which is a margin of 2.9%.",
      "For Y, a normal ad rate takes most of the profit. Ads on Y make sense only if they bring many extra sales, which is a large bet on thin margin. X can carry an ad without much strain."
    ],
    "table": {
      "caption": "Same price, different margins ($40 sale, eBay.com)",
      "headers": [
        "Product",
        "Profit before ads",
        "Break-even ad rate",
        "Profit at 5% ad",
        "Margin at 5% ad"
      ],
      "rows": [
        [
          "X (landed $22)",
          "$12.16",
          "30.4%",
          "$10.16",
          "25.4%"
        ],
        [
          "Y (landed $31)",
          "$3.16",
          "7.9%",
          "$1.16",
          "2.9%"
        ]
      ]
    }
  },
  {
    "heading": "A four-week test plan",
    "paragraphs": [
      "You do not need special software to test ads. You need a plan and a notebook."
    ],
    "bullets": [
      "Week 0: record sales for each listing for the past four weeks as a baseline.",
      "Pick listings of similar price and demand. Promote half. Leave half unpromoted.",
      "Weeks 1 to 4: keep prices and photos the same. Change nothing else.",
      "At the end, compare sales, profit and ad fees for both groups.",
      "Keep ads only where extra profit after ad fees is clearly positive."
    ]
  },
  {
    "heading": "What to do when ads do not work",
    "paragraphs": [
      "If you see no extra sales, stop the ad on that listing and look at the basics. Is the title clear? Are the photos sharp? Is the price in line with sold items? Is delivery competitive? Fixing these costs nothing and often works better than paying for position.",
      "If you do see extra sales but profit falls, your ad rate is too high for the margin. Lower it in small steps until profit per sale and sales volume are both acceptable."
    ]
  }
];
