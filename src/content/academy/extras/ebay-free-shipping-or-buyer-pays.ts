import type { GrowthGuide } from "@/content/growth-guides";

type Section = GrowthGuide["sections"][number];

// Extra long-form sections. Examples are plain arithmetic on eBay.com 13.6% + $0.40 per order ($0.30 up to $10).
export const shipExtra: Section[] = [
  {
    heading: "What people mean by an eBay shipping calculator",
    paragraphs: [
      "When sellers search for an eBay shipping calculator, they can mean four different things. It helps to know which one you need, because each answers a different question.",
      "The first is eBay's calculated shipping option inside the listing form. It sets the price each buyer sees, based on where the buyer lives and the package details you enter. The second is eBay's public shipping calculator, which eBay says sellers can use before listing to estimate the cost to different locations. The third is a carrier's own rate tool, which tells you what the carrier will charge for a given weight, size and route. The fourth is a profit calculator, which takes your delivery cost and shows what is left after fees.",
      "The first three tell you what delivery costs. Only the fourth tells you whether the sale still makes money. This guide uses all four, and our shipping profit calculator covers the last one.",
    ],
    table: {
      caption: "Four kinds of shipping calculator",
      headers: ["Tool", "Question it answers", "What it does not tell you"],
      rows: [
        ["eBay calculated shipping (in the listing)", "What should each buyer be charged?", "Your profit"],
        ["eBay public shipping calculator", "What will delivery cost to different places?", "Your profit or your fees"],
        ["Carrier rate tool", "What will this carrier charge for this parcel?", "What other carriers charge, or your fees"],
        ["Profit calculator", "After fees and delivery, what do I keep?", "The real delivery rate"],
      ],
    },
  },
  {
    heading: "How to use eBay's calculated shipping, step by step",
    paragraphs: [
      "eBay's help page describes calculated shipping as an option where the shipping charge is worked out for each buyer from their location and the package details you give. These are the steps on eBay.com, in the order eBay lists them.",
    ],
    bullets: [
      "In the Shipping section of your listing, choose Calculated: Cost varies by buyer location.",
      "Next to Services, select Calculate shipping.",
      "Under Package details, enter the package type, dimensions and weight. For an odd shape, eBay suggests estimating by measuring a box the item fits in.",
      "Under Your details, enter your ZIP code and any handling fee.",
      "Optionally, add a destination to see an example price.",
      "Select Calculate shipping, choose the services to offer and drag them into the order you want buyers to see.",
      "Select Offer shipping services, then finish the listing.",
    ],
  },
  {
    heading: "The numbers you need before you calculate anything",
    paragraphs: [
      "Every shipping calculator is only as good as what you type into it. Four numbers do most of the work.",
      "Weight. Weigh the item in its final packaging, not on its own. Packaging can add real weight, especially padded mailers, boxes and tape. Use a kitchen or postal scale, and round up rather than down.",
      "Packed size. Measure length, width and height of the parcel as it will leave your hands. Carriers price on size as well as weight, and some use dimensional weight, which charges a large, light parcel as if it were heavier. The exact rules vary by carrier, so check the rule on your carrier's own page instead of guessing.",
      "Where it ships from and to. Your ZIP code and the buyer's location set the zone. Delivery to a nearby buyer is usually cheaper than delivery across the country. This is the main reason eBay offers calculated shipping.",
      "Handling. If you add a handling fee in the listing, it counts. eBay's fee page says the total amount of the sale on which the fee is charged includes handling charges and shipping costs collected from the buyer. A handling fee is not free money.",
      "If you dropship, the delivery cost is usually inside your supplier's price or listed as a separate shipping charge on the supplier page. Add it to your landed cost and use the true figure here. The calculator on this site expects the same number.",
    ],
  },
  {
    heading: "Turn delivery cost into a selling price",
    paragraphs: [
      "A shipping calculator gives you a delivery cost. The next step is to turn it into a price. The formula for a total price that leaves a target profit on eBay.com is simple. Add your item cost, delivery cost, the per-order fee and your target profit. Then divide by one minus the fee rate. With a 13.6% fee rate, you divide by 0.864.",
      "Here is the worked example. The item costs $15 and you want $5 profit on each sale. The per-order fee is $0.40. The table shows the total price the buyer must pay for different delivery costs. This is the order total, so it works for free shipping (all in the item price) or for buyer-paid shipping (item price plus delivery charge).",
    ],
    table: {
      caption: "Order total needed for $5 profit (item cost $15, eBay.com 13.6% plus $0.40)",
      headers: ["Delivery cost", "Order total needed", "eBay fees at that total", "Profit left"],
      rows: [
        ["$4", "$28.24", "$4.24", "$5.00"],
        ["$6", "$30.56", "$4.56", "$5.00"],
        ["$8", "$32.87", "$4.87", "$5.00"],
        ["$10", "$35.19", "$5.19", "$5.00"],
        ["$12", "$37.50", "$5.50", "$5.00"],
      ],
    },
  },
  {
    heading: "Why $1 of delivery needs $1.16 from the buyer",
    paragraphs: [
      "The table above hides a small trap. Each extra $2 of delivery cost raises the required total by about $2.32, not $2.00. The reason is that eBay takes 13.6% of whatever the buyer pays in total, including shipping.",
      "So to recover $1.00 of extra delivery cost, you must add $1.00 divided by 0.864, which is about $1.16, to the order total. The extra $0.16 pays the fee that eBay takes on the extra amount. The same is true in the other direction. If you cut your delivery cost by $1.00, you can drop the price by about $1.16 and keep the same profit.",
      "This is why saving on delivery is such a strong lever. A $1.00 saving gives you $1.16 of pricing room, which can make your listing cheaper than a competitor's without touching your profit.",
    ],
  },
  {
    heading: "What happens when you charge the wrong shipping",
    paragraphs: [
      "Getting the delivery number wrong is the most common shipping mistake. The loss is easy to see once you do the arithmetic. Take an item that cost $15 with a price of $30, and a $6 shipping charge to the buyer. The order total is $36 and eBay fees are $5.30.",
      "If delivery really costs you $6, profit is $9.70. If it costs $8, profit falls to $7.70. If it costs $10, profit falls to $5.70. Every dollar of delivery that you under-charge comes straight out of profit, because the fee does not change when your real cost does.",
    ],
    table: {
      caption: "Same sale, different real delivery cost (item cost $15, order total $36)",
      headers: ["Shipping charged to buyer", "Real delivery cost", "Profit"],
      rows: [
        ["$6.00", "$6.00", "$9.70"],
        ["$6.00", "$8.00", "$7.70"],
        ["$6.00", "$10.00", "$5.70"],
        ["$8.00 (item price $30, total $38)", "$8.00", "$9.43"],
      ],
    },
  },
  {
    heading: "Flat rate or calculated: what the numbers say",
    paragraphs: [
      "A flat rate is easy. A calculated rate is exact. Which is better depends on how much your real delivery cost changes between buyers.",
      "Assume an item costs $15 and sells for $30. With a flat $6 shipping charge, the order total is always $36, and eBay fees are always $5.30. Profit depends only on what the parcel really costs you. Suppose the real cost is $5, $7, $9 or $12 depending on the zone. These costs are assumptions for the example. Your profit would be $10.70, $8.70, $6.70 or $3.70.",
      "With calculated shipping, the buyer pays the real cost. If it is $5, $7, $9 or $12, the order totals are $35, $37, $39 and $42. Profit is $9.84, $9.57, $9.30 and $8.89. It is steadier, because the buyer pays for distance.",
      "Notice that even with calculated shipping, profit slips a little as delivery rises. That is the fee on shipping again. eBay takes its percentage of the shipping you collect, so each dollar of delivery you pass on costs you about 14 cents.",
      "The rule of thumb is practical. If delivery costs vary by only a dollar or two across your buyers, a flat rate or free shipping built into the price is simpler. If the range is wide, calculated shipping protects you from the far buyers. Use the order-total table above to set the price, then check it in the profit calculator.",
    ],
    table: {
      caption: "Flat $6 shipping against calculated shipping (item cost $15, item price $30, assumed delivery costs)",
      headers: ["Real delivery cost", "Profit with flat $6", "Profit with calculated shipping"],
      rows: [
        ["$5", "$10.70", "$9.84"],
        ["$7", "$8.70", "$9.57"],
        ["$9", "$6.70", "$9.30"],
        ["$12", "$3.70", "$8.89"],
      ],
    },
  },
  {
    heading: "Handling fees and the fee exceptions on shipping",
    paragraphs: [
      "Calculated shipping lets you add a handling fee. That is a flat extra amount to cover packing time and materials. It is a fair thing to charge, but remember the fee base. eBay's fee page says the final value fee is charged on the total amount of the sale, and that total includes handling charges and shipping collected from the buyer. A $1.00 handling fee on a $36 order raises the total to $37. Fees rise from $5.30 to $5.43, so you keep about $0.87 of the dollar.",
      "eBay's fee page also lists exceptions. If you offer one-day or international delivery alongside a cheaper domestic option, the sale total is based on the cheapest domestic option. Shipping through eBay International Shipping is calculated on your cost to ship to the US hub. Read the current fee page for your marketplace before you rely on a number, because these rules can change.",
    ],
  },
  {
    heading: "Combined shipping: a worked example",
    paragraphs: [
      "eBay's Seller Center says combined shipping lets buyers get a discount when they buy several items. You charge more for the first item and less for each extra one, then pack them in one parcel. It suits small, light items such as clothing, jewellery or printed material.",
      "Take two items that each cost $15 and sell for $30. You charge $6 shipping on the first and $2 on the second, so the buyer pays $68 in total. You pack both in one parcel that costs you $8. eBay fees are $9.65 on one order, because the per-order fee applies once. Profit is $20.35.",
      "If the same buyer made two separate orders at $36 each, with $6 delivery on each, profit would be $19.40. Combining is better for you and cheaper for the buyer, who pays $68 instead of $72. The gain comes from one parcel and one per-order fee. Check that the first-item and additional-item charges still cover the real cost of the combined parcel.",
    ],
  },
  {
    heading: "Shipping checklist before you publish",
    paragraphs: [
      "Run through this list for every new listing. It takes a couple of minutes and prevents the usual mistakes.",
    ],
    bullets: [
      "Weigh and measure the packed parcel, not the bare item.",
      "Get the delivery cost from the carrier or eBay's calculator, for the nearest and the farthest buyer you expect.",
      "Add the delivery cost to the item cost to get your landed cost.",
      "Work out the order total needed for your target profit, using the 0.864 divisor on eBay.com.",
      "Choose free, flat or calculated based on how much delivery cost varies.",
      "Add a handling fee only if you have counted it in the total.",
      "Check the result in the shipping profit calculator, then compare it with sold prices for the same item.",
      "Review delivery costs every few months, because carrier rates change.",
    ],
  },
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
