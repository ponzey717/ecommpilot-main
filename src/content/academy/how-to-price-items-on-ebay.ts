import type { GrowthGuide } from "@/content/growth-guides";

export const priceItems: GrowthGuide = {
  slug: "how-to-price-items-on-ebay",
  title: "eBay Margin Calculator: Margin, Markup, Break-Even",
  description: "Use this eBay margin calculator guide to turn cost and fees into margin, markup and break-even prices, with formulas and worked examples for eBay.com sellers.",
  primaryKeyword: "ebay margin calculator",
  region: "US, UK and Australia",
  status: "published",
  datePublished: "2026-12-23T00:00:00Z",
  dateModified: "2026-12-22",
  topic: "Economics",
  readingMinutes: 18,
  lead: "An eBay margin calculator tells you how much of each sale you keep after costs and fees. This guide shows the formulas behind it, so you can find your margin, your markup and your break-even price, and set prices that make money.",
  introSummary: "An eBay margin calculator works out profit as a share of the selling price. Subtract landed cost and eBay fees from the price, then divide by the price. On eBay.com with a $22 cost, break-even is $25.93 and a $40 price gives a 30.4% margin.",
  processFlowTitle: "Margin pricing routine",
  processFlow: ["Landed cost", "Break-even", "Sold prices", "Target margin", "Set price", "Lowest offer"],
  sections: [
  {
    "heading": "1. What an eBay margin calculator does",
    "paragraphs": [
      "An eBay margin calculator answers one question: out of every dollar a buyer pays, how many cents do you keep? It takes your selling price, your cost and the eBay fees, and it returns profit in dollars and as a percentage of the price. That percentage is your margin.",
      "Margin is the number most sellers use to compare products. A $5 profit on a $10 item is a very different business from a $5 profit on a $100 item. Margin shows the difference at a glance.",
      "This guide is about three linked ideas: margin, markup and break-even. Margin tells you what you keep. Markup tells you how much you added on top of cost. Break-even tells you the price below which you lose money. If you know all three, you can price any item in a few minutes. For a line-by-line profit walkthrough, including ads, returns and tax, read our guide to eBay profit. Here we stay with the pricing maths.",
      "Every example below uses the eBay.com fee for most categories. eBay's selling fees page says the final value fee is 13.6% of the total sale amount up to $7,500, calculated per item, plus an order fee of $0.30 for orders of $10.00 or less and $0.40 for orders over $10.00. The total sale amount includes any shipping you charge the buyer. Some categories and other eBay sites use different rates, so check your own fee page before you rely on a number."
    ]
  },
  {
    "heading": "2. The three numbers: margin, markup and break-even",
    "paragraphs": [
      "Sellers mix these words up all the time, and the mix-up costs real money. Here are plain definitions."
    ],
    "bullets": [
      "Margin = profit divided by selling price. If you sell at $40 and keep $12, margin is 30%.",
      "Markup = profit divided by cost. If an item costs $28 and you keep $12, markup is about 43%.",
      "Break-even price = the selling price at which profit is exactly zero.",
      "Landed cost = everything you spend to get the item to the buyer: item, supplier delivery, packing, and any tax you cannot claim back."
    ],
    "subsections": [
      {
        "heading": "Why margin is always smaller than markup",
        "paragraphs": [
          "Markup divides by cost. Margin divides by price. Price is bigger than cost, so margin is always the smaller percentage for the same sale.",
          "Take a $20 item sold for $30 with no fees. Profit is $10. Markup is 10 ÷ 20 = 50%. Margin is 10 ÷ 30 = 33.3%. Same sale, two numbers. If a supplier or a forum says 'add 50%', you now know that gives a 33.3% margin before fees, not 50%.",
          "Use margin when you compare products, because eBay takes its fee as a share of the price. Use markup only if you set prices by adding a percentage to cost. Never mix the two in one sheet without labels."
        ]
      },
      {
        "heading": "Margin is not ROI",
        "paragraphs": [
          "ROI divides profit by what you spent. In a dropshipping model that is profit divided by landed cost, which is the same formula as markup after fees. It tells you how hard each dollar of cost works. Margin tells you how much of each sale you keep. Both matter, and our profit calculator shows both."
        ]
      }
    ]
  },
  {
    "heading": "3. A worked example: one item at five prices",
    "paragraphs": [
      "Suppose an item has a landed cost of $22. We sell on eBay.com with no shipping charged to the buyer. The fee is 13.6% of the price plus $0.40. The table shows what happens as the price changes.",
      "Look at the jump from $26.00 to $30.00. A $4 price rise adds $3.46 of profit, because the fee only takes 13.6% of the extra $4. Small price moves have a big effect on margin when margins are thin.",
      "The last column is ROI, which we show so you can see it is a different number from margin. At $40 the margin is 30.4% but the return on your $22 is 55.3%."
    ],
    "table": {
      "caption": "Landed cost $22, eBay.com 13.6% + $0.40, no ads, no returns",
      "headers": [
        "Price",
        "eBay fees",
        "Net profit",
        "Margin",
        "Return on cost"
      ],
      "rows": [
        [
          "$26.00",
          "$3.94",
          "$0.06",
          "0.2%",
          "0.3%"
        ],
        [
          "$30.00",
          "$4.48",
          "$3.52",
          "11.7%",
          "16.0%"
        ],
        [
          "$35.00",
          "$5.16",
          "$7.84",
          "22.4%",
          "35.6%"
        ],
        [
          "$40.00",
          "$5.84",
          "$12.16",
          "30.4%",
          "55.3%"
        ],
        [
          "$50.00",
          "$7.20",
          "$20.80",
          "41.6%",
          "94.5%"
        ]
      ]
    },
    "widget": "fee-check"
  },
  {
    "heading": "4. The formulas, step by step",
    "paragraphs": [
      "You only need three formulas. We give each in words first, then with the example numbers. Use a pen or a spreadsheet."
    ],
    "subsections": [
      {
        "heading": "Profit and margin",
        "paragraphs": [
          "Fees = (price × 0.136) + 0.40. Profit = price − landed cost − fees. Margin = profit ÷ price.",
          "With a price of $40 and landed cost $22: fees = 5.44 + 0.40 = $5.84. Profit = 40 − 22 − 5.84 = $12.16. Margin = 12.16 ÷ 40 = 30.4%."
        ]
      },
      {
        "heading": "Break-even price",
        "paragraphs": [
          "Break-even = (landed cost + fixed fee) ÷ (1 − fee rate).",
          "With landed cost $22: (22 + 0.40) ÷ 0.864 = $25.93. At that price eBay takes $3.93 and the rest pays your cost exactly. One cent lower and you lose money."
        ]
      },
      {
        "heading": "Price for a target margin",
        "paragraphs": [
          "Price = (landed cost + fixed fee) ÷ (1 − fee rate − target margin).",
          "For a 20% margin on a $22 cost: 22.40 ÷ (1 − 0.136 − 0.20) = 22.40 ÷ 0.664 = $33.73. For 30%: 22.40 ÷ 0.564 = $39.72. The target margin is subtracted in the bottom line because both eBay and you take a share of the price."
        ]
      },
      {
        "heading": "Maximum cost you can pay",
        "paragraphs": [
          "Sometimes the market sets the price and you need to know what you can pay a supplier. Maximum landed cost = price × (1 − fee rate − target margin) − fixed fee.",
          "If buyers pay $40 and you want a 25% margin: 40 × 0.614 − 0.40 = $24.16. Any supplier whose landed cost is above that does not meet your target."
        ]
      }
    ]
  },
  {
    "heading": "5. Markup to margin: what a 'rule of thumb' really gives you",
    "paragraphs": [
      "Many sellers price by adding a fixed markup to cost. That is fine, as long as you know what margin it produces after fees. The table shows a $22 landed cost with different markups.",
      "The 'margin before fees' column is simply markup ÷ (1 + markup). The 'margin after fees' column is the real figure on eBay.com. The gap between them is the fee. A 50% markup sounds healthy, but it leaves a margin of about 18% after fees, and returns or ads would eat much of what is left."
    ],
    "table": {
      "caption": "Landed cost $22. Price = cost plus markup. eBay.com fees, no buyer shipping",
      "headers": [
        "Markup on cost",
        "Selling price",
        "Margin before fees",
        "Margin after fees"
      ],
      "rows": [
        [
          "25%",
          "$27.50",
          "20.0%",
          "4.9%"
        ],
        [
          "50%",
          "$33.00",
          "33.3%",
          "18.5%"
        ],
        [
          "75%",
          "$38.50",
          "42.9%",
          "28.2%"
        ],
        [
          "100%",
          "$44.00",
          "50.0%",
          "35.5%"
        ],
        [
          "150%",
          "$55.00",
          "60.0%",
          "45.7%"
        ]
      ]
    }
  },
  {
    "heading": "6. Quick price table: break-even and target-margin prices",
    "paragraphs": [
      "This table saves time when you source many products. It shows, for each landed cost, the break-even price and the price needed for a 15%, 25% and 35% margin. All figures use eBay.com 13.6% + $0.40 and no buyer-paid shipping.",
      "Use it as a sanity check against sold prices. If buyers pay less than the break-even column, the item fails at that cost. If they pay between break-even and the 15% column, the product works only with a thin margin and no room for ads or returns."
    ],
    "table": {
      "caption": "Prices needed by landed cost (eBay.com, no ads, no returns)",
      "headers": [
        "Landed cost",
        "Break-even",
        "15% margin",
        "25% margin",
        "35% margin"
      ],
      "rows": [
        [
          "$5.00",
          "$6.25",
          "$7.56",
          "$8.79",
          "$10.51"
        ],
        [
          "$10.00",
          "$12.04",
          "$14.57",
          "$16.94",
          "$20.23"
        ],
        [
          "$20.00",
          "$23.61",
          "$28.57",
          "$33.22",
          "$39.69"
        ],
        [
          "$40.00",
          "$46.76",
          "$56.58",
          "$65.80",
          "$78.60"
        ],
        [
          "$80.00",
          "$93.06",
          "$112.61",
          "$130.94",
          "$156.42"
        ]
      ]
    }
  },
  {
    "heading": "7. Cheap items: the fixed fee matters more",
    "paragraphs": [
      "The per-order fee does not change with price, so it hurts cheap items most. eBay's page lists $0.30 for orders up to $10.00 and $0.40 above that.",
      "Example: an item with a landed cost of $4 sells for $9. Fees are 0.136 × 9 + 0.30 = $1.52. Profit is $3.48, a margin of 38.6%. Move the price to $11 and fees are $1.90 (the fixed fee is now $0.40), profit is $5.10, margin 46.4%. Crossing the $10 line adds ten cents of fixed fee, so check the maths if your price sits close to it.",
      "Low-price items need a high percentage margin to be worth the handling time. A margin of 25% on a $9 sale is about two dollars. Ask yourself whether that is worth an order, a parcel and a possible return."
    ]
  },
  {
    "heading": "8. What a discount really costs you",
    "paragraphs": [
      "A discount feels small to the buyer, but it comes straight out of your profit. The eBay fee shrinks a little, but not enough to protect you.",
      "At $40 with a $22 cost, profit is $12.16. Take 10% off and the price is $36. Fees fall to $5.30, profit becomes $8.70. That is a drop of $3.46, or 28.4% of your profit, for a 10% price cut.",
      "Now take 20% off. The price is $32, fees are $4.75 and profit is $5.25. Profit has fallen by 56.8%. Before any sale, work out how many extra orders you need to make up the lost profit. At 20% off, you need roughly 2.3 times as many orders to earn the same total."
    ],
    "table": {
      "caption": "Effect of discounts on one item (landed cost $22, eBay.com fees)",
      "headers": [
        "Price",
        "Discount",
        "Net profit",
        "Margin",
        "Profit lost"
      ],
      "rows": [
        [
          "$40.00",
          "0%",
          "$12.16",
          "30.4%",
          "0.0%"
        ],
        [
          "$36.00",
          "10%",
          "$8.70",
          "24.2%",
          "28.4%"
        ],
        [
          "$32.00",
          "20%",
          "$5.25",
          "16.4%",
          "56.8%"
        ],
        [
          "$28.00",
          "30%",
          "$1.79",
          "6.4%",
          "85.3%"
        ]
      ]
    }
  },
  {
    "heading": "9. Best Offer and your lowest acceptable price",
    "paragraphs": [
      "If you accept offers, your lowest acceptable price is the price that still gives you the minimum margin you set. That is the same formula as a target-margin price. Compute it once, then use it as your auto-decline line.",
      "Example: landed cost $22 and a minimum margin of 15%. The lowest price is 22.40 ÷ (1 − 0.136 − 0.15) = $31.37. An offer of $30 fails the test. An offer of $33 passes it: fees are $4.89, profit is $6.11, margin 18.5%.",
      "Our Best Offer calculator does this sum for you. Remember that offers apply to the item price, so any shipping you charge sits on top and does not change the maths above."
    ]
  },
  {
    "heading": "22. Frequently asked questions",
    "paragraphs": [
      "What is a good profit margin on eBay? eBay publishes no official figure. Choose a target from your return rate, order value, volume and ad spend, then check it with a calculator.",
      "How do I calculate profit margin on eBay? Subtract your landed cost and eBay fees from the selling price to get profit, then divide profit by the selling price. On eBay.com the fee is 13.6% of the total sale plus $0.40 per order for most categories.",
      "What is the difference between margin and markup? Margin divides profit by selling price. Markup divides profit by cost. For the same sale markup is always the larger number.",
      "How do I find my break-even price on eBay? Add your landed cost and the fixed fee, then divide by one minus the fee rate. For a $22 cost on eBay.com that is $25.93.",
      "Do eBay fees apply to shipping I charge the buyer? Yes. eBay's fee page says the total sale amount includes shipping costs collected from the buyer, with some exceptions. Check the exceptions for your market.",
      "What price gives a 30% margin? Divide your landed cost plus the fixed fee by one minus the fee rate minus 0.30. With a $22 cost on eBay.com, that is $39.72.",
      "Should I price below break-even to win a sale? No. Every sale below break-even loses money, and volume does not fix that.",
      "How often should I recheck my margins? Whenever your supplier price, delivery cost or eBay fee changes, and before any sale or promotion."
    ]
  }
],
  tools: [
  {
    "label": "Break-even calculator",
    "href": "/free-tools/ebay-break-even-calculator"
  },
  {
    "label": "Profit calculator",
    "href": "/free-tools/profit-margin-calculator"
  },
  {
    "label": "Best offer calculator",
    "href": "/free-tools/ebay-best-offer-calculator"
  },
  {
    "label": "Fee calculator",
    "href": "/free-tools/ebay-fee-calculator"
  }
],
  sources: [
  {
    "label": "eBay.com selling fees",
    "url": "https://www.ebay.com/help/selling/fees-credits-invoices/selling-fees?id=4822",
    "checkedAt": "2026-12-22"
  },
  {
    "label": "eBay Seller Center: preparing your shipment",
    "url": "https://www.ebay.com/sellercenter/shipping/preparing-your-shipment",
    "checkedAt": "2026-12-22"
  }
],
  screenshotRequirements: [],
};
