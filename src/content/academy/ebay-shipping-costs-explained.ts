import type { GrowthGuide } from "@/content/growth-guides";

// Fee and shipping facts: eBay.com Seller Center and help pages, checked 22 December 2026. Examples are plain arithmetic with assumed figures.
export const guide: GrowthGuide = {
  slug: "ebay-shipping-costs-explained",
  title: "eBay Shipping Calculator: Work Out Your Real Costs",
  description: "How to use the eBay shipping calculator: weigh, measure, pick a service, avoid label adjustments and set a price that covers postage. Worked profit examples.",
  primaryKeyword: "ebay shipping calculator",
  region: "US (eBay.com), with notes for UK and Australia",
  status: "published",
  datePublished: "2027-02-06T06:00:00Z",
  dateModified: "2026-12-22",
  topic: "Economics",
  readingMinutes: 15,
  lead: "Shipping is the cost that surprises new eBay sellers most. A parcel that looked cheap can cost double once weight, size and zone are counted. This guide shows how the eBay shipping calculator works, what to measure, how to avoid label adjustments, and how to put the real cost into your price so you keep your profit.",
  introSummary: "The eBay shipping calculator estimates postage from package weight, size, shape and the buyer's location. Enter exact weight and dimensions, round each measurement up, pick the service, then add the cost to your landed cost. Wrong weight or size can trigger a label price adjustment, which comes out of your profit.",
  processFlowTitle: "How to work out your real shipping cost",
  processFlow: ["Weigh the packed parcel", "Measure and round up", "Run the shipping calculator", "Pick a service", "Add the cost to your price", "Check profit"],
  sections: [
    {
      heading: "1. What the eBay shipping calculator does",
      paragraphs: [
        "The eBay shipping calculator estimates what it costs to send a parcel. You give it the weight, the size and the places the parcel goes from and to. It gives you the price of each service. eBay Seller Center points sellers to the calculator so they can check cost before they list.",
        "There are really two jobs. The first job is cost: what will it cost me to ship this? The second job is the price the buyer sees. eBay lets you set that in three ways. You can offer free shipping, flat rate shipping or calculated shipping. We explain all three below.",
        "A calculator can only be as right as the numbers you give it. If you guess the weight, you will guess the cost. The sections that follow show how to measure well, so your first estimate is close to your final label.",
        "We also show how shipping fits into your profit. Many sellers set the item price first and think about postage last. Do it the other way round. Shipping is part of the cost of the sale, so it belongs in your calculation from the start.",
      ],
    },
    {
      heading: "2. The three ways to charge for shipping",
      paragraphs: [
        "eBay's Seller Center describes three shipping options. Each one changes what the buyer sees and what you carry as risk.",
        "Free shipping means the buyer pays no shipping line. You still pay for postage, so you build the cost into the item price. The Seller Center page says buyers are more likely to choose an item with free shipping over an item with a shipping fee, even if the total cost is the same.",
        "Flat rate shipping means one fixed cost for similar items. eBay gives t-shirts as an example. It is simple for buyers. It works best when the items weigh about the same.",
        "Calculated shipping means eBay adjusts the buyer's charge based on their location, the package details you give and the delivery service. It needs the package weight and dimensions. It is tied to eBay Labels. It is fair when parcels travel far or vary a lot, because a buyer near you pays less than a buyer far away.",
      ],
      table: {
        caption: "Which shipping setup suits which item",
        headers: ["Setup", "Buyer sees", "Best when", "Watch out for"],
        rows: [
          ["Free shipping", "No shipping charge", "Light items, similar costs everywhere", "You must build postage into the price"],
          ["Flat rate", "One fixed shipping charge", "Items of similar weight and size", "Far zones can cost you more than you charge"],
          ["Calculated", "A charge based on their location", "Heavy or bulky items, wide delivery area", "Wrong weight or size gives wrong charges"],
        ],
      },
    },
    {
      heading: "3. How to set up calculated shipping, step by step",
      paragraphs: [
        "eBay's help page lists the steps for calculated shipping on eBay.com. In short, you do this while you create the listing.",
      ],
      bullets: [
        "In the listing's Shipping section, choose Calculated: Cost varies by buyer location.",
        "Next to Services, select Calculate Shipping.",
        "In the shipping calculator's Package details, enter package type, dimensions and weight. For an irregular item, measure a box the item fits in.",
        "In Your details, enter your ZIP code and any handling fee.",
        "Optionally add a destination. For international shipping, eBay's page recommends eBay International Shipping.",
        "Select Calculate shipping, then choose the services you want to offer and drag them into the order you want buyers to see.",
        "Select Offer shipping services, then finish the listing.",
      ],
    },
    {
      heading: "4. Weigh and measure the right way",
      paragraphs: [
        "Measure the parcel as it will leave your door, with the item inside the box and all packing in place. Do not use the product weight from a supplier page. The box, tape and padding add weight and size.",
        "eBay's packaging and measuring page explains the rules. Weight is the weight of the package on a scale. Length is the longest side. Width is the shortest side. Height runs from the base to the top. Round every measurement up to the nearest whole number.",
        "Here is an example with made-up numbers. You measure a box at 11.2 by 7.4 by 3.1 inches. Rounded up, that is 12 by 8 by 4 inches. Enter 12, 8 and 4 into the calculator.",
        "Girth is the distance around the package. For a rectangular box, it is 2 times the width plus 2 times the height. A box that is 6 inches wide and 4 inches high has a girth of 2 x 6 + 2 x 4 = 20 inches. For a tube, girth is the circumference. Most carriers have limits on girth, so check it for large or long items.",
        "Use a good scale. A kitchen scale that is wrong by a few ounces can move a parcel into a more costly band. Weigh the same parcel twice. If the number changes, find out why before you list.",
      ],
    },
    {
      heading: "5. Dimensional weight: when size costs more than weight",
      paragraphs: [
        "Carriers do not only charge for weight. They also charge for the space a parcel takes up. That is called dimensional weight, or DIM weight.",
        "eBay's page says DIM weight is height times length times width, divided by the carrier's DIM divisor. It is not the package's scale weight. Billable shipping is based on whichever is greater: the DIM weight or the actual scale weight.",
        "Here is an example. The divisor below is made up to show the sums. Look up the real divisor for your carrier and service. Say a box measures 14 by 10 by 8 inches, so the volume is 1,120 cubic inches. With a made-up divisor of 200, DIM weight is 5.6 lb. If the box weighs 2 lb on the scale, the carrier bills as if it weighed 5.6 lb.",
        "The lesson is simple. A big, light box can cost more than a small, heavy one. Use the smallest box that protects the item. Do not ship a small item in a large box unless it needs the padding.",
        "Irregular packages cost extra too. eBay's page says these include items not fully encased in a corrugated box or outer shipping container, and cylindrical items such as mailing tubes, buckets or pails. When you use USPS, UPS or FedEx through eBay Labels, you must identify irregular packages when you list the item and when you buy the label.",
      ],
    },
    {
      heading: "6. Pick a service: what eBay says about USPS options",
      paragraphs: [
        "On eBay.com, eBay's USPS page lists the services you can buy through eBay Labels. These facts come from that page. It does not list dollar prices, so use the calculator for rates.",
      ],
      table: {
        caption: "Domestic USPS services listed on eBay's USPS and eBay Labels page",
        headers: ["Service", "Delivery time", "Limits listed by eBay"],
        rows: [
          ["Priority Mail", "1 to 3 business days", "Up to 70 lb"],
          ["Priority Mail Cubic", "Not stated on the page", "Up to 20 lb, up to 0.5 cu ft (864 cu in), 18 in maximum per side"],
          ["Priority Mail Express", "Next day to 2 days, guaranteed by 6 PM", "Up to 70 lb"],
          ["Ground Advantage", "2 to 5 business days", "Up to 70 lb"],
          ["Ground Advantage Cubic", "Not stated on the page", "Up to 20 lb, up to 1.0 cu ft (1,728 cu in), 18 in maximum per side"],
          ["Media Mail", "2 to 8 days", "Up to 70 lb, eligible media only"],
        ],
      },
      subsections: [
        {
          heading: "Cubic pricing for small, dense parcels",
          paragraphs: [
            "Cubic volume is length times width times height, divided by 1,728. The page says you are charged the lower of the cubic or non-cubic rate, and that cubic pricing requires eBay discounted rates, set in Shipping Preferences.",
            "Example: a 12 by 8 by 4 inch box is 384 cubic inches, or 0.22 cubic feet. That is under the 0.5 cubic foot limit for Priority Mail Cubic. It also needs to weigh no more than 20 lb, and no side may be over 18 inches. A box that is 18 by 18 by 18 inches is 3.4 cubic feet and does not qualify.",
          ],
        },
        {
          heading: "Ground Advantage weight steps",
          paragraphs: [
            "For Ground Advantage, the page says the best price applies up to 15.999 oz, rounded to 4, 8, 12 or 15.999 oz. Heavier packages are charged by the pound. So a 9 oz parcel is priced as a 12 oz parcel. If you can trim a parcel from 9 oz to 8 oz, you may drop a band.",
            "The page also says that, effective October 18, 2026, Ground Advantage rates may vary by destination ZIP code, and that eBay shows the rate before purchase. This is one more reason to run the calculator for a far zone, not only a near one.",
          ],
        },
      ],
    },
    {
      heading: "7. Zones and why distance changes the price",
      paragraphs: [
        "Postage depends on how far the parcel goes. USPS groups distances into zones. The eBay page lists them: Zone 1 is 1 to 50 miles, Zone 2 is 51 to 150, Zone 3 is 151 to 300, Zone 4 is 301 to 600, Zone 5 is 601 to 1,000, Zone 6 is 1,001 to 1,400, Zone 7 is 1,401 to 1,800, and Zone 8 is 1,801 miles and more. Zone 9 covers the Freely Associated States and territories.",
        "This matters for flat rate and free shipping. If you set one price for the whole country, a buyer in Zone 8 costs you more than a buyer in Zone 1. You earn less on far orders. Calculated shipping solves this because the buyer pays for their own zone.",
        "A practical test: run the calculator for your home ZIP code to a near address and to a far address. If the gap is large, think twice about a flat price. If the gap is small, free shipping is simple and safe.",
        "If you dropship, the supplier ships from their location, not yours. Their shipping cost is a fixed cost to you, and it goes into your landed cost. The calculator still helps because it shows what the buyer would expect to pay on a normal eBay label. If that number is much lower than your supplier's charge, buyers may find your price high.",
      ],
    },
    {
      heading: "8. Label adjustments: the cost of wrong numbers",
      paragraphs: [
        "A label price adjustment is a charge you did not plan for. eBay's packaging page says it happens when the carrier finds that the information you gave led to an incorrect label price. The difference is typically charged or credited to the original payment method.",
        "You can be charged if a carrier audits the package and its weight or dimensions differ from what you entered, or if they exceed carrier restrictions. Extras added after you calculate shipping can cost more too. The page lists Saturday delivery, address correction, future-day pickup and on-call pickup without a UPS or FedEx account.",
        "The USPS page lists nonstandard fees as well. These include Nonstandard Length (packages 22 to 30 inches and over 30 inches), Nonstandard Volume (over 2 cubic feet, or 3,456 cubic inches), and Nonstandard Characteristic (tubes and rolls, cans, certain liquids and other nonconforming packages). It also lists Dimensional Noncompliance for inaccurate or missing dimensions.",
        "The USPS page also says your return address ZIP must match the ZIP you ship from. If it does not, USPS may charge the customer postage due on delivery. That is a bad buyer experience, and it is easy to avoid.",
        "The fix is easy. Weigh the final packed parcel, measure it, round up, and tell eBay the truth. Keep a small allowance in your price for the odd adjustment. Check the amount in your own history after a few months.",
      ],
    },
    {
      heading: "9. Put shipping into your profit: a worked example",
      paragraphs: [
        "Shipping changes profit in two ways. It is a cost to you, and what you charge the buyer is part of the total that eBay takes a fee on. The eBay.com fees page says the total sale amount includes the item price, handling, buyer-paid shipping and sales tax.",
        "Here is an example with assumed figures. You buy an item for $10.00. The label costs you $7.50. The fee is 13.6% plus $0.40 for an order over $10. We compare four ways to set the price.",
        "Setup A: price $25.00 plus $5.00 shipping charged to the buyer. The order total is $30.00. The fee is $4.08 + $0.40 = $4.48. eBay pays you $25.52. After the $10.00 item and the $7.50 label, profit is $8.02.",
        "Setup B: price $30.00 with free shipping. The total is still $30.00, so the fee and the profit are the same: $8.02. The buyer sees one price. You carry the shipping cost.",
        "Setup C: price $25.00 with free shipping, because you forgot to add postage to the price. The total is $25.00. The fee is $3.40 + $0.40 = $3.80. eBay pays you $21.20. After $10.00 and $7.50, profit is only $3.70. This is the usual mistake. You gave away $4.32.",
        "Setup D: same as setup A, but the carrier adds a $2.00 adjustment because the weight was wrong. Profit falls from $8.02 to $6.02. A small error costs a quarter of the profit.",
      ],
      table: {
        caption: "One item, four shipping setups (assumed item cost $10.00, label $7.50, 13.6% + $0.40)",
        headers: ["Setup", "Order total", "eBay fees", "Net profit"],
        rows: [
          ["A: $25 + $5 shipping charged", "$30.00", "$4.48", "$8.02"],
          ["B: $30 with free shipping", "$30.00", "$4.48", "$8.02"],
          ["C: $25 with free shipping (postage forgotten)", "$25.00", "$3.80", "$3.70"],
          ["D: Setup A plus a $2.00 label adjustment", "$30.00", "$4.48", "$6.02"],
        ],
      },
    },
    {
      heading: "10. Handling, combined shipping and extras",
      paragraphs: [
        "Handling is a fee you can add in the calculator under Your details. The eBay help page does not give an amount or a rule for it. Use it to cover packaging and your time, and keep it reasonable. A buyer who sees a high handling fee may leave. Remember too that the fee base includes handling.",
        "Combined shipping can win extra sales. The Seller Center page says buyers get a discount on multiple purchases. You charge more for the first item and less for each additional one, then combine the items in one shipment. It suits collectibles, printed literature, recorded media, clothing and jewelry.",
        "Add a faster option. The Seller Center page recommends that you include at least one buyer-paid expedited option. Some buyers will pay more to get it sooner, and it costs you nothing extra.",
        "For insurance and tracking, the USPS page says ShipCover covers USPS shipments up to $15,000 when bought through eBay Labels. The help page also says that using an integrated carrier protects against Item not received claims under the eBay Money Back Guarantee. Read the terms before you rely on either.",
        "International sales add cost and rules. The fees page lists a 1.65% international fee for US-registered sellers who do not use eBay International Shipping, when the delivery or registered buyer address is outside the US. Eligible sellers get eBay International Shipping as the default international option, according to the help page.",
      ],
    },
    {
      heading: "11. How to lower your shipping cost",
      paragraphs: [
        "Small savings repeat on every order. Try these in order.",
      ],
      bullets: [
        "Use the smallest box or mailer that protects the item.",
        "Trim weight: lighter padding, thinner mailers, no extra inserts.",
        "Check the cubic option for small, dense parcels.",
        "Check weight steps. Dropping to the next lower band can cut the price.",
        "Use eBay discounted rates through eBay Labels and set them in Shipping Preferences.",
        "Schedule free pickup. The USPS page says you can schedule a free pickup one day in advance by 2:00 a.m. CST in most ZIP codes.",
        "Use free flat rate supplies. The page says they are available for Priority Mail and Priority Mail Express.",
        "Group orders from the same buyer into one parcel.",
        "Compare each service on the calculator before you pick the default.",
      ],
    },
    {
      heading: "12. UK and Australia notes",
      paragraphs: [
        "The ideas on this page work in every eBay country: weigh, measure, round up, pick a service, and put the cost in your price. The services, the carriers and the rates are different.",
        "We checked only eBay.com pages for this guide. If you sell on eBay UK or eBay Australia, use the shipping calculator and the fee page on your own site. Do not copy US limits, zones or fees to another country.",
      ],
    },
    {
      heading: "13. Common shipping mistakes",
      paragraphs: [
        "These mistakes cost real money. Each one is easy to fix.",
      ],
      bullets: [
        "Guessing the weight instead of weighing the packed parcel.",
        "Not rounding measurements up.",
        "Using a big box for a small item.",
        "Offering free shipping without adding postage to the price.",
        "Setting one flat rate for items with very different weights.",
        "Forgetting that buyer-paid shipping counts in the fee base.",
        "Ignoring zone cost for far buyers.",
        "Not telling eBay about an irregular package.",
        "Using a return address ZIP that does not match the ship-from ZIP.",
        "Never checking label adjustments after the first month.",
      ],
    },
    {
      heading: "14. Frequently asked questions",
      paragraphs: [
        "How do I calculate shipping costs on eBay? Weigh the packed parcel, measure it and round each measure up, then enter the details into the eBay shipping calculator with your ZIP code and the buyer's location. Pick a service and note the price. Add that price to your landed cost.",
        "Does eBay charge a fee on shipping? On eBay.com the fees page says the total sale amount, which the final value fee is based on, includes buyer-paid shipping. It lists some exceptions, for example the cheapest domestic option is used when you offer 1-day or international shipping as well as a cheaper domestic one. Read the page for your case.",
        "Is free shipping really free? It is free for the buyer. You still pay for the label, so you build the cost into the item price. The fee is the same whether the buyer sees the shipping in the price or on a separate line, as long as the total is the same.",
        "What is dimensional weight? It is a size-based weight. eBay's page says it is height times length times width divided by the carrier's divisor, and that the billable weight is the greater of DIM weight and scale weight. Big, light boxes can cost more than small, heavy ones.",
        "What happens if I enter the wrong weight? The carrier may audit the package. eBay's page says you can be charged the difference if the weight or dimensions differ from what you entered. The adjustment is typically charged to your original payment method.",
        "Should I use calculated shipping or flat rate? Use calculated shipping when items are heavy or bulky or when buyers are spread across the country. Use flat rate when your items weigh about the same. Use free shipping when you want the simplest buyer experience and you have built the cost into your price.",
        "Can I use the eBay shipping calculator before I list? Yes. eBay's help page says you can use the standalone shipping calculator to research costs to different locations before listing. That helps you price correctly from day one.",
        "How do I ship cheaper on eBay? Use a smaller box, trim weight, check cubic and weight-step options, use eBay discounted rates, and schedule a free pickup. Small savings repeat on every order.",
      ],
    },
  ],
  tools: [
    { label: "eBay shipping profit calculator", href: "/free-tools/ebay-shipping-profit-calculator" },
    { label: "eBay profit calculator", href: "/free-tools/profit-margin-calculator" },
    { label: "eBay fee calculator", href: "/free-tools/ebay-fee-calculator" },
    { label: "eBay dropshipping profit calculator", href: "/free-tools/ebay-dropshipping-profit-calculator" },
  ],
  sources: [
    { label: "eBay Seller Center: preparing your shipment", url: "https://www.ebay.com/sellercenter/shipping/preparing-your-shipment", checkedAt: "2026-12-22" },
    { label: "eBay Seller Center: packaging and measuring", url: "https://www.ebay.com/sellercenter/shipping/preparing-your-shipment/packaging-and-measuring", checkedAt: "2026-12-22" },
    { label: "eBay Seller Center: USPS and eBay Labels", url: "https://www.ebay.com/sellercenter/shipping/choosing-a-carrier-and-service/usps-and-ebay-labels", checkedAt: "2026-12-22" },
    { label: "eBay help: using the shipping calculator", url: "https://www.ebay.com/help/selling/posting-items/postage-rates/shipping-calculator?id=4178", checkedAt: "2026-12-22" },
    { label: "eBay help: setting up your shipping options", url: "https://www.ebay.com/help/selling/shipping-items/setting-shipping-options?id=4089", checkedAt: "2026-12-22" },
    { label: "eBay.com selling fees", url: "https://www.ebay.com/help/selling/fees-credits-invoices/selling-fees?id=4822", checkedAt: "2026-12-22" },
  ],
  screenshotRequirements: [],
};
