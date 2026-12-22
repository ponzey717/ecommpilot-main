import type { GrowthGuide } from "@/content/growth-guides";

type Section = GrowthGuide["sections"][number];

// Extra long-form sections. Examples are plain arithmetic on eBay.com 13.6% + $0.40 per order ($0.30 up to $10).
export const offerExtra: Section[] = [
  {
    "heading": "Offer limits for three products",
    "paragraphs": [
      "Different products need different limits. The table shows break-even and $5-profit offers for three items with different landed costs on eBay.com. Use it as a pattern: work out both numbers once, then set your auto-decline and auto-accept to match.",
      "Notice that the gap between break-even and the $5 target is about the same dollar amount for every product, but it is a much smaller share of the price on the expensive item. Expensive items leave more room to negotiate in percentage terms only if your margin is healthy."
    ],
    "table": {
      "caption": "Offer thresholds by landed cost (eBay.com, buyer pays no shipping)",
      "headers": [
        "Landed cost",
        "Break-even offer",
        "Offer for $5 profit"
      ],
      "rows": [
        [
          "$10",
          "$12.04",
          "$17.82"
        ],
        [
          "$25",
          "$29.40",
          "$35.19"
        ],
        [
          "$60",
          "$69.91",
          "$75.69"
        ]
      ]
    }
  },
  {
    "heading": "Three counteroffer messages that work",
    "paragraphs": [
      "Keep messages short, polite and specific. These are examples to adapt, not scripts to paste.",
      "When the offer is close: \"Thanks for your offer. I can do $44 and send it tomorrow.\"",
      "When the offer is low: \"Thank you for your interest. My lowest price on this item is $42. It is in new condition and ships within one business day.\"",
      "When you will not go lower: \"I appreciate the offer. This is my best price, and I have priced it fairly against recent sales.\""
    ]
  },
  {
    "heading": "Reading an offer, not just a number",
    "paragraphs": [
      "Not all offers are equal. A buyer who offers a sensible amount and writes a polite message is probably serious. A buyer who offers half the price with no message may be testing you. You do not have to counter every offer.",
      "A repeat buyer or an order that adds several items may deserve more flexibility. A one-off offer far below break-even does not. Your calculator gives the floor, and your judgment handles the rest."
    ]
  }
];
