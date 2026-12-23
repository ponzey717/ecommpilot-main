import type { GrowthGuide } from "@/content/growth-guides";

// eBay facts: eBay.com selling fees page and eBay's managed payments pages (US, UK, export), checked 22 December 2026. PayPal figures: PayPal's own US business fees page ("Last Updated: October 1, 2026"). All examples are plain arithmetic computed by script.
export const guide: GrowthGuide = {
  slug: "ebay-and-paypal-fees",
  title: "eBay and PayPal Fee Calculator: What You Really Pay",
  description: "Use this eBay and PayPal fee calculator guide to see what you pay today, why PayPal fees no longer stack on eBay sales, and when PayPal fees still apply.",
  primaryKeyword: "ebay and paypal fee calculator",
  region: "US, UK, AU and CA",
  status: "published",
  datePublished: "2026-12-23T00:00:00Z",
  dateModified: "2026-12-22",
  topic: "Fees",
  readingMinutes: 14,
  lead: "Many sellers still search for an eBay and PayPal fee calculator. They expect two fees on every sale. On eBay today, that is usually wrong. eBay manages the payment, buyers can still pay with PayPal, and sellers do not pay PayPal processing fees on those sales. This guide shows what you do pay, what PayPal still charges off eBay, and how to build the right sum.",
  introSummary: "On eBay you no longer add PayPal fees to your eBay fees. eBay says sellers no longer pay PayPal processing fees, and buyers can still pay with PayPal. Your cost is the eBay fee: a final value fee plus a per-order fee. PayPal fees apply only to sales you take outside eBay.",
  processFlowTitle: "How to work out the true cost of a sale",
  processFlow: ["Find the eBay fee", "Check for extra eBay fees", "Add PayPal only off eBay", "Add your costs", "Work out profit"],
  sections: [
    {
      heading: "1. The short answer",
      paragraphs: [
        "If you sell on eBay, you do not pay PayPal fees on top of eBay fees. eBay manages the payment for the sale. Buyers can still choose PayPal at checkout. But the cost of handling the payment is inside the eBay fees.",
        "eBay says this in plain words. Its managed payments page says that buyers can pay with PayPal, and that sellers no longer pay PayPal processing fees. eBay's US selling fees page also says there are no separate third-party payment processing fees.",
        "So the number you need is the eBay fee. On eBay.com, most categories pay a final value fee of 13.6% of the total sale amount up to $7,500, plus a per-order fee of $0.30 on orders of $10 or less and $0.40 on orders above $10.",
        "PayPal fees still matter in one case. If you sell outside eBay, for example on your own website or by invoice, PayPal charges its own fees. We cover those in section 5.",
        "The rest of this guide shows how to calculate each, how they differ, and how to avoid a wrong sum.",
      ],
    },
    {
      heading: "2. Why so many calculators still add PayPal",
      paragraphs: [
        "Years ago, eBay sellers took payment through PayPal. They paid eBay's selling fees and also PayPal's fee on each payment. A calculator for that time had to add both.",
        "Then eBay moved to managing payments itself. eBay's own page says sellers no longer pay PayPal processing fees. But the old two-fee idea lives on in search results, in old blog posts and in some calculators. If a tool still asks you for a PayPal rate on an ordinary eBay sale, its model is out of date.",
        "Here is a simple test. Pick one recent order. Compare the fees on your eBay statement with the eBay fee you calculate. If they match without any PayPal line, you have your answer.",
        "We have not stated old PayPal rates in this guide. They would not apply to a current eBay sale, and we could not check them against an official page today.",
        "There is one more reason the old idea sticks. Buyers still see PayPal at checkout, so sellers assume PayPal must charge them. Buyer-side payment choice and seller-side fees are two different things. A buyer can pick PayPal, a card or another method, and the seller's cost on eBay stays the same eBay fee.",
        "Another reason is that PayPal still has its own business fees page. It lists rates for people who receive PayPal payments. Those rates are real, but they apply to PayPal merchants. They do not apply to money that eBay pays out to you after a sale on eBay.",
        "Our advice is simple. If a tool asks for a PayPal rate on an eBay sale, set it to zero and check the answer against your statement. Use PayPal rates only for sales you take outside eBay, and keep those sales in a separate column or sheet.",
      ],
    },
    {
      heading: "3. What you pay on eBay today: the formula",
      paragraphs: [
        "On eBay.com, the cost of a typical sale has two parts.",
        "The final value fee is a percentage of the total sale amount. The total includes the item price, the shipping you charge and sales tax where it applies. For most categories the rate is 13.6% up to $7,500 per item.",
        "The per-order fee is $0.30 on orders of $10.00 or less and $0.40 on orders above $10.00.",
        "In short: total eBay fee = (total sale amount x category rate) + per-order fee.",
        "Categories differ. Books, movies and music pay more. Guitars and heavy equipment pay less. Our guide to final value fees by category lists the rates. Here we keep to the standard rate so the examples stay clear.",
      ],
      table: {
        caption: "eBay.com fee on an order at the standard rate, with no separate PayPal fee (computed by script)",
        headers: ["Order total", "eBay fee (13.6% + per-order)", "Left after eBay fee"],
        rows: [
          ["$10.00", "$1.66", "$8.34"],
          ["$25.00", "$3.80", "$21.20"],
          ["$50.00", "$7.20", "$42.80"],
          ["$100.00", "$14.00", "$86.00"],
          ["$250.00", "$34.40", "$215.60"],
        ],
      },
    },
    {
      heading: "4. Extra eBay charges that look like payment fees",
      paragraphs: [
        "Some eBay charges feel like payment costs, even though they are not PayPal fees. These are the ones to include in a careful sum.",
      ],
      bullets: [
        "International fee: on eBay.com, 1.65% of the total sale if you do not use eBay International Shipping and the item or buyer is outside the US. eBay says it is waived for US-registered sellers using eBay International Shipping on eligible listings.",
        "Seller currency conversion charge: 3.25% for US-registered sellers, when funds are converted.",
        "Dispute fee: $20.00 per dispute when you are found responsible, for example for a chargeback.",
        "Advertising fees: Promoted Listings are separate from the final value fee. We leave them out of our examples, because eBay's fee page gives no rate.",
        "Shipping labels and other services: charged separately.",
      ],
      subsections: [
        {
          heading: "A worked example with extras",
          paragraphs: [
            "You sell a $100 total order to a buyer outside the US, and you do not use eBay International Shipping. The standard fee is $14.00. The international fee is 1.65% of $100, which is $1.65. The total is $15.65.",
            "If funds also had to be converted, a 3.25% conversion charge on $100 would be $3.25 more, a total of $18.90. We show it only to make the point that these charges stack. Whether the conversion charge applies to your sale depends on how eBay converts the funds, so check your statement.",
          ],
        },
      ],
    },
    {
      heading: "5. What PayPal charges when you sell outside eBay",
      paragraphs: [
        "PayPal's fees still apply when a customer pays you through PayPal outside eBay. That could be your own website, an invoice or a direct payment.",
        "These rates come from PayPal's own US business fees page, which showed a last-updated date of 1 October 2026 when we checked it. They are for US domestic payments. Other countries have different rates, and PayPal can change them, so check PayPal's page before you rely on them.",
      ],
      table: {
        caption: "PayPal US domestic rates for receiving payments. Source: PayPal US business fees page, last updated 1 October 2026, checked 22 December 2026.",
        headers: ["Payment type", "Rate"],
        rows: [
          ["PayPal Checkout and Guest Checkout", "3.49% + $0.49"],
          ["Standard credit or debit card", "2.99% + $0.49"],
          ["Send or receive money for goods and services", "2.99%"],
          ["QR code transactions", "2.29% + $0.09"],
          ["Pay Later", "4.99% + $0.49"],
          ["International receiving", "The domestic rate plus 1.50%"],
          ["Currency conversion spread", "4.00% when the buyer pays in a currency other than the listing currency; 3.00% for other transactions"],
        ],
      },
    },
    {
      heading: "6. Which fee applies in which situation",
      paragraphs: [
        "Sellers get confused because PayPal shows up in different places. This table sorts the usual situations. Use it before you open a calculator.",
        "The first case is the common one. A buyer finds your eBay listing and pays with PayPal at eBay checkout. eBay manages the payment. You pay the eBay fee. eBay says sellers no longer pay PayPal processing fees.",
        "The second case is a sale on your own website. The customer pays with PayPal Checkout. PayPal charges you its fee for receiving the payment. eBay is not involved, so no eBay fee applies.",
        "The third case is an invoice sent to a customer you met on eBay. This is a sale outside eBay. PayPal charges its invoice fee. You may also face an eBay fee on the total sale amount, because eBay's page says the final value fee can be charged on a sale taken outside eBay. It is a bad idea.",
        "The fourth case is an eBay sale to a buyer in another country. You pay the eBay fee, and the international fee may apply. A currency conversion charge may apply too.",
      ],
      table: {
        caption: "Which fee applies where (US examples; check your own site's pages)",
        headers: ["Situation", "eBay fee", "PayPal fee", "Other charges to check"],
        rows: [
          ["Buyer pays with PayPal at eBay checkout", "Yes", "No separate PayPal fee for the seller", "Ads, upgrades"],
          ["Customer pays with PayPal Checkout on your own site", "No", "Yes, at PayPal's published rate", "Your site and ad costs"],
          ["Invoice sent outside eBay to an eBay buyer", "May apply on the total sale", "Yes", "Risk to your eBay account"],
          ["eBay sale to a buyer abroad", "Yes", "No separate PayPal fee for the seller", "International fee, currency conversion"],
        ],
      },
    },
    {
      heading: "7. PayPal versus eBay: not a fair comparison",
      paragraphs: [
        "It is tempting to compare the two fees and decide that PayPal is cheaper. On the same $100 order, PayPal Checkout costs $3.98 and the eBay fee is $14.00. The gap is $10.02.",
        "But the two fees pay for different things. PayPal moves money. eBay brings the buyer, hosts the listing, runs the search, handles buyer protection and manages the payment. If you sell on your own site, you must find the buyer yourself. That cost is real. It shows up as ads, time and tools.",
        "The honest question is not which fee is lower. It is which channel gives you more profit after all costs, including the cost of finding buyers.",
      ],
      table: {
        caption: "Payment fee only, same order total (computed by script)",
        headers: ["Order total", "eBay fee (standard rate)", "PayPal Checkout (3.49% + $0.49)", "PayPal Checkout, international buyer (+1.50%)"],
        rows: [
          ["$25.00", "$3.80", "$1.36", "$1.74"],
          ["$50.00", "$7.20", "$2.24", "$2.99"],
          ["$100.00", "$14.00", "$3.98", "$5.48"],
          ["$250.00", "$34.40", "$9.22", "$12.97"],
        ],
      },
      subsections: [
        {
          heading: "What it means for your price",
          paragraphs: [
            "Say your cost is $20 and you want $9 profit. On eBay at 13.6% with a $0.40 order fee, the price is (20 + 9 + 0.40) divided by 0.864, which is $34.03. On your own site with PayPal Checkout at 3.49% plus $0.49, the price is (20 + 9 + 0.49) divided by 0.9651, which is $30.56. The gap is $3.47.",
            "That gap does not include what it costs you to get a buyer to your own site. If that costs more than $3.47 per sale, eBay is the better channel for this item.",
          ],
        },
      ],
    },
    {
      heading: "8. A worked example: the same $40 sale two ways",
      paragraphs: [
        "Here is one sale run through both channels. The sale price and the cost are assumptions for illustration. They are not eBay or PayPal figures. We computed every result by script.",
        "You sell an item for a $40 total, with free shipping. Your supplier cost, delivered, is $26.",
        "On eBay: the final value fee is 13.6% of $40, which is $5.44. The per-order fee is $0.40. The total eBay fee is $5.84. There is no PayPal fee. Profit is 40 minus 5.84 minus 26, which is $8.16.",
        "On your own site with PayPal Checkout at the US domestic rate: the fee is 3.49% of $40, which is $1.40, plus $0.49, a total of $1.89. Profit is 40 minus 1.89 minus 26, which is $12.11.",
        "So the own-site sale looks $3.95 better. But that assumes the buyer simply arrived. On eBay the buyer came from eBay's search. On your own site, someone had to pay for the traffic. If getting that buyer cost you more than $3.95, the eBay sale is the better one.",
      ],
      table: {
        caption: "One assumed $40 sale, two channels (computed by script; costs are assumptions)",
        headers: ["Channel", "Payment and marketplace fee", "Item cost", "Profit before marketing"],
        rows: [
          ["eBay.com, standard rate", "$5.84", "$26.00", "$8.16"],
          ["Own site, PayPal Checkout (US domestic)", "$1.89", "$26.00", "$12.11"],
        ],
      },
    },
    {
      heading: "9. Invoices, bank payments and currency conversion",
      paragraphs: [
        "PayPal's page lists more than checkout. These are the ones sellers ask about most. They apply to payments outside eBay.",
        "Invoicing in the US: PayPal Checkout, Venmo or Guest Checkout is 3.49% plus $0.49. A card, Apple Pay or other third-party wallet is 2.99% plus $0.49. Pay Later is 4.99% plus $0.49. Pay by Bank (ACH) is 1%, capped at $10.00 per transaction.",
        "The cap makes bank payments attractive for big invoices. On a $250 invoice, 1% is $2.50. On a $1,000 invoice, 1% would be $10.00, which is the cap. Above that, the fee stays at $10.00.",
        "Currency conversion: PayPal's page lists a conversion spread of 4.00% when a buyer pays in a currency other than the listing currency, and 3.00% for other transactions. On eBay.com, US-registered sellers pay a 3.25% seller currency conversion charge when funds are converted. On $100, that is $3.25 on eBay, against $4.00 or $3.00 on PayPal, depending on the case. The two are not the same charge, so do not swap one for the other.",
      ],
    },
    {
      heading: "10. What a wrong model costs you in a month",
      paragraphs: [
        "A wrong fee model does real harm. It makes good products look bad. Here is a month of orders to show it. The order count, price and cost are assumptions for illustration. We computed the results by script.",
        "You sell 100 orders in a month. Each has a $40 total and a delivered supplier cost of $26. The true eBay fee is $5.84 per order, so $584.00 in total. Sales are $4,000.00. Costs are $2,600.00. Profit is 4,000 minus 584 minus 2,600, which is $816.00.",
        "Now suppose your calculator wrongly adds a PayPal fee of 3.49% plus $0.49 on each order. That is $1.89 per order, or $189.00 in total. Your sheet shows a profit of $627.00. It understates the true profit by $189.00, which is about 23% of it.",
        "The error can push you to the wrong decision. You might raise prices and lose sales, or drop a product that is working. Always check your model against your statement before you act on it.",
      ],
      table: {
        caption: "100 assumed orders of $40 with a $26 cost (computed by script)",
        headers: ["Line", "Correct model", "Model that adds a PayPal fee"],
        rows: [
          ["Sales", "$4,000.00", "$4,000.00"],
          ["eBay fees", "$584.00", "$584.00"],
          ["PayPal fees", "$0.00", "$189.00"],
          ["Item costs", "$2,600.00", "$2,600.00"],
          ["Profit", "$816.00", "$627.00"],
        ],
      },
    },
    {
      heading: "11. Do not take eBay sales off eBay",
      paragraphs: [
        "Because the PayPal fee looks smaller, some sellers ask buyers to pay them directly. Do not do this. eBay's fee page says that if you buy or sell outside eBay, the final value fee can be charged on the total sale amount, even if the item does not sell on eBay.",
        "You also lose the protection that eBay gives you and your buyer. So the saving is small, the risk is large and eBay can penalise the account.",
        "If you want a second channel, build it as a separate shop. Do not move an eBay buyer into it.",
      ],
    },
    {
      heading: "12. How payouts work",
      paragraphs: [
        "Because eBay manages the payment, it also pays you. eBay deducts its fees and any other costs from your funds before payout.",
        "eBay's US pages say funds are available within 2 business days after eBay confirms the buyer's payment. Sellers can choose daily or weekly payouts. The page also says bank payouts go out only on business days and that the bank then usually takes 1 to 3 more business days.",
        "eBay's UK page says payouts are initiated within 1 day, with some sellers on 2 days, and that sellers must link a bank account. It says a PayPal routing number is not accepted for payouts. The UK page also says tracked orders become available 2 days after delivery is confirmed.",
        "Details differ by site and can change. Read the payments page for the eBay site you use.",
      ],
    },
    {
      heading: "13. What this means for UK, Australian and Canadian sellers",
      paragraphs: [
        "The same idea holds on other sites, but the fees differ. Use the fee page for your own site.",
        "In the UK, eBay's managed payments page says that private sellers no longer pay any transaction fees when an item sells. UK business sellers pay the category fee, the per-order fee and a regulatory operating fee. Our eBay fees UK guide has the rates.",
        "In Australia, eligible sellers without a Pro plan pay no final value fee. eBay's Australian fees page lists fees and says that third-party services are charged by those providers. Our eBay fees Australia guide has the details.",
        "In Canada, eBay's fee page lists the same standard rate of 13.6% as the US page. We could not confirm a separate payment processing line on the Canadian page, so check it for your account. Our eBay fees Canada guide has the rates.",
        "eBay's managed payments page also notes that some eBay sites outside the main markets, such as Hong Kong, Malaysia, the Philippines and Singapore, do not get the same payment options. If you sell there, read your site's page.",
      ],
    },
    {
      heading: "14. How to build your own eBay and PayPal fee sheet",
      paragraphs: [
        "A simple sheet gives you the right answer for any sale. Use one row per order.",
        "Column A: total sale amount. Column B: eBay fee. Column C: PayPal fee, which is zero for eBay sales and is filled in only for sales outside eBay. Column D: item cost. Column E: shipping and packaging cost. Column F: profit.",
        "For the eBay fee at the standard US rate, use: =MIN(A2,7500)*0.136 + MAX(A2-7500,0)*0.0235 + IF(A2<=10,0.3,0.4)",
        "For a PayPal Checkout payment on your own site at the US rate, use: =A2*0.0349+0.49",
        "Profit: =A2-B2-C2-D2-E2. The point of column C is to remind you that PayPal is not part of an eBay sale. Leave it empty for those orders.",
        "Test the sheet on one real order each quarter. If the eBay fee in your sheet matches your statement, the model is right.",
      ],
    },
    {
      heading: "15. A five-minute audit of your statement",
      paragraphs: [
        "Do not rely on this guide, or on any calculator, without checking your own account. This audit takes five minutes and gives you a firm answer.",
        "Step one: open your latest eBay statement or sales report. Pick three orders of different sizes, for example one under $10, one near $50 and one near $200.",
        "Step two: for each order, write down the total sale amount. Include the shipping you charged and any tax eBay collected.",
        "Step three: calculate the eBay fee using your category rate and the per-order fee. Use the formula in section 3.",
        "Step four: compare your number with the fees on the statement. Look for any line with the word PayPal. On a normal eBay sale you should not find one. If you do, read the line. It may be an older arrangement or a sale outside eBay, and eBay's seller support can explain it.",
        "Step five: list any other line that does not match. The usual causes are an ad fee, an international fee, a currency charge, a performance surcharge or a different category rate. Add each one to your sheet.",
        "When all three orders match, your model is right. Repeat the audit each quarter, and after any eBay fee change.",
      ],
    },
    {
      heading: "16. Common mistakes",
      paragraphs: [
        "These are the errors we see most often when sellers search for an eBay and PayPal fee calculator.",
      ],
      bullets: [
        "Adding a PayPal fee on top of eBay fees for a normal eBay sale.",
        "Using an old calculator that has no tax, shipping or per-order fee.",
        "Forgetting the international fee and currency conversion charge on cross-border sales.",
        "Comparing eBay and PayPal fees as if they paid for the same thing.",
        "Taking buyers off eBay to save a fee and risking a fee on the total sale amount.",
        "Using US PayPal rates for another country.",
        "Forgetting that PayPal's rates can change. Check the page's date.",
      ],
    },
    {
      heading: "17. A checklist before you price",
      paragraphs: [
        "Use this list each time you set a price.",
      ],
      bullets: [
        "Is this an eBay sale, with no PayPal fee, or a sale outside eBay?",
        "What is the eBay fee for my category and my order total?",
        "Will the buyer be outside my country, so the international fee applies?",
        "Do I need to add ads, returns or label costs?",
        "If I sell outside eBay, what are PayPal's current rates for my country?",
        "Have I compared profit after all costs, including finding buyers?",
      ],
    },
    {
      heading: "18. Frequently asked questions",
      paragraphs: [
        "Do eBay sellers still pay PayPal fees? Not on normal eBay sales. eBay's managed payments page says sellers no longer pay PayPal processing fees, and buyers can still choose PayPal at checkout. You pay eBay's fees instead.",
        "How do I calculate eBay and PayPal fees together? For an eBay sale, calculate only the eBay fee: the total sale amount times your category rate, plus the per-order fee. Add PayPal's fee only when a customer pays you through PayPal outside eBay.",
        "What is the eBay fee on a $100 sale? On eBay.com in a standard category it is $14.00. That is 13.6% of $100, which is $13.60, plus a $0.40 per-order fee.",
        "How much does PayPal charge for a $100 payment outside eBay? On PayPal's US domestic rate for Checkout, 3.49% plus $0.49, it is $3.98. International receiving adds 1.50%, which makes it $5.48. Rates vary by country and can change.",
        "Can buyers still pay with PayPal on eBay? Yes. eBay's page lists PayPal among the payment methods buyers can use on many sites. Availability depends on the eBay site.",
        "Does eBay charge a separate payment processing fee? eBay's US selling fees page says there are no separate third-party payment processing fees. The payment cost is within the eBay fees. International sales and currency conversion can add charges.",
        "Can I receive my eBay payout in PayPal? On eBay UK, eBay says sellers must link a bank account for payouts and that a PayPal routing number is not accepted. Check your own site's payout options in Seller Hub.",
        "Is it cheaper to sell outside eBay and take PayPal? The payment fee is lower, but you must find the buyer. Compare profit after all costs. And never move an eBay buyer off the platform, because eBay can charge the final value fee on the sale and penalise the account.",
      ],
    },
  ],
  tools: [
    { label: "eBay fee calculator", href: "/free-tools/ebay-fee-calculator" },
    { label: "Profit calculator", href: "/free-tools/profit-margin-calculator" },
    { label: "Break-even calculator", href: "/free-tools/ebay-break-even-calculator" },
  ],
  sources: [
    { label: "eBay.com selling fees", url: "https://www.ebay.com/help/selling/fees-credits-invoices/selling-fees?id=4822", checkedAt: "2026-12-22" },
    { label: "eBay is managing payments (PayPal and seller fees)", url: "https://pages.ebay.com/ebay-is-managing-payments", checkedAt: "2026-12-22" },
    { label: "eBay: what it means for eBay to manage payments", url: "https://export.ebay.com/sea-en/fees-regulations-policies/transactions/introducing-managed-payments", checkedAt: "2026-12-22" },
    { label: "eBay UK managed payments", url: "https://www.ebay.co.uk/sellercentre/selling/managed-payments", checkedAt: "2026-12-22" },
    { label: "eBay Australia selling fees", url: "https://www.ebay.com.au/help/selling/fees-credits-invoices/selling-fees?id=4822", checkedAt: "2026-12-22" },
    { label: "PayPal US business fees", url: "https://www.paypal.com/us/business/paypal-business-fees", checkedAt: "2026-12-22" },
  ],
  screenshotRequirements: [],
};
