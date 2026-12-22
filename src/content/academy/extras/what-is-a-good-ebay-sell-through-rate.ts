import type { GrowthGuide } from "@/content/growth-guides";

type Section = GrowthGuide["sections"][number];

// Extra long-form sections. Examples are plain arithmetic on eBay.com 13.6% + $0.40 per order ($0.30 up to $10).
export const strExtra: Section[] = [
  {
    "heading": "Track sell-through over time",
    "paragraphs": [
      "One reading is a snapshot. A series of readings is a trend. If you check the same product every two weeks, you can see whether demand is rising, falling or steady before you commit more money.",
      "Keep a simple sheet with the date, search words, sold count, active count and typical price. Add a column for the rate. After a few entries you will see patterns that a single check cannot show."
    ],
    "bullets": [
      "Date and search words.",
      "Sold count and period.",
      "Active listings count.",
      "Sell-through by your chosen formula.",
      "Typical sold price.",
      "Notes: seasonal event, new competitor, price change."
    ]
  },
  {
    "heading": "Improving your own sell-through",
    "paragraphs": [
      "You can also apply the idea to your own store. Divide the items you sold in a month by the items you had listed. If the rate is low, look at the slow listings first.",
      "The usual causes are price, title, photos and timing. Compare each slow listing with sold results for the same item. If your price is well above sold prices, lower it. If your title lacks the words buyers use, rewrite it. If your photos are dark, retake them. Small changes often move a slow listing."
    ]
  },
  {
    "heading": "Do not chase the highest number",
    "paragraphs": [
      "A very high rate can mean strong demand, but it can also mean a tiny supply of items that are hard to source. A very low rate can mean weak demand, but it can also mean a good product in a crowded field where a better listing could win.",
      "Use the rate to narrow your list, then use margin, sourcing and competition to decide. The best product is rarely the one with the top number on a single measure."
    ]
  }
];
