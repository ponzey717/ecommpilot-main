import type { GrowthGuide } from "@/content/growth-guides";

// Facts: eBay.com help "Sellers' tax responsibilities" (taxes and import charges), eBay.com tax policy, eBay Seller Center tax information, eBay.com selling fees. Checked 22 December 2026. Examples are plain arithmetic; the tax rate is an assumed number for the example only.
export const guide: GrowthGuide = {
  slug: "ebay-sales-tax",
  title: "eBay Sales Tax: What eBay Collects and What You Owe",
  description: "How eBay sales tax works for US sellers: what eBay collects for you, what stays your job, tax on shipping, the fee base, a worked example and a tax checklist.",
  primaryKeyword: "ebay sales tax",
  region: "US (with notes for other countries)",
  status: "published",
  datePublished: "2027-03-25T06:00:00Z",
  dateModified: "2026-12-22",
  topic: "Fix a problem",
  readingMinutes: 15,
  lead: "In most US states where sales tax applies, eBay collects it from the buyer and sends it to the state for you. You do not add it yourself, and you cannot opt out. But eBay's collection does not cover everything. This guide shows what eBay does, what still falls on you, how the tax affects your fees, and what to ask an accountant.",
  introSummary: "For US buyers, eBay calculates, collects and remits sales tax in the states and territories where the law requires it. Sellers cannot opt out, and eBay says there is no charge for the service. You are still responsible for income tax, for places eBay does not cover, and for fees and taxes tied to your selling.",
  processFlowTitle: "How sales tax works on an eBay order",
  processFlow: ["Buyer checks out", "eBay finds the ship-to state", "eBay adds the tax", "eBay collects it", "eBay sends it to the state", "You keep records"],
  sections: [
    {
      heading: "1. The short version",
      paragraphs: [
        "If your buyer is in a state where eBay must collect sales tax, eBay does it for you. eBay says no action is required on your part, and there are no charges or fees for this service.",
        "eBay says the collection applies to sellers inside or outside the US. It also says sellers cannot opt out of selling into those states or of the automatic collection.",
        "That is the good news. The rest of the guide is about the parts that are still yours. Income tax is yours. Tax in places eBay does not cover may be yours. Your own business registration, your records and your questions to a tax adviser are yours.",
        "A note on who we are. We are not accountants, and this is not tax advice. eBay says the same about itself: it does not give tax advice, and sellers should contact their tax authority or a tax adviser. We checked eBay's own pages on 22 December 2026 and report what they say.",
      ],
    },
    {
      heading: "2. What is marketplace facilitator tax?",
      paragraphs: [
        "Many US states passed laws that make a marketplace, such as eBay, responsible for collecting sales tax on sales made through it. This kind of law is called a marketplace facilitator law. eBay calls itself the marketplace facilitator on its tax page.",
        "Under these laws, eBay calculates the tax from the ship-to address and the items sold. It collects the tax from the buyer at checkout. It then sends the tax to the state.",
        "eBay's Seller Center says it collects and remits tax on the sale price of items, not on eBay fees. Shipping and handling are taxed only where the state's law says so. Discounts reduce the taxable price. Refunds include the sales tax, which eBay refunds to the buyer.",
        "eBay also says tax-exempt buyers, such as charities and resellers, can upload exemption certificates to avoid paying tax.",
      ],
    },
    {
      heading: "3. Where eBay collects sales tax",
      paragraphs: [
        "eBay's help page lists the states and territories where it collects. The list on the page we read had 48 entries, which is 46 states plus the District of Columbia and Puerto Rico. Each has its own start date.",
        "Our Seller Center source quoted a smaller number, 46 jurisdictions, from an earlier date. This is why you should always read the live list. eBay changes it as laws change.",
        "For the list as eBay gave it, the entries were: Alabama, Alaska, Arizona, Arkansas, California, Colorado, Connecticut, the District of Columbia, Florida, Georgia, Hawaii, Idaho, Illinois, Indiana, Iowa, Kansas, Kentucky, Louisiana, Maine, Maryland, Massachusetts, Michigan, Minnesota, Mississippi, Missouri, Nebraska, Nevada, New Jersey, New Mexico, New York, North Carolina, North Dakota, Ohio, Oklahoma, Pennsylvania, Puerto Rico, Rhode Island, South Carolina, South Dakota, Tennessee, Texas, Utah, Vermont, Virginia, Washington, West Virginia, Wisconsin and Wyoming.",
        "Two details matter. eBay says Alaska's collection applies only in listed local jurisdictions, and Colorado's applies in listed home rule cities. So even in those states, a local rule may still be yours to handle.",
        "Do not copy this list into your own notes and forget it. Open eBay's tax page for the current list and the start dates.",
      ],
    },
    {
      heading: "4. What eBay's collection does not cover",
      paragraphs: [
        "eBay's collection is not the same as all your tax duties. Here are the gaps.",
      ],
      bullets: [
        "Income tax. eBay's tax policy says sellers must declare and pay income tax on eBay sales income.",
        "Places where eBay does not collect. If you are required to charge tax in a territory that eBay does not cover, eBay says you are responsible for remitting it to the proper authority.",
        "Sales outside eBay. Tax rules for sales on your own website or other platforms are separate.",
        "Local rules in some places, such as the listed jurisdictions in Alaska and Colorado.",
        "Your own registrations. A state may ask you to register for a sales tax permit based on your activity. Ask your accountant.",
        "Economic nexus. eBay says sellers should consult a tax adviser about economic nexus rules in other states, which may require adding up sales from other platforms.",
        "Taxes tied to your own purchases of stock, supplies or equipment.",
      ],
      subsections: [
        {
          heading: "What if I buy stock to resell?",
          paragraphs: [
            "The eBay pages we read do not set out one rule for tax on items you buy for resale. State rules vary. Ask your accountant and your state tax office. Do not assume.",
          ],
        },
      ],
    },
    {
      heading: "5. Sales tax and your eBay fees: the fee base",
      paragraphs: [
        "Here is a part many sellers miss. eBay's selling fees page says the final value fee is a percentage of the total amount of the sale. The total includes the item price, any handling charges, any shipping costs collected from the buyer, and sales tax. The page's own examples show the total including tax.",
        "That means the tax the buyer pays is part of the number eBay uses to work out your final value fee. The tax is not your money. eBay sends it to the state. But the fee percentage is taken on it.",
        "On eBay.com, most categories pay a final value fee of 13.6% of the total sale up to $7,500 per item, and 2.35% above that. There is also a per-order fee: $0.30 for orders of $10.00 or less, and $0.40 for orders over $10.00. Some categories use other rates. Store sellers have another table. Check your own category.",
        "So sales tax adds a small extra to your fee on each taxed order. It is small, but it adds up across many orders.",
      ],
      subsections: [
        {
          heading: "A worked example with an assumed tax rate",
          paragraphs: [
            "Take an item at $40.00 with $5.00 shipping charged to the buyer. Assume a combined sales tax rate of 8% in the buyer's area. The 8% is only an example number. Real rates vary by place.",
            "If tax applies to the item only, tax is $3.20. The buyer pays $48.20 in total. The final value fee at 13.6% on $48.20 is $6.56, plus the $0.40 per-order fee, so $6.96 in fees.",
            "If the state also taxes shipping, tax is $3.60 on $45.00. The buyer pays $48.60. The final value fee is $6.61, plus $0.40, so $7.01 in fees.",
            "With no tax at all, the fee base is $45.00. The final value fee is $6.12, plus $0.40, so $6.52 in fees.",
            "So the tax pushes your fees up by $0.44 in the first case and $0.49 in the second. Your sale amount before tax is still $45.00. Your payout is based on what you earn after eBay takes fees. The tax goes to the state.",
          ],
        },
      ],
      table: {
        caption: "Sales tax and the fee base (assumed 8% rate, eBay.com, most categories)",
        headers: ["Case", "Buyer total", "Final value fee (13.6%)", "Per-order fee", "Total fees"],
        rows: [
          ["No sales tax", "$45.00", "$6.12", "$0.40", "$6.52"],
          ["Tax on item only ($3.20)", "$48.20", "$6.56", "$0.40", "$6.96"],
          ["Tax on item and shipping ($3.60)", "$48.60", "$6.61", "$0.40", "$7.01"],
        ],
      },
    },
    {
      heading: "6. Sales tax on shipping",
      paragraphs: [
        "Is shipping taxable? It depends on the state. eBay's Seller Center says shipping and handling are taxed only where the state's law says so.",
        "eBay's help page says sellers can also charge tax on shipping and handling in their own tax table if it is required by law. It does not describe how eBay treats shipping tax on the sales it collects. So we will not guess. If shipping tax matters for your numbers, use the Orders Report described in Section 9 to see what eBay collected.",
        "This matters for your pricing. Free shipping versus buyer-paid shipping can change the tax a buyer pays and the fee base. Use our shipping profit calculator to compare both with your costs.",
      ],
    },
    {
      heading: "7. Setting up a sales tax table for other places",
      paragraphs: [
        "If you must charge sales tax in a place eBay does not collect for, eBay lets US sellers set up a sales tax table. eBay's tax policy says you must provide permits or equivalent documents, charge only in authorized territories, and collect only the legal amount. You must not show sales tax information in the title, image or description of a listing.",
        "eBay's steps for the table are short. Go to the Sales Tax table page on eBay. Enter the sales tax rate for each territory where you want to charge tax. If you must also tax shipping and handling there, tick Also charge sales tax on S&H. Select Save.",
        "To apply the table to a listing, tick Charge sales tax according to the sales tax table on the listing form. Select View sales tax table if you want to edit it. Then finish the listing.",
        "One warning from eBay's page: changes to the table do not update live listings. You need to revise active listings for the changes to apply. New listings use the updated rates.",
        "Do not set up a table because it feels safe. If you charge tax where you are not required to, or not authorized to, you create a problem. Talk to an accountant first.",
      ],
    },
    {
      heading: "8. Tax on eBay's own fees",
      paragraphs: [
        "Sales tax can also apply to what eBay charges you. eBay's tax policy says sales tax, excise tax, VAT, GST or similar tax may apply to seller fees depending on your location. eBay either adds it as a separate charge on your invoice or includes it in the fees.",
        "eBay's help page lists some US cases with dates. South Dakota applies to Store subscription fees from August 1, 2024. Texas applies to Store fees, part of final value fees and insertion fees from October 1, 2025. Washington applies to feature and promoted listing fees from October 1, 2025. Hawaii applies a General Excise Tax from November 1, 2025.",
        "These are examples from the page we read. If you live in one of these states, check the live page for the exact scope. The tax on fees shows on your tax invoice.",
        "Outside the US, eBay lists VAT on private sellers' fees in some countries, and says business sellers can submit a tax ID to get a seller exemption. Non-US sellers with a VAT registration number who use eBay only for business can apply for an exemption from tax on selling fees.",
      ],
    },
    {
      heading: "9. Where to see tax on your orders: reports and records",
      paragraphs: [
        "eBay's Seller Center says the Orders Report itemizes tax collected and remitted for marketplace responsibility states. You can download it as a CSV file from Seller Hub. Sales tax details also appear on the Seller Hub order details page.",
        "Keep these records each month. They help you and your accountant.",
      ],
      bullets: [
        "Your Orders Report as a CSV file.",
        "Your eBay tax invoices for fees.",
        "Your costs for stock, shipping and supplies.",
        "Any sales tax permits and exemption papers.",
        "Notes on refunds and returns.",
      ],
      subsections: [
        {
          heading: "Refunds and returns",
          paragraphs: [
            "eBay says refunds include the sales tax, which eBay refunds to the buyer. For PayPal refunds, eBay says the seller must review the original PayPal transaction to find the tax to refund.",
            "So on a return, expect the tax to go back to the buyer with the sale amount. Do not try to keep it.",
          ],
        },
      ],
    },
    {
      heading: "10. Form 1099-K, income tax and sales tax: do not mix them up",
      paragraphs: [
        "Sales tax and income tax are different things. Sales tax is charged to the buyer and passed to the state. Income tax is charged on what you earn.",
        "eBay's Seller Center says that for 2025 sales, eBay issues a Form 1099-K to sellers with more than $20,000 in gross sales and more than 200 transactions, with lower thresholds in some states. The form reports gross amounts, before credits, discounts, fees and refunds. Receiving one does not automatically mean taxes are owed, since taxes apply to net income.",
        "These thresholds can change. Check eBay's tax page for the current year. Our guide on eBay business accounts shows how the thresholds work in a simple example.",
        "eBay says sellers must pay all fees and taxes tied to their eBay sales, including income tax. Keep your cost records so your net income is correct.",
      ],
    },
    {
      heading: "11. If your buyers are outside the US",
      paragraphs: [
        "Tax on international orders follows other rules. eBay's tax policy lists country rules, and the rules change. Here is what the page we read says for a few places.",
        "For Australia and New Zealand, eBay collects GST on imported orders up to AU$1,000 or NZ$1,000 and sends it to the tax authority. Sellers must put eBay's tax details and the code PAID on the package. Orders above those amounts are generally taxed at the border.",
        "For Switzerland and Liechtenstein, eBay acts as importer of record and does not accept seller invoices or pay sellers for Swiss VAT. Sellers must include eBay's tax details on the package and give them to the carrier.",
        "For the UK and EU, eBay's page links to a separate VAT article and does not give the rules there. eBay's Seller Center says sellers in the EU and UK may need to register for VAT based on where their business is established, where their inventory is and how much they sell. They can then give eBay their VAT ID.",
        "For other countries, eBay says it collects whatever tax is required and may add its tax details to the delivery address, which sellers must include on the parcel.",
        "If you use eBay International Shipping, eBay handles customs. Buyers pay duties and taxes. Our guide on eBay international shipping explains the rules.",
        "The key point for sellers: tell overseas buyers about import charges. eBay says sellers should inform them about the potential import charges they will need to pay when they receive the item.",
      ],
    },
    {
      heading: "12. Non-US sellers selling to US buyers",
      paragraphs: [
        "eBay says it calculates, collects and remits sales tax for items shipped to US places where it is required, whether the seller is in the US or not. You do not collect it yourself in those places.",
        "eBay also notes that US-based sellers with inventory outside the US may have additional tax obligations. If you are outside the US, ask a local adviser what applies to you.",
      ],
    },
    {
      heading: "13. A practical tax routine for an eBay seller",
      paragraphs: [
        "A simple routine beats a big panic at year end.",
        "Each month. Download your Orders Report. Save your fee invoices. Check refunds.",
        "Each quarter. Check your total sales and number of transactions against the 1099-K thresholds on eBay's tax page. Check whether you have a sales tax duty outside eBay.",
        "Each year. Give your records to your accountant. Ask what to register and what to file.",
        "Every time you list a new product. Check whether the category or item carries special tax rules. If you sell very high-priced items, remember that the fee percentage applies to the total.",
      ],
      table: {
        caption: "Who handles what, according to eBay's pages",
        headers: ["Item", "Who handles it", "Source note"],
        rows: [
          ["Sales tax in eBay collection states", "eBay collects and remits", "No opt out, no charge"],
          ["Sales tax in places eBay does not collect", "Seller, if required by law", "Use a sales tax table where authorized"],
          ["Income tax on eBay profits", "Seller", "eBay tax policy"],
          ["Tax on eBay's own fees", "Seller, shown on invoice", "Varies by place"],
          ["Import duties for overseas buyers", "Buyer", "Seller should tell buyers"],
          ["Form 1099-K", "eBay issues if thresholds are met", "Reports gross amounts"],
        ],
      },
    },
    {
      heading: "14. Common mistakes",
      paragraphs: [
        "These are the mistakes we would watch for.",
      ],
      bullets: [
        "Adding sales tax to your price when eBay already collects it. The buyer would pay twice.",
        "Believing eBay's collection covers income tax. It does not.",
        "Believing a 1099-K amount is your profit. It is gross.",
        "Forgetting that the fee base includes tax.",
        "Using a sales tax table without authority.",
        "Putting tax information in a title, image or description. eBay's policy says not to.",
        "Copying an old state list. The list changes.",
        "Ignoring local jurisdictions, such as those listed for Alaska and Colorado.",
        "Skipping records. Your Orders Report and invoices are your proof.",
      ],
    },
    {
      heading: "15. Three example sellers: who does what",
      paragraphs: [
        "These short stories use made-up sellers to show how the pieces fit. They are examples, not tax advice.",
        "Seller one lives in Texas and sells phone cases to buyers across the US. Most of her orders ship to states where eBay collects tax. She does not add tax to her prices. She does not need to remit that tax herself, because eBay does it. She still reports her income, keeps her Orders Report and watches her 1099-K totals. If she ships to a place eBay does not collect for, she asks her accountant whether she owes anything there.",
        "Seller two lives outside the US and sells small tools to US buyers. eBay says it collects and remits US sales tax whether the seller is in the US or not. He does not add US sales tax. He asks a local adviser about tax in his own country, because eBay's collection does not cover that.",
        "Seller three sells to buyers in Australia. eBay collects GST on imported orders up to AU$1,000 and sends it on. She must put eBay's tax details and the code PAID on the package, as eBay's tax policy says. She tells buyers about any other import charges in her listing.",
        "In all three cases, the pattern is the same. eBay handles the tax it is responsible for. The seller handles income tax, records, and any place eBay does not cover.",
      ],
    },
    {
      heading: "16. Frequently asked questions",
      paragraphs: [
        "Does eBay collect sales tax for sellers? Yes, in the US states and territories where the law requires it. eBay calculates, collects and remits the tax, says no action is required of sellers, and says there are no charges or fees for this service.",
        "Can I opt out of eBay collecting sales tax? No. eBay says sellers cannot opt out of selling into the listed states or of the automatic collection.",
        "Do I still have to pay sales tax on eBay sales? Not in the places where eBay collects and remits it for you. You may still have duties where eBay does not collect, and income tax always applies. If you must charge tax elsewhere, eBay says you are responsible for remitting it.",
        "Is sales tax charged on shipping on eBay? eBay says shipping and handling are taxed only where the state's law says so. Check the state where the buyer is.",
        "Does the final value fee include sales tax? Yes. eBay's selling fees page says the total amount of the sale includes the item price, handling and shipping charged to the buyer, and sales tax.",
        "Where can I see the sales tax eBay collected? In the Orders Report in Seller Hub, which you can download as a CSV file, and on the Seller Hub order details page.",
        "Do I charge sales tax if I only sell a few personal items? eBay still collects in marketplace facilitator states regardless. Whether you have other duties depends on your state, so ask your state tax office or an accountant.",
        "Does eBay charge tax on its own fees? It can, depending on your location. eBay says the tax is either added as a separate charge on your invoice or included in the fee. It lists examples in some US states and other countries.",
      ],
    },
  ],
  tools: [
    { label: "eBay fee calculator", href: "/free-tools/ebay-fee-calculator" },
    { label: "Profit calculator", href: "/free-tools/profit-margin-calculator" },
    { label: "Shipping profit calculator", href: "/free-tools/ebay-shipping-profit-calculator" },
  ],
  sources: [
    { label: "eBay.com help: Sellers' tax responsibilities", url: "https://www.ebay.com/help/selling/fees-credits-invoices/taxes-import-charges?id=4121", checkedAt: "2026-12-22" },
    { label: "eBay.com tax policy", url: "https://www.ebay.com/help/policies/selling-policies/tax-policy?id=4348", checkedAt: "2026-12-22" },
    { label: "eBay Seller Center: Tax information", url: "https://www.ebay.com/sellercenter/resources/tax-information", checkedAt: "2026-12-22" },
    { label: "eBay.com selling fees", url: "https://www.ebay.com/help/selling/fees-credits-invoices/selling-fees?id=4822", checkedAt: "2026-12-22" },
  ],
  screenshotRequirements: [],
};
