import type { ToolGuide } from "./types";

// Examples: eBay.com 13.6% + $0.40. Item cost $15, delivery cost $6. Fee base includes shipping charged to the buyer.
export const shippingProfitGuide: ToolGuide = {
  checked: "22 December 2026",
  shortAnswer: "Free shipping is not free for you. It is delivery cost you pay, so it must be built into the price. If the total the buyer pays is the same, your profit is the same, because eBay's fee is on the total. The real question is which way of showing the price sells better. Use the calculator above to compare both options with your own numbers.",
  shotCaption: "The calculator with an example filled in, comparing free shipping with shipping charged to the buyer.",
  sections: [
    {
      id: "question",
      title: "The question this calculator answers",
      paragraphs: [
        "Sellers face the same choice on almost every listing. You can charge the buyer for delivery, or you can offer free shipping and raise the item price to cover it. Which one leaves you with more profit, and which one sells more?",
        "The calculator shows both scenarios side by side, using the same eBay fee logic for each. It shows the order total, the fees, the profit and the margin for charged shipping and for free shipping. That lets you see what the choice does to your money, instead of guessing.",
      ],
    },
    {
      id: "how-fees",
      title: "How eBay fees treat shipping",
      paragraphs: [
        "eBay's final value fee is a percentage of the total sale amount. The total includes the shipping you charge the buyer, and in some markets it includes sales tax too. Because of this, shipping you collect is not extra money. eBay takes a percentage of it.",
        "This has a surprising result. Suppose you sell an item for $30 and charge $6 shipping. The total is $36. Or suppose you sell it for $36 with free shipping. The total is $36 again. The fee is the same, so your profit is the same.",
        "In other words, in markets where the fee applies to the total, \"free shipping\" does not cost you a hidden fee as long as the total price is equal. It only costs you if you keep the old item price and absorb the delivery. SaleHoo and other seller guides make a related point: when sellers fold shipping into the item price, the total goes up, and fees rise with it.",
      ],
    },
    {
      id: "example",
      title: "Worked example: three ways to sell the same item",
      paragraphs: [
        "An item costs you $15. Delivery costs you $6. The table compares three setups on eBay.com, where the fee is 13.6% plus $0.40 per order.",
      ],
      table: {
        caption: "Same item, three shipping setups (cost $15, delivery $6)",
        headers: ["Setup", "Item price", "Shipping charged", "Order total", "eBay fees", "Net profit"],
        rows: [
          ["Buyer pays shipping", "$30.00", "$6.00", "$36.00", "$5.30", "$9.70"],
          ["Free shipping, price raised", "$36.00", "$0.00", "$36.00", "$5.30", "$9.70"],
          ["Free shipping, price not raised", "$30.00", "$0.00", "$30.00", "$4.48", "$4.52"],
        ],
      },
      after: [
        "The first two rows match, because the total is the same. The third row is the mistake that costs sellers money: offering free shipping without raising the price takes $5.18 out of profit on this order.",
        "So when the calculator shows free shipping with a lower profit, check whether you raised the price enough to cover delivery. If you did, profit should be equal.",
      ],
    },
    {
      id: "buyers",
      title: "What buyers prefer",
      paragraphs: [
        "If profit is equal, the decision comes down to buyers. eBay says in its seller guidance that buyers often expect free shipping, and that they are more likely to choose an item with free shipping over one with a shipping fee, even if the total cost is the same. That matches how people behave: a separate shipping charge feels like an extra cost, even when it is not.",
        "Sellers' guides also say that free shipping can affect how listings are shown, because eBay and buyers both favour it. You should treat that as something to test rather than a promise, since eBay's search can change.",
        "On the other side, free shipping makes your item price look higher in search results sorted by price. A buyer who sorts by item price will see your $36 against someone else's $30 plus $6, though the total is equal. Think about which view your buyers use.",
      ],
    },
    {
      id: "when-charge",
      title: "When charging the buyer is better",
      paragraphs: [
        "Charging for shipping is not always worse. It can be the better option in these cases.",
      ],
      list: [
        "Heavy or bulky items, where delivery cost varies a lot by distance. Calculated shipping charges each buyer the real cost.",
        "International orders, where cost is high and difficult to fold into a single price.",
        "Low-priced items, where folding a large delivery cost into the price makes the item look expensive.",
        "Cases where you want to keep a low item price for search while still covering delivery.",
      ],
    },
    {
      id: "when-free",
      title: "When free shipping is better",
      paragraphs: [
        "These cases usually favour free shipping.",
      ],
      list: [
        "Light items with a predictable delivery cost, where one price works for most buyers.",
        "Categories where competitors offer free shipping, so you would look more expensive without it.",
        "Listings where you want the simplest buyer experience, with no extra charge at checkout.",
        "Multi-quantity listings where the cost is stable per unit.",
      ],
    },
    {
      id: "how-to-use",
      title: "How to use the calculator",
      paragraphs: [
        "Enter the item price you would charge with separate shipping, the shipping you would charge the buyer, your item cost and your real delivery cost. The tool works out the equivalent free-shipping price, which is the item price plus the shipping charge, and compares the two.",
        "Read the difference in profit. If it is zero, the choice is about buyers. If it is negative for free shipping, either the price you entered for free shipping is too low or your delivery cost is higher than you charge.",
        "Use the real cost of delivery, not an average. If you use a carrier that charges by weight and zone, check a few typical orders. A tool that works from your average will hide the orders that lose money.",
      ],
    },
    {
      id: "reduce",
      title: "Ways to lower delivery cost",
      paragraphs: [
        "Delivery is the cost sellers can often cut without hurting sales. Compare carriers for the same parcel, because rates differ for the same weight and size. Use the smallest packaging that protects the item, since size and weight both set the price. Buy labels through a platform that offers discounted rates if your volume is enough.",
        "Package size matters as much as weight. Two boxes of the same weight can price very differently, so a good shipping estimate accounts for both scale weight and package size.",
        "Then run the calculator again with the new cost. A saving of $1 per parcel on a few hundred orders a month is worth more than most price changes.",
      ],
    },
    {
      id: "mistakes",
      title: "Mistakes to avoid",
      paragraphs: [
        "The biggest is offering free shipping without raising the price. The second is using a fixed shipping charge for items whose delivery cost varies, so that distant buyers cost you money. The third is forgetting that returns can cost you delivery both ways.",
        "Finally, do not compare only revenue. A listing with free shipping may show higher revenue per order because the price is higher, but what counts is profit after fees and delivery.",
      ],
    },
  ],
  faq: [
    { question: "Is free shipping better on eBay?", answer: "If the order total is the same, profit is the same. Free shipping may help sales because buyers like it, but test it for your category." },
    { question: "Does eBay charge a fee on shipping?", answer: "eBay says its final value fee is a percentage of the total sale amount, which includes shipping you charge the buyer. Check eBay's fee page for your market." },
    { question: "How do I price an item for free shipping?", answer: "Add your delivery cost to the item price you would otherwise charge. The calculator does this and shows profit." },
    { question: "Why is profit lower with free shipping in the calculator?", answer: "Usually because the free-shipping price is lower than item price plus shipping, or because delivery costs you more than you charge." },
    { question: "What if delivery cost depends on the buyer's location?", answer: "Consider calculated shipping, so each buyer pays the real cost, or set a price based on your average and watch for orders that lose money." },
    { question: "Do buyers prefer free shipping?", answer: "eBay says buyers are more likely to choose an item with free shipping over one with a shipping fee, even if the total cost is the same." },
    { question: "Does the calculator include returns?", answer: "You can add an extra cost for expected returns. Returns can cost you delivery in both directions, so allow for them." },
    { question: "Is my data saved?", answer: "No. The calculation runs in your browser." },
  ],
  related: ["profit-margin-calculator", "ebay-break-even-calculator", "ebay-fee-calculator", "ebay-best-offer-calculator"],
  sources: [
    { label: "eBay Seller Center: preparing your shipment (buyers and free shipping)", url: "https://www.ebay.com/sellercenter/shipping/preparing-your-shipment" },
    { label: "eBay: postage rates and building shipping into the price", url: "https://www.ebay.com/help/selling/posting-items/postage-rates?id=4087" },
    { label: "SaleHoo: free shipping on eBay and profitability", url: "https://www.salehoo.com/learn/reduce-shipping-costs" },
    { label: "ShipStation: eBay shipping calculator FAQ (weight and package size)", url: "https://www.shipstation.com/fulfillment/shipping/ebay-shipping-calculator/" },
  ],
};
