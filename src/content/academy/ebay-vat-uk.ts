import type { GrowthGuide } from "@/content/growth-guides";

// Facts: eBay.co.uk VAT obligations, buyer tax, seller tax policy and fee pages, checked 22 December 2026. Examples are plain arithmetic at the 20% standard rate. Not tax advice.
export const guide: GrowthGuide = {
  slug: "ebay-vat-uk",
  title: "eBay VAT: How VAT Works for UK Sellers and Buyers",
  description: "eBay VAT explained for UK sellers and buyers: VAT-inclusive prices, your VAT number, imports up to £135, margin schemes, refunds and worked examples at 20%.",
  primaryKeyword: "ebay vat",
  region: "United Kingdom",
  status: "published",
  datePublished: "2027-01-31T06:00:00Z",
  dateModified: "2026-12-22",
  topic: "Fix a problem",
  readingMinutes: 17,
  lead: "VAT is one of the most confusing parts of selling on eBay UK. Prices are shown with VAT already inside them. Some VAT is collected by eBay. Some is not. And your own duties depend on whether you are registered. This guide explains what the eBay help pages say, in short plain sentences, with simple sums you can copy. It is not tax advice, so confirm your own case with HMRC or an accountant.",
  introSummary: "On eBay.co.uk all prices are shown including VAT. The standard UK rate is 20%, with 5% and 0% for some items. If you are a VAT-registered seller, you must show your VAT number and enter a gross price with a separate VAT rate. eBay collects VAT itself on some imports up to £135.",
  processFlowTitle: "How to work out your eBay VAT position",
  processFlow: ["Are you a business?", "Are you VAT registered?", "Enter your VAT number", "List gross price and VAT rate", "Keep records and invoices"],
  sections: [
    {
      heading: "1. What eBay VAT means in one minute",
      paragraphs: [
        "VAT is a tax on the sale of goods and services. On eBay UK, three different things get called eBay VAT. They are easy to mix up.",
        "First, there is VAT inside the price a buyer pays. On eBay.co.uk, all listed prices include VAT. The standard UK rate is 20%. Reduced rates of 5% and 0% apply to certain items.",
        "Second, there is VAT that eBay itself collects for the tax authority. This happens in some cases, mainly for goods imported into the UK in parcels worth up to £135, and for goods of any value sold by a non-UK seller from stock held in the UK.",
        "Third, there is VAT that may be charged on eBay's own fees to sellers. eBay's tax policy says VAT or a similar consumption tax may apply to eBay fees, and that where eBay must collect it, it is shown as a separate charge on the seller invoice or included in the fees.",
        "This guide covers all three, in that order, and then shows how to keep your records tidy. We checked the pages of eBay UK on 22 December 2026. VAT rules can change, so read the sources at the end and speak to HMRC for your own case.",
      ],
    },
    {
      heading: "2. The basic rates",
      paragraphs: [
        "eBay's UK help pages give three UK VAT rates. Which one applies depends on the item. We will not guess which items qualify. Check HMRC's guidance for your product type.",
      ],
      table: {
        caption: "UK VAT rates named on eBay's help pages",
        headers: ["Rate", "Name", "What eBay says"],
        rows: [
          ["20%", "Standard rate", "Used for most goods."],
          ["5%", "Reduced rate", "Applies to certain items."],
          ["0%", "Zero rate", "Applies to certain items."],
        ],
      },
    },
    {
      heading: "3. Prices are shown with VAT included",
      paragraphs: [
        "All prices on eBay.co.uk are shown including VAT. A buyer sees one price, and it already has the VAT inside it. VAT applies to the whole order, including postage and extras such as insurance. eBay's page says VAT on shipping is charged at the same rate as the item.",
        "Here is the sum. Say you list an item for £120 and the rate is 20%. The price is the gross amount. To find the net price, divide by 1.20. £120 divided by 1.20 is £100. The VAT is £20.",
        "Now add postage. A £50 item with £10 postage is £60 gross. At 20%, the net is £50 and the VAT is £10. The postage carries VAT at the same rate as the item, as eBay explains.",
      ],
      table: {
        caption: "Gross to net at 20% (our arithmetic)",
        headers: ["Gross price shown to buyer", "Net price", "VAT inside the price"],
        rows: [
          ["£12.00", "£10.00", "£2.00"],
          ["£60.00", "£50.00", "£10.00"],
          ["£120.00", "£100.00", "£20.00"],
        ],
      },
    },
    {
      heading: "4. If you are a VAT-registered seller on eBay UK",
      paragraphs: [
        "If your business is VAT-registered, eBay asks for specific things. These come straight from the eBay UK VAT page and the seller tax policy.",
      ],
      bullets: [
        "It is mandatory to display your VAT identification number on the eBay site in connection with your listings. You add it in your eBay account preferences.",
        "When you list on eBay.co.uk, you give a gross price and a separate VAT rate. eBay then calculates the net price. It pays you the net amount, and the VAT goes to the tax authority.",
        "Your eBay business name, registered address and VAT details should match your records with HMRC and Companies House. If you change the name, you may need extra payment verification, which could affect your payouts.",
        "You can check UK VAT numbers on gov.uk. EU numbers are checked through the EU VIES system.",
        "Northern Ireland sellers use the prefix XI in front of their VAT number. If your business needs an XI number, contact HMRC.",
      ],
      subsections: [
        {
          heading: "What happens if you get it wrong",
          paragraphs: [
            "eBay says that if you do not meet your VAT obligations or give wrong information, it may restrict your account and hide or remove active listings. That can stop your sales and your income. It is worth ten minutes to check your details are correct and the same everywhere.",
          ],
        },
      ],
    },
    {
      heading: "5. When do you need to register for VAT?",
      paragraphs: [
        "The short answer is: it depends on your turnover and your situation. eBay's page does not give a UK registration figure. It says registration is normally triggered by sales of goods above a locally defined threshold, sales from a local warehouse by a non-resident seller, and digital services sold to private individuals. It also says thresholds vary by country and do not generally apply to overseas or non-established sellers.",
        "Because the UK figure can change, we will not print one here. Look at gov.uk for the current registration and deregistration thresholds, and how turnover is counted. If you are close, talk to an accountant.",
        "Two things are worth knowing. First, you may register voluntarily even if you are below the threshold. That can make sense if you buy lots of stock with VAT in it and want to reclaim it. Second, eBay's tax policy says sellers must comply with all tax laws, and eBay cannot give tax advice.",
        "Registering changes your pricing. We show how in the next section.",
      ],
    },
    {
      heading: "6. A worked example: registered or not",
      paragraphs: [
        "Let us compare two sellers. They sell the same item at the same price. This example is only arithmetic. It ignores eBay fees to keep the point clear.",
        "Seller A is not VAT-registered. Seller B is VAT-registered. Both list the item at £60. Both buy the item for £30.",
        "Seller A keeps all £60 of the sale. Before other costs, the margin is £30.",
        "Seller B has a gross price of £60 at the 20% rate. The net price is £50 and the VAT is £10. Seller B passes the £10 to HMRC. Before other costs, the margin is £50 minus £30, which is £20. If the £30 cost already includes VAT that Seller B can reclaim, the cost may be lower. This depends on the invoice. Ask your accountant.",
        "The lesson: when you register, you must decide whether to raise the price to keep your old margin. To keep a £60 net price at 20%, the gross price needs to be £72. That is £60 times 1.20. A higher price can reduce sales, so test with care. Our break-even calculator can help you find a floor price. Our fee calculator helps you add eBay's own fees.",
      ],
    },
    {
      heading: "7. When eBay collects the VAT for you",
      paragraphs: [
        "In some cases, eBay collects UK VAT itself and sends it on. This is called the marketplace collection rules, and it mainly affects sellers outside the UK. From the eBay UK page, the cases are:",
      ],
      bullets: [
        "Goods imported into the UK in a parcel worth up to £135. eBay collects the VAT at checkout.",
        "Goods of any value sold by a non-UK seller and shipped from stock held in the UK.",
        "Digital goods or electronic services of any value. For buyers, eBay's buying page says this applies to digital goods such as ebooks, software, music, films and games, from 28 April 2022.",
      ],
      subsections: [
        {
          heading: "What eBay does not collect",
          paragraphs: [
            "eBay does not collect UK VAT on imported consignments above £135. In that case the buyer pays import VAT to the carrier or to UK customs. Duties may also apply.",
            "It also does not collect UK VAT on excise goods such as alcohol and tobacco.",
            "If the buyer is a UK VAT-registered business and gives a valid number, the buyer accounts for the VAT under the reverse charge. eBay's buying page adds that eBay does not collect VAT from VAT-registered business buyers, and the seller keeps responsibility.",
          ],
        },
        {
          heading: "Why this matters for your invoices",
          paragraphs: [
            "Where eBay collects the VAT, eBay issues the invoice to the buyer. The invoice shows the VAT eBay collected. eBay's page says sellers should not issue a separate VAT invoice in these cases and should not change prices after checkout. You receive a transaction document as evidence. You can find your reports in Seller Hub, under Selling in My eBay, or in Account Activity if you do not use Seller Hub.",
          ],
        },
      ],
    },
    {
      heading: "8. Selling to buyers outside the UK",
      paragraphs: [
        "When you send goods from Great Britain to the EU, eBay says these shipments are treated as exports. Prices are shown net. The buyer pays the import VAT on delivery.",
        "If you sell into the EU from EU stock, other rules apply. eBay's page says the EU distance selling threshold is EUR 10,000 a year across the EU. Above it, VAT is charged at the rate of the delivery country, either through direct registration or the One Stop Shop scheme. There is also an EU SME scheme from 1 January 2025 for EU-established small businesses with EU turnover of EUR 100,000 or less, with conditions. Most UK-only sellers do not need to worry about this, but it matters if you keep stock in the EU.",
        "Northern Ireland has its own rules. eBay says it does not make extra tax calculations for Northern Ireland sellers who ship to EU or Northern Ireland buyers. Talk to HMRC if you trade across that border.",
        "The Channel Islands are treated as third countries. eBay collects UK VAT on goods shipped from there into the UK, unless the seller has prepaid import VAT under IVAS. Shipments to the Channel Islands carry no UK VAT.",
      ],
    },
    {
      heading: "9. Margin schemes for second-hand goods",
      paragraphs: [
        "If you sell second-hand goods, works of art, antiques or collectors' items, a margin scheme may apply. eBay's page confirms business sellers may use these schemes. We do not explain the scheme rules here, because HMRC sets them and we could not verify them on an official page. Use gov.uk or an accountant.",
        "What eBay does say is useful. Where eBay must collect VAT, it cannot apply a margin scheme. It collects VAT on the full value at the right rate. Where eBay has no duty to collect, a margin seller may leave the VAT rate blank when listing. If a margin seller enters a rate, the net payout may be reduced.",
        "So the rule of thumb is simple. If you use a margin scheme, leave the VAT rate blank where eBay allows it, and check that your payout looks right after your first sale.",
      ],
    },
    {
      heading: "10. VAT on eBay's own fees",
      paragraphs: [
        "eBay's seller tax policy says VAT, GST, sales tax or similar tax may apply to eBay fees. Where eBay has to collect it, it is shown as a separate charge on your invoice or included in the fees.",
        "eBay's UK fee pages list their fees excluding VAT. For example, a Basic Shop is listed at £27 a month, but the page says all fees on it exclude VAT. So your real bill may be higher. If VAT at 20% were added to £27, the cost would be £32.40. We are showing this as a sum only. Your invoice is the final word.",
        "If you are VAT-registered, you may be able to reclaim VAT on business costs, including fees. That depends on the invoices you receive. Download your invoices from your eBay account and give them to your accountant. Do not guess from a blog post.",
        "If you are not registered, VAT on fees is a real cost. Include it when you price. Add it to the fee calculator by raising your fee rate slightly, or check the fee page for your category and add 20% to the fee if VAT is charged on it.",
      ],
    },
    {
      heading: "11. Refunds and returns: what happens to VAT",
      paragraphs: [
        "When a buyer is refunded, the VAT eBay collected on the sale is refunded too. eBay's buying page says the VAT is refunded in proportion. A full refund returns all of the tax. A 50% refund returns 50% of it. It also says a refund processed outside eBay's systems is not eligible for a VAT refund through eBay.",
        "Here is a sum. A buyer pays £60 including £10 VAT. You agree a 50% refund of £30. The VAT refunded in proportion is £5. The net part refunded is £25.",
        "Always refund through eBay. Do not send money by bank transfer or another route. It breaks the record, and your VAT may not come back correctly.",
        "If a buyer paid import VAT or duty to customs on a return, they must claim it from the customs authority, not from you.",
        "For the full cost of returns on your profit, use our return cost calculator.",
      ],
    },
    {
      heading: "12. If you are a buyer: what you pay",
      paragraphs: [
        "Buyers on eBay.co.uk see VAT in the order total before paying. The tax applies to the whole order, including postage and extras.",
        "For goods sent from outside the UK, eBay collects VAT at checkout on orders up to £135. For orders above £135, the buyer pays VAT directly to UK customs, and duties may also apply.",
        "UK business buyers with a valid VAT number do not pay VAT collected by eBay. The seller keeps responsibility for the VAT position.",
        "To get an invoice on desktop, go to Purchase history, choose View order details, then View invoice. If you overpaid VAT, you can use eBay's VAT refund request form and upload proof.",
        "If VAT applies to eBay buyer fees, it is shown as a separate charge at checkout or included in the fee.",
      ],
    },
    {
      heading: "13. Records you should keep",
      paragraphs: [
        "Good records make VAT easy. They also protect you in a dispute. Keep these for every order, in a simple spreadsheet or in your accounting tool.",
      ],
      bullets: [
        "The order number and date.",
        "The gross price, the VAT rate and the net price.",
        "Whether eBay collected the VAT, or you must account for it.",
        "Postage charged and its VAT.",
        "The eBay fees charged, and any VAT on them.",
        "Refunds and the VAT that came back with them.",
        "Your own supplier invoice, so you can see what VAT you paid on stock.",
        "Your VAT number and the date you registered.",
      ],
      subsections: [
        {
          heading: "Where to find eBay's documents",
          paragraphs: [
            "eBay says that if you use Seller Hub, go to My eBay, then Selling, to find the reports. If you do not use Seller Hub, go to My eBay, My Account, Seller Account and Account Activity. Keep a copy every month. Do not rely on being able to download old files later.",
          ],
        },
      ],
    },
    {
      heading: "14. Common mistakes",
      paragraphs: [
        "These are the VAT mistakes we would watch for. None need special skills to avoid.",
      ],
      bullets: [
        "Forgetting that eBay UK prices include VAT, and then adding VAT on top again.",
        "Not showing a VAT number once you are registered. It is mandatory on eBay.",
        "Entering a VAT rate when you use a margin scheme and are not required to.",
        "Issuing your own VAT invoice for a sale where eBay collected the VAT.",
        "Changing the price after checkout.",
        "Using a business name on eBay that does not match HMRC or Companies House.",
        "Refunding outside eBay.",
        "Forgetting that fees are listed without VAT on eBay's fee pages.",
        "Assuming the £135 line is a duty-free line. It is the line between VAT collected by eBay and VAT paid to customs.",
        "Copying the VAT advice of a blog without checking the date.",
      ],
    },
    {
      heading: "15. A fuller example with eBay fees",
      paragraphs: [
        "Now let us add eBay fees. We use the eBay UK business seller rates for the Everything Else category: a final value fee of 12.9%, a per-order fee of £0.40 for orders over £10, and a regulatory operating fee of 0.35% of the total sale amount. These come from eBay's fee page, which lists them without VAT. We assume the fees are charged on the total the buyer pays. Your category and your invoice may differ, so treat this as a model, not a quote.",
        "Seller A is not registered. The item sells for £60 and costs £30. Fees are £7.74, £0.21 and £0.40, which is £8.35. Seller A keeps £51.65 and makes £21.65 after the £30 cost.",
        "Seller B is registered. Seller B wants to keep a £60 net price, so the gross price is £72. Fees on £72 are £9.29, £0.25 and £0.40, which is £9.94. The VAT is £12. Seller B keeps £72 minus £12 minus £9.94, which is £50.06, and makes £20.06 after the £30 cost.",
        "Notice what happened. At a higher price, the profit is about the same, but the buyer pays £12 more. That is the real cost of registering. It shows up in the buyer's price, in sales volume, or in your margin. If VAT also applies to the fees, your numbers shift slightly. A registered seller may be able to reclaim it. Ask your accountant.",
        "Try your own item in the profit calculator. Enter the net price, not the gross price, once you are registered.",
      ],
      table: {
        caption: "Same item, two sellers (our arithmetic, assumptions above)",
        headers: ["Line", "Seller A (not registered)", "Seller B (registered)"],
        rows: [
          ["Price the buyer pays", "£60.00", "£72.00"],
          ["VAT inside the price", "£0.00", "£12.00"],
          ["eBay fees (assumed)", "£8.35", "£9.94"],
          ["Left after VAT and fees", "£51.65", "£50.06"],
          ["Profit after £30 cost", "£21.65", "£20.06"],
        ],
      },
    },
    {
      heading: "16. Five quick scenarios",
      paragraphs: [
        "These short cases show where you stand. Each one is based on what eBay's pages say. Check HMRC for the final rule.",
      ],
      subsections: [
        {
          heading: "You sell your own old items and are not a business",
          paragraphs: [
            "You are not a business seller, and you do not show a VAT number. Be careful, though. If your selling becomes regular and for profit, eBay asks you to register as a business. Its business account page says a business account suits selling large quantities or buying items to resell. HMRC may also treat you as trading. Read gov.uk.",
          ],
        },
        {
          heading: "You are a small UK business, below the threshold",
          paragraphs: [
            "You are not VAT-registered, so you have no VAT number to show. Keep your records anyway. Watch your turnover each month, so you know when to register. Our break-even calculator can show you the price floor now and after you register.",
          ],
        },
        {
          heading: "You are VAT-registered and sell in the UK",
          paragraphs: [
            "Show your VAT number. List a gross price and a VAT rate. eBay pays you the net amount. Do not issue extra VAT invoices for sales where eBay collects the VAT. Keep your seller reports.",
          ],
        },
        {
          heading: "You dropship goods from abroad to UK buyers",
          paragraphs: [
            "Check where the goods ship from. For imported parcels worth up to £135, eBay collects the VAT at checkout. Above £135, the buyer pays import VAT to customs. Say this clearly in your listing, because surprise charges lead to cases and bad feedback. Our guide on whether you can dropship on eBay explains the rules around dropshipping in general.",
          ],
        },
        {
          heading: "You sell second-hand goods as a business",
          paragraphs: [
            "A margin scheme may apply. Ask your accountant, and check whether eBay allows you to leave the VAT rate blank for your sales. Watch your first payout to be sure it is correct.",
          ],
        },
      ],
    },
    {
      heading: "17. A simple decision path",
      paragraphs: [
        "Use this list to find where you stand. It is a map, not a ruling. Confirm each step with HMRC.",
      ],
      bullets: [
        "Step 1: Are you selling as a private person, or as a business? If you are a business, you must follow eBay's business seller rules and your records must match HMRC and Companies House.",
        "Step 2: Are you VAT-registered? If yes, enter your VAT number in your account preferences.",
        "Step 3: Do you sell second-hand goods under a margin scheme? If yes, ask your accountant about how to list on eBay.",
        "Step 4: Do you import goods in parcels? If yes, check whether eBay collects the VAT at £135 and under.",
        "Step 5: Do you send goods to the EU? If yes, learn the export, distance selling and OSS rules.",
        "Step 6: Price with VAT in mind. Use the break-even calculator and the fee calculator.",
        "Step 7: Save invoices and fee statements every month.",
      ],
    },
    {
      heading: "18. Frequently asked questions",
      paragraphs: [
        "Are eBay UK prices shown with VAT? Yes. eBay's help page says all prices on eBay.co.uk are shown VAT-inclusive.",
        "What is the standard VAT rate on eBay UK? 20%. Reduced rates of 5% and 0% apply to certain items.",
        "Do I need a VAT number to sell on eBay? Not always. Only sellers who are VAT-registered need to display a VAT number. Whether you must register depends on your turnover and situation, so check gov.uk.",
        "Does eBay charge VAT on its fees? eBay's tax policy says VAT may apply to fees. Its UK fee pages list fees excluding VAT, so check your seller invoice for the exact treatment.",
        "Does eBay collect VAT on goods from abroad? Yes, up to £135 for imported parcels. Above £135, the buyer pays import VAT to customs. Duties may also apply.",
        "What if I sell second-hand goods? A margin scheme may apply. eBay says business sellers can use one, and where eBay must collect VAT it cannot apply the scheme.",
        "Do I get VAT back on a refund? If the buyer paid VAT through eBay, the VAT is refunded in proportion to the refund. Refunds made outside eBay's systems do not qualify.",
        "Is this tax advice? No. eBay cannot give tax advice and neither can we. Speak to HMRC or an accountant about your own situation.",
      ],
    },
  ],
  tools: [
    { label: "eBay fee calculator", href: "/free-tools/ebay-fee-calculator" },
    { label: "Break-even calculator", href: "/free-tools/ebay-break-even-calculator" },
    { label: "Profit calculator", href: "/free-tools/profit-margin-calculator" },
    { label: "eBay return cost calculator", href: "/free-tools/ebay-return-cost-calculator" },
  ],
  sources: [
    { label: "eBay UK: Your VAT obligations in the UK and EU", url: "https://www.ebay.co.uk/help/selling/selling/vat-obligations-eu?id=4650", checkedAt: "2026-12-22" },
    { label: "eBay UK: Your VAT obligations (listings view)", url: "https://www.ebay.co.uk/help/listings/default/vat-obligations-uk-eu?id=4650", checkedAt: "2026-12-22" },
    { label: "eBay UK: Paying tax on eBay purchases", url: "https://www.ebay.co.uk/help/buying/paying-items/paying-tax-ebay-purchases?id=4771", checkedAt: "2026-12-22" },
    { label: "eBay UK: Tax policy", url: "https://www.ebay.co.uk/help/policies/selling-policies/tax-policy?id=4348", checkedAt: "2026-12-22" },
    { label: "eBay UK: Fees for business sellers", url: "https://www.ebay.co.uk/help/selling/fees-credits-invoices/selling-fees?id=4809", checkedAt: "2026-12-22" },
  ],
  screenshotRequirements: [],
};
