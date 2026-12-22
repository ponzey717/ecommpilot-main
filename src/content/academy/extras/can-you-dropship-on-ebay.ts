import type { GrowthGuide } from "@/content/growth-guides";

type Section = GrowthGuide["sections"][number];

// Extra long-form sections. Examples are plain arithmetic on eBay.com 13.6% + $0.40 per order ($0.30 up to $10).
export const dropExtra: Section[] = [
  {
    "heading": "Questions to ask a supplier",
    "paragraphs": [
      "A short list of questions will tell you most of what you need. Ask them in writing so you have a record."
    ],
    "bullets": [
      "Are you a manufacturer or wholesaler, and do you hold the stock?",
      "What is the minimum order, and what is trade pricing?",
      "How long does dispatch take, and to which countries?",
      "How is stock updated, and how often?",
      "What is your returns process, and who pays return shipping?",
      "Do you ship with neutral packaging?",
      "Who do I contact when an order goes wrong?"
    ]
  },
  {
    "heading": "Run a sample-order test",
    "paragraphs": [
      "Before you list, order one item yourself to your own address. Record the date you ordered, the date it arrived, the condition of the packaging and the quality of the item. Compare it with the supplier's photos and description.",
      "If delivery took longer than the supplier said, plan your listing on the real time, not the promised one. If quality is below what you would want to receive, skip the product."
    ]
  },
  {
    "heading": "Red flags in a supplier",
    "paragraphs": [
      "Some signs should make you stop.",
      "No contact details beyond a web form. Prices far below any trade price. Refusal to answer questions about stock or returns. Packaging that includes another shop's name or prices. Stock numbers that never change. If you see any of these, test with a very small order or walk away."
    ]
  },
  {
    "heading": "What returns can do to your margin",
    "paragraphs": [
      "Add a simple return allowance to your pricing. Suppose one order in twenty is lost completely, meaning the buyer is refunded and you cannot recover the item. If your landed cost is $22, the average cost per order is 0.05 × $22 = $1.10. Your $12.16 profit on a $40 sale becomes about $11.06.",
      "This is a simplified model, but it shows why thin-margin dropshipping is risky. A $3.52 profit at $30 would shrink to about $2.42 with the same return rate."
    ]
  }
];
