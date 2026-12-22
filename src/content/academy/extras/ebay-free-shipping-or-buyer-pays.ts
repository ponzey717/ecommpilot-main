import type { GrowthGuide } from "@/content/growth-guides";

type Section = GrowthGuide["sections"][number];

// Extra long-form sections. Examples are plain arithmetic on eBay.com 13.6% + $0.40 per order ($0.30 up to $10).
export const shipExtra: Section[] = [
  {
    "heading": "Folding delivery into the price, step by step",
    "paragraphs": [
      "To keep the same profit when you move from buyer-paid shipping to free shipping, add the shipping you used to charge to the item price. The order total stays the same, so the fee stays the same, and profit stays the same.",
      "The table shows an item priced at $25 with different shipping charges. In every row the free-shipping price equals the old total, so profit is unchanged. Only the way the price looks to the buyer changes."
    ],
    "table": {
      "caption": "Item at $25 plus shipping, and the free-shipping equivalent",
      "headers": [
        "Shipping charged",
        "Order total",
        "Free-shipping item price",
        "Fee (13.6% + $0.40)"
      ],
      "rows": [
        [
          "$3.00",
          "$28.00",
          "$28.00",
          "$4.21"
        ],
        [
          "$5.00",
          "$30.00",
          "$30.00",
          "$4.48"
        ],
        [
          "$8.00",
          "$33.00",
          "$33.00",
          "$4.89"
        ],
        [
          "$12.00",
          "$37.00",
          "$37.00",
          "$5.43"
        ]
      ]
    }
  },
  {
    "heading": "Combined shipping and multi-item orders",
    "paragraphs": [
      "When a buyer orders several items, delivery per item often falls because one parcel carries them all. If you charge a fixed shipping amount per item, you may collect more than you pay. If you offer free shipping on each item, you may pay less than you expected.",
      "Check a few multi-item orders each month. If your average delivery cost per item drops, you have room to lower prices or to keep the extra margin."
    ]
  },
  {
    "heading": "Returns and delivery cost",
    "paragraphs": [
      "Returns change the shipping decision. If you offer free returns, you may pay delivery twice on a returned item. If buyers pay return shipping, you pay less but some buyers may hesitate to order.",
      "Add a small allowance for returns to your price. The right amount depends on your category. A category with fit or size problems has more returns than one with plain, standard goods."
    ]
  },
  {
    "heading": "A simple decision checklist",
    "paragraphs": [
      "Use this list when you set up a new listing."
    ],
    "bullets": [
      "Do I know my real delivery cost for a typical parcel?",
      "Is my delivery cost the same for most buyers?",
      "Do competitors offer free shipping?",
      "Would the item look too expensive with delivery added?",
      "Have I checked profit in both setups?",
      "Will I test one setup and compare results after a few weeks?"
    ]
  }
];
