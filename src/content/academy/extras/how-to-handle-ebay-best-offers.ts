import type { GrowthGuide } from "@/content/growth-guides";

type Section = GrowthGuide["sections"][number];

// Extra long-form sections. Examples are plain arithmetic on eBay.com 13.6% + $0.40 per order ($0.30 up to $10).
export const offerExtra: Section[] = [
  {
    heading: "How an eBay best offer calculator works",
    paragraphs: [
      "A best offer calculator answers one question. Given what this item cost me, what is the lowest offer I can say yes to? To answer it, the calculator needs your item cost, your delivery cost, the eBay fee rate and your profit goal. Our Best Offer calculator takes those four inputs and shows the profit on any offer you type in.",
      "The calculator is not magic. It does the same sum you could do on paper. The value is speed and calm. An offer arrives, you type the number, and you see profit, margin and whether it clears your goal. You do not need to feel generous or insulted.",
      "Always use your true landed cost. For a dropshipper, that is the supplier price plus supplier shipping plus any purchase tax. If you leave out a cost, every offer will look better than it is.",
    ],
  },
  {
    heading: "The four formulas behind the calculator",
    paragraphs: [
      "All four formulas work the same way. They start from your landed cost, add the per-order fee, add your goal, and divide by what is left after eBay takes its percentage. On eBay.com, the final value fee is 13.6% for most categories, so the divisor is 0.864 when your goal is a dollar profit. The per-order fee is $0.40 for orders over $10.",
      "Here is the worked example. A listing is priced at $80. The item cost $35 and delivery costs $8, so landed cost is $43. The table shows the lowest offer for each goal.",
    ],
    bullets: [
      "Break-even offer = (landed cost + per-order fee) divided by (1 minus the fee rate). Here that is $43.40 divided by 0.864, which is $50.23.",
      "Dollar-profit offer = (landed cost + per-order fee + profit goal) divided by (1 minus the fee rate). For $10 profit it is $53.40 divided by 0.864, or $61.81.",
      "Margin offer = (landed cost + per-order fee) divided by (1 minus the fee rate minus your margin goal). For a 15% margin it is $43.40 divided by 0.714, or $60.78.",
      "ROI offer = (landed cost times (1 plus ROI goal) + per-order fee) divided by (1 minus the fee rate). For a 30% ROI, $43 times 1.3 is $55.90. Add $0.40 to get $56.30, then divide by 0.864 to get $65.16.",
    ],
    table: {
      caption: "Lowest offer for each goal (list price $80, landed cost $43, eBay.com 13.6% plus $0.40)",
      headers: ["Goal", "Lowest offer", "Profit at that offer"],
      rows: [
        ["Break-even", "$50.23", "$0.00"],
        ["$5 profit", "$56.02", "$5.00"],
        ["$10 profit", "$61.81", "$10.00"],
        ["$15 profit", "$67.59", "$15.00"],
        ["10% margin", "$56.81", "$5.68"],
        ["15% margin", "$60.78", "$9.11"],
        ["20% margin", "$65.36", "$13.07"],
        ["20% ROI", "$60.19", "$8.60"],
        ["30% ROI", "$65.16", "$12.90"],
      ],
    },
  },
  {
    heading: "What a discount really costs you",
    paragraphs: [
      "Buyers think in percentages off the price. Your costs do not move when the price does. That makes a small discount a big hit to profit. For the $80 item, full price leaves $25.72 of profit after $11.28 of fees. Look at what each discount does.",
      "A 5% discount takes the price to $76.00 and the profit to $22.26. That is $3.46 less, or 13.5% of your profit, for a 5% price cut. A 10% discount cuts profit by 26.9%. A 20% discount cuts it by 53.7%. A 30% discount leaves $4.98, which is 80.6% less than full price.",
      "The pattern is that profit falls about 2.7 times as fast as the price. That is why a polite 20% offer is not a small ask. It is a request to give up more than half your profit.",
      "Each dollar you give away costs you $0.864, not $1.00, because you also pay less in fees. That cushion is small.",
    ],
    table: {
      caption: "Profit at full price and at discounts ($80 list, landed cost $43)",
      headers: ["Discount", "Offer price", "eBay fees", "Net profit", "Share of full-price profit lost"],
      rows: [
        ["0%", "$80.00", "$11.28", "$25.72", "0%"],
        ["5%", "$76.00", "$10.74", "$22.26", "13.5%"],
        ["10%", "$72.00", "$10.19", "$18.81", "26.9%"],
        ["15%", "$68.00", "$9.65", "$15.35", "40.3%"],
        ["20%", "$64.00", "$9.10", "$11.90", "53.7%"],
        ["30%", "$56.00", "$8.02", "$4.98", "80.6%"],
      ],
    },
  },
  {
    heading: "eBay's Best Offer rules you need to know",
    paragraphs: [
      "The calculator handles the money. These rules, taken from eBay's help page for adding Best Offer, handle the mechanics. Check the page for your own marketplace, because details can differ.",
    ],
    bullets: [
      "You can accept, decline, counteroffer or let an offer expire. You have 24 hours to respond. An offer also ends when the listing ends, if that comes first.",
      "Best Offer is set up on fixed-price listings. You enter a minimum and can enter an auto-accept amount. eBay lists a few categories where it is not available, so check yours.",
      "A counteroffer must be lower than your Buy It Now price and higher than the buyer's offer. Each counteroffer expires after 96 hours.",
      "In most categories a buyer can make up to three offers on an item.",
      "Buyers usually must pay immediately when you accept. You can turn off the payment requirement in your Buyer Management settings, but think twice before you do. An unpaid accepted offer wastes time.",
      "Offers cannot include contact details such as an email, phone number or web address, and you should not agree to buy or sell outside eBay.",
    ],
  },
  {
    heading: "Setting auto-accept and auto-decline: a worked example",
    paragraphs: [
      "eBay lets you set an upper limit and a lower limit. Offers at or above the upper limit are accepted. Offers below the lower limit are declined. Offers in between come to you. eBay states that buyers cannot see your limits, and that the upper limit must be below your Buy It Now price. The page also says automatic responses are not available during Discounts Manager sale events or in categories that do not allow them.",
      "For the $80 item, we pick a lower limit of $56. That is about the $5 profit offer, so nothing below it can win you real money. We pick an upper limit of $66, which leaves a profit of $13.62, about 21% of the offer. Everything between $56 and $66 is a counteroffer. The table shows five offers and what happens.",
      "Revisit the limits when your costs change. If your supplier raises the price by $3, the break-even offer moves by about $3.47, and a lower limit that was safe yesterday could now sit under your break-even.",
    ],
    table: {
      caption: "Five offers on the $80 item (landed cost $43, lower limit $56, upper limit $66)",
      headers: ["Offer", "Net profit", "What happens"],
      rows: [
        ["$45.00", "-$4.52", "Auto-declined. This offer loses money."],
        ["$52.00", "$1.53", "Auto-declined. Below the profit you need."],
        ["$58.00", "$6.71", "Comes to you. Counter, for example at $68."],
        ["$62.00", "$10.17", "Comes to you. Counter higher or accept."],
        ["$66.00", "$13.62", "Auto-accepted."],
      ],
    },
  },
  {
    heading: "Offers you send to watchers: the 5% rule",
    paragraphs: [
      "You can also send offers to buyers who are watching your item or have it in their cart. eBay's help page says the item must be in the cart for at least two days to receive an offer, the offer must be at least 5% below your Buy It Now price, and it goes to the 30 most recent interested buyers. It stays open for 96 hours or until the item sells. Shipping is not included. The page also says store subscribers can use rule-based automation for up to 150 days.",
      "Run the numbers before you send one. A 5% offer on the $80 item is $76.00. Profit falls from $25.72 to $22.26, a loss of $3.46. If a watcher would never have bought at $80, that is $22.26 of profit you gain on a sale that would not have happened. If the watcher would have bought anyway, it is $3.46 you give away. You cannot tell which, so keep the offer small and use it on items that have sat for a while.",
      "Do not send offers on items with thin margins. A 5% discount on an item that earns 6% margin removes most of your profit.",
    ],
  },
  {
    heading: "Best Offer and Promoted Listings together",
    paragraphs: [
      "eBay's help page says that when a buyer clicked your General Promoted Listings ad within 30 days and you accept their Best Offer, you pay an ad fee on the final total at the rate in force at the time of sale. So if your listing is promoted, add the ad rate to your offer math.",
      "Take the $80 item and an accepted offer of $60. Profit before ads is $8.44. At a 5% ad rate the ad fee is $3.00, so profit falls to $5.44. At a 10% rate it falls to $2.44. If you run ads, raise your auto-decline limit by about the ad fee.",
    ],
  },
  {
    heading: "A rule for each size of offer",
    paragraphs: [
      "When an offer is in the counter zone, do not agonise. Use a rule. These are the rules we suggest, expressed as steps you can follow with the calculator open.",
    ],
    bullets: [
      "At or below break-even: decline, with a short, polite message and a price you could do.",
      "Between break-even and your goal: counter. Pick a price about halfway between the offer and your list price, then check it clears your goal.",
      "At or above your goal: accept. Do not try to squeeze an extra dollar. A quick yes keeps the buyer happy and the sale firm.",
      "From a repeat buyer: accept a smaller profit if your costs allow it, but never below break-even.",
      "When stock is low or the supplier price just rose: raise your limits before the next offer lands.",
    ],
  },
  {
    heading: "Dropshippers: check the supplier before you say yes",
    paragraphs: [
      "If you dropship, your cost can change between the day you set your limits and the day an offer arrives. Open the supplier page before you accept. Confirm the price, the delivery time and that the item is in stock. If the price has risen, work out the offer again with the new cost.",
      "Because buyers usually must pay immediately when you accept, you can order from your supplier straight away. That removes one of the risks of the model, which is accepting an offer, then finding the supplier price has changed. Keep your supplier cost current in your calculator, and update it whenever you see a new price.",
    ],
  },
  {
    heading: "Best Offer calculator checklist",
    paragraphs: [
      "Use this list each time you set up Best Offer on a new product.",
    ],
    bullets: [
      "Write down landed cost: item, supplier shipping and any tax.",
      "Calculate break-even and your target-profit offer with the calculator.",
      "List above your lowest acceptable price so offers have room.",
      "Set the lower limit at or above your minimum-profit offer.",
      "Set the upper limit where you would say yes without thinking.",
      "Check the ad rate if the listing is promoted.",
      "Re-check limits after any change in cost or fees.",
    ],
  },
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
