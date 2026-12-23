import type { GrowthGuide } from "@/content/growth-guides";

// Facts: eBay.ca selling fees help page, Seller Centre fee page, Store fees page, January 2025 fee update, payouts help page, selling limits help page and selling page, checked 22 December 2026. All amounts are in Canadian dollars. Examples are plain arithmetic.
export const guide: GrowthGuide = {
  slug: "how-to-sell-on-ebay-canada",
  title: "How to Sell on eBay Canada: Fees, Payouts and Setup",
  description: "How to sell on eBay Canada: create your account, understand CAD fees, 250 free listings, Store plans, payouts and shipping, with simple worked fee examples.",
  primaryKeyword: "how to sell on ebay canada",
  region: "Canada",
  status: "published",
  datePublished: "2027-02-08T06:00:00Z",
  dateModified: "2026-12-22",
  topic: "Start selling",
  readingMinutes: 15,
  lead: "Selling on eBay Canada is simple to start and easy to get wrong on the money side. Fees are charged in Canadian dollars. The fee base includes shipping and sales tax. And a Store subscription can cut your rate, but only above a certain monthly sales level. Here is the full path from sign-up to payout, with every figure taken from eBay's own Canadian pages and worked sums you can copy.",
  introSummary: "To sell on eBay Canada, tap List an item, create and verify your account, add payment details and publish a listing. You get 250 free listings a month. For most categories, the final value fee is 13.6% of the total sale up to $7,500, plus $0.30 per order for $10 or less and $0.40 above. Fees are in CAD.",
  processFlowTitle: "How to start selling on eBay Canada",
  processFlow: ["Create and verify your account", "Choose what to sell", "Check CAD fees", "List and ship", "Get paid and review"],
  sections: [
    {
      heading: "1. The short version",
      paragraphs: [
        "Here is the full path in six lines. Each line has its own section below.",
      ],
      bullets: [
        "Create an eBay account and verify it. eBay does this during your first listing.",
        "Choose what to sell and check sold prices.",
        "Work out your fees in Canadian dollars.",
        "Create a clear listing with good photos.",
        "Buy a shipping label, pack and post the item.",
        "Get paid into your chequing account and watch your seller performance.",
      ],
    },
    {
      heading: "2. Create your account and start your first listing",
      paragraphs: [
        "eBay Canada's selling page tells you to click List an item to start. eBay walks you through creating and verifying the account during your first listing. Have your payment account details ready. Expect a call or text to your phone for verification.",
        "Listing is free up to a monthly allowance. You pay when an item sells. We explain the allowance in section 4.",
        "A tip from us, not from eBay: use the same name on your eBay account and on your bank account. A mismatch is a common reason for payout delays. eBay's payout page says Returned or Blocked statuses usually mean wrong bank details or extra verification.",
        "We could not find a Canadian eBay page that listed every identity document for registration. Follow the prompts on screen. If you want help, use the contact options in your account rather than third-party sites.",
      ],
    },
    {
      heading: "3. Decide what to sell",
      paragraphs: [
        "Most new sellers start with things they own. That is fine. Learn the steps with low risk, then think about buying stock to resell.",
        "Whatever you sell, check what buyers paid, not what sellers hope to get. Search for the exact item, filter to sold items, and note the price range for the same condition. Our guide on how to find eBay sold items shows how. In Seller Hub, Product Research can show more.",
        "Think about Canada. The country is big. Shipping a heavy item from one end to the other can cost more than the item. Weigh and measure first, then check the label price before you set a price. For more on pricing, see how to price items on eBay.",
        "If you plan to buy stock from a supplier, read our guide on whether you can dropship on eBay. It explains the rules in simple language.",
        "Before you buy stock, check eBay's prohibited and restricted items policy for your product. We did not verify the full list for this guide.",
      ],
    },
    {
      heading: "4. eBay Canada fees, in Canadian dollars",
      paragraphs: [
        "eBay Canada's fee page lists all fees in Canadian dollars. These figures are for most categories. Other categories have different rates, so check the page for your category.",
      ],
      table: {
        caption: "eBay Canada fees for most categories (CAD, without a Store)",
        headers: ["Fee", "Amount", "Note"],
        rows: [
          ["Free listings", "250 a month", "More if you have an eBay Store."],
          ["Insertion fee after the allowance", "$0.30 per listing", "Most categories. See the note below."],
          ["Final value fee", "13.6% of the total sale up to $7,500 per item", "Plus 2.35% on any part above $7,500."],
          ["Per-order fee", "$0.30 for orders of $10.00 or less", "$0.40 for orders over $10.00."],
          ["International fee", "0.4% to the US, 1% to other countries", "For Canadian-registered sellers not using eBay International Shipping. Waived with eBay International Shipping."],
          ["Seller currency conversion charge", "3.25%", "For Canadian-registered addresses."],
        ],
      },
      subsections: [
        {
          heading: "A note on the insertion fee",
          paragraphs: [
            "eBay Canada's help page lists the insertion fee at $0.30. A general selling page on the same site shows $0.35. The two pages do not agree. We use the help page here, because it is the fee page. Check the fee shown in your own listing form before you publish.",
          ],
        },
        {
          heading: "Why category matters: examples",
          paragraphs: [
            "The 13.6% rate is for most categories. eBay Canada's January 2025 fee update lists other rates for sellers without a Store, effective for items sold on or after 3 March 2025. Books and magazines, movies and TV, and music (excluding vinyl) are 15.3%. Guitars and basses are 6.7%. Athletic shoes under $150 are 13.6%, while athletic shoes of $150 or more stay at 8%. Heavy equipment and similar business and industrial items are 3%.",
            "Rates can change, so check the live fee page for your category before you buy stock. A 1.7 point difference between 13.6% and 15.3% on a $20 book is about 34 cents, but across hundreds of sales it adds up. Use the fee calculator and enter the rate that applies to you.",
          ],
        },
        {
          heading: "What the final value fee is charged on",
          paragraphs: [
            "The final value fee applies to the total sale amount. eBay Canada's page says that includes shipping collected from the buyer, handling, sales tax and other applicable fees. Some exceptions apply to shipping, such as when a cheaper domestic option is offered, or when you use eBay International Shipping.",
            "This surprises people. Canadian sales tax is part of the fee base. So a $50 item with tax can have a fee base higher than $50.",
            "The Seller Centre also says the final value fee ranges from 2.5% to 15.3% depending on the category. Always check your own category.",
          ],
        },
      ],
    },
    {
      heading: "5. A worked example: what you keep",
      paragraphs: [
        "These numbers are plain arithmetic at the 13.6% rate. We assume no tax and no international sale, to keep it simple. They are not a promise for your category.",
      ],
      table: {
        caption: "Fees on four order totals (CAD, 13.6% category, our arithmetic)",
        headers: ["Order total", "Final value fee", "Per-order fee", "Total fees", "You receive before costs"],
        rows: [
          ["$20.00", "$2.72", "$0.40", "$3.12", "$16.88"],
          ["$50.00", "$6.80", "$0.40", "$7.20", "$42.80"],
          ["$100.00", "$13.60", "$0.40", "$14.00", "$86.00"],
          ["$200.00", "$27.20", "$0.40", "$27.60", "$172.40"],
        ],
      },
      subsections: [
        {
          heading: "From fees to profit",
          paragraphs: [
            "Say you sell an item for $40 with shipping included in the price. The fee is $5.44 plus $0.40, which is $5.84. eBay leaves you $34.16. If the item cost you $15 and the shipping label costs $8, your profit is $34.16 minus $23, which is $11.16.",
            "That is 27.9% of the $40 sale. The sum took ten seconds. Do it before you list. Our fee calculator and profit calculator do this for you.",
          ],
        },
        {
          heading: "Selling to the US",
          paragraphs: [
            "If you ship an item to a US buyer without using eBay International Shipping, the international fee is 0.4% of the total sale. On a $60 sale, that is $0.24. The domestic fees are $8.16 plus $0.40, which is $8.56. With the international fee, you pay $8.80 in fees. For other countries the fee is 1%, which is $0.60 on $60.",
            "Using eBay International Shipping removes the international fee for Canadian-registered sellers, per eBay's page. Check the shipping terms and costs before you choose.",
          ],
        },
      ],
    },
    {
      heading: "6. eBay Stores in Canada: what they cost and what they save",
      paragraphs: [
        "A Store is a monthly subscription. eBay Canada lists three plans. All prices are in Canadian dollars.",
      ],
      table: {
        caption: "eBay Canada Store plans (CAD)",
        headers: ["Plan", "Monthly price", "Price per month if paid yearly", "Fixed-price zero insertion fee listings", "Insertion fee after allowance (fixed price)"],
        rows: [
          ["Basic", "$24.95", "$19.95", "1,000 in all categories, plus 10,000 in select categories", "$0.20"],
          ["Premium", "$74.95", "$59.95", "10,000 in all categories, plus 50,000 in select categories", "$0.10"],
          ["Anchor", "$349.95", "$299.95", "25,000 in all categories, plus 75,000 in select categories", "$0.05"],
        ],
      },
      subsections: [{ heading: "What a Store does to your fees", paragraphs: [
        "Store subscribers also get lower final value fees in many categories. eBay's January 2025 fee update shows that, from March 2025, most categories cost 13.6% without a Store and 12.7% with a Basic or higher Store. The Store fees page says all three plans share the same category rates. For All other categories it lists 12.7% of the sale total up to $2,500, plus 2.35% on the part above $2,500.",
        "Some categories differ. For example, books and magazines are 15.3% for both, and some electronics categories have lower Store rates. Check your own category on eBay's fee pages.",
      ] }],
    },
    {
      heading: "7. When a Store pays for itself",
      paragraphs: [
        "Let us do the sum for a Basic Store on the most common category rates. The saving is the gap between 13.6% and 12.7%. That gap is 0.9 percentage points of your total sales.",
        "At the monthly price of $24.95, you need about $2,772 in monthly sales (24.95 divided by 0.009) before the lower rate alone covers the subscription. At the yearly price of $19.95 a month, the figure is about $2,217. These sums use the rate gap only.",
        "Now add listing allowances. A Store gives 1,000 free fixed-price listings, against 250 without one. If you would pay $0.30 each for the extra 750, that could be worth $225 a month. But only count it if you really list that many items. Most beginners do not.",
        "A simple example: you sell $500 a month in one category, as ten orders of $50. With no Store, each order costs $7.20 in fees, which is $72.00 in total. With a Store at 12.7%, each order costs $6.75, which is $67.50 in total. The saving is $4.50. That does not pay for a $24.95 plan. So wait.",
        "The rule is simple. A Store is for sellers with steady, higher sales or many listings. Not for beginners. Use the break-even calculator to test your own numbers before you subscribe.",
      ],
    },
    {
      heading: "8. Create a good listing",
      paragraphs: [
        "eBay Canada's selling page gives clear advice. We repeat it and add detail.",
      ],
      bullets: [
        "Photographs: use your smartphone in a well-lit spot. Shoot from several angles. Show any blemishes.",
        "Title: include brand, model, size and colour. Avoid all caps.",
        "Format: choose Buy It Now or Auction.",
        "Price: use the suggested price, or check similar sold items yourself.",
        "Best Offer: you can add it to let buyers make offers, at no extra cost.",
        "Item specifics: fill in what eBay asks, and only what you can prove.",
      ],
      subsections: [
        {
          heading: "Return policy",
          paragraphs: [
            "Set your return policy before you list. eBay's seller rules differ by site, so check the Canadian return policy page for your own rules. Our return cost calculator shows how a return rate cuts profit.",
          ],
        },
      ],
    },
    {
      heading: "9. Shipping from Canada",
      paragraphs: [
        "eBay Canada's page says that after a sale, you buy an eBay label, which is pre-filled with the buyer's address. eBay says labels are discounted compared with post-office retail rates. You can use the shipping calculator to estimate costs.",
        "For local sales, you can offer local pickup. The buyer receives a QR code and a 6-digit code to confirm the sale in the app.",
        "Weigh and measure the packed item before you set the price. A parcel that costs $15 to ship can wipe out a $20 sale. Remember that eBay also charges its fee on the shipping you collect.",
        "Our guide on free shipping or buyer pays compares the two approaches. Our shipping profit calculator shows both side by side.",
      ],
    },
    {
      heading: "10. How and when you get paid",
      paragraphs: [
        "These facts come from eBay Canada's payouts help page.",
      ],
      bullets: [
        "Payouts go to a linked chequing account. Savings accounts and PayPal cannot receive them.",
        "The default schedule is daily. You can change it to weekly, biweekly or monthly under Payments, then Payout Settings in Seller Hub.",
        "Sale proceeds usually become Available for payout about 1 day after the buyer's payment is confirmed. Holds can make this longer.",
        "A daily payout starts about 2 days after payment is confirmed. Funds then take 1 to 3 business days to clear.",
        "Weekly payouts go out on Tuesdays and cover Monday to Sunday of the previous week. Biweekly payouts go out every second Tuesday. Monthly payouts go out on the first Tuesday of the month.",
        "You can withdraw on demand on weekly, biweekly or monthly schedules, but not on daily. Funds in Processing or On hold cannot be withdrawn.",
      ],
      subsections: [
        {
          heading: "Currency",
          paragraphs: [
            "If a buyer pays in another currency, it is converted into your payout currency at the rate at the time of sale. That rate also applies to refunds. eBay's page does not explain CAD against USD bank account rules, so check your account settings. Remember the 3.25% seller currency conversion charge listed on the fee page.",
          ],
        },
        {
          heading: "If a payout shows Returned or Blocked",
          paragraphs: [
            "eBay says this usually means your bank details are wrong or extra verification is needed. Fix the detail named in your account, then wait for the next payout.",
          ],
        },
      ],
    },
    {
      heading: "11. Selling limits for new sellers",
      paragraphs: [
        "New sellers often have limits. eBay Canada's help page says selling limits help sellers grow in a manageable way. Active and sold listings count toward your monthly limit, and Good 'Til Cancelled listings count too. You can see your limit in Seller Hub: open the Overview page and scroll to Monthly limits.",
        "eBay says it reviews accounts monthly and adjusts limits automatically based on sales volume and buyer feedback. You can request an increase through the link in the message eBay sends when you near the limit, or on the help page. Strong performance helps. Sellers new to a category may also face limits there, and most are removed once you can fulfil orders and follow policies.",
        "Do not list items in the wrong category to get around a limit. eBay says this breaks its search and browse manipulation policy.",
      ],
    },
    {
      heading: "12. Taxes",
      paragraphs: [
        "Taxes depend on your situation. We could not verify Canadian tax rules on eBay's pages, so we do not state any thresholds. Here is what we can say safely.",
        "eBay Canada's fee page says that the final value fee applies to the sale total, which includes sales tax. That means tax collected on a sale is part of the fee base.",
        "Income from selling may be taxable. Speak to the Canada Revenue Agency or a qualified accountant about income tax and sales tax registration. Keep clear records: every sale, every fee, every shipping label and every purchase of stock.",
      ],
    },
    {
      heading: "13. Store or no Store: a quick table",
      paragraphs: [
        "This table shows how much the lower final value fee saves at different monthly sales levels, and what is left after the Basic Store price. We use only the gap between 13.6% and 12.7%, which is 0.9 percentage points. We ignore listing allowances and every other benefit, so it is a floor, not the full picture. It only applies to categories where those two rates apply.",
      ],
      table: {
        caption: "Basic Store saving on final value fees alone (CAD, our arithmetic)",
        headers: ["Monthly sales", "Fee saving (0.9%)", "Left after $24.95 monthly plan", "Left after $19.95 yearly-plan price"],
        rows: [
          ["$1,000", "$9.00", "-$15.95", "-$10.95"],
          ["$2,772", "$24.95", "$0.00", "$5.00"],
          ["$5,000", "$45.00", "$20.05", "$25.05"],
          ["$10,000", "$90.00", "$65.05", "$70.05"],
        ],
      },
      subsections: [
        {
          heading: "How to use the table",
          paragraphs: [
            "Look at your last three months of sales. If you are well below the break-even row, the Store does not pay on fees alone. If you are above it, it starts to. Then look at the listing allowance and your real needs. A yearly price is cheaper per month, but you commit for longer, so read the terms on eBay's Store pages first.",
          ],
        },
      ],
    },
    {
      heading: "14. Your first sale: a day-of checklist",
      paragraphs: [
        "When the first sale arrives, many new sellers feel unsure. Follow these steps in order.",
        "First, open Orders in Seller Hub or My eBay and check the order. Make sure it is paid. Second, check the buyer's address on the order. Third, buy the shipping label through eBay, which pre-fills the address. Fourth, pack the item well and add padding. Fifth, drop it off or arrange pickup and make sure the tracking uploads to the order.",
        "Then wait for delivery. If the buyer messages, reply quickly and politely. Keep every message inside eBay. After delivery, check your payout status in the Payments tab. If it shows On hold or Blocked, read the message and fix what it names.",
        "Finally, write down the sale. Item cost, sale price, fees and label cost. Within a few sales, you will see which items make real profit and which only look good.",
      ],
    },
    {
      heading: "15. A simple plan for your first 30 days",
      paragraphs: [
        "A plan keeps you from drifting.",
      ],
      bullets: [
        "Days 1 to 3: List an item to start. Verify your account. Add payment details.",
        "Days 4 to 7: Choose 5 to 10 items. Check sold prices. Work out profit with the fee calculator.",
        "Days 8 to 14: List them with clear photos. Weigh each parcel.",
        "Days 15 to 25: Ship fast. Reply fast. Keep your records.",
        "Days 26 to 30: Review fees and profit. Check your selling limit. Decide what to list next.",
      ],
    },
    {
      heading: "16. Mistakes to avoid",
      paragraphs: [
        "These are the usual errors for new Canadian sellers.",
      ],
      bullets: [
        "Forgetting that fees are charged on tax and shipping.",
        "Forgetting the per-order fee on cheap items.",
        "Not allowing for the 3.25% currency conversion charge if you deal in other currencies.",
        "Taking a Store before your sales justify it.",
        "Not weighing the parcel before setting shipping.",
        "Pricing from active listings instead of sold ones.",
        "Using a bank account in a different name.",
        "Ignoring a payout hold message.",
      ],
    },
    {
      heading: "17. Frequently asked questions",
      paragraphs: [
        "How much does it cost to sell on eBay Canada? For most categories, the final value fee is 13.6% of the total sale up to $7,500, plus $0.30 per order for $10 or less and $0.40 above. You get 250 free listings a month. All fees are in Canadian dollars.",
        "Is it free to list on eBay Canada? Listing is free up to 250 a month. After that the fee page lists $0.30 per listing in most categories. You pay the other fees when the item sells.",
        "Are fees charged on shipping and tax? Yes. eBay Canada's page says the final value fee applies to the total sale amount, which includes shipping, handling and sales tax.",
        "How does eBay pay Canadian sellers? Into a linked chequing account. The default is a daily payout. You can switch to weekly, biweekly or monthly.",
        "How long do payouts take? Funds usually become available about 1 day after payment is confirmed. A daily payout starts about 2 days after confirmation and takes 1 to 3 business days to clear.",
        "Do I need a Store? No. A Store lowers the final value fee in many categories and adds free listings, but you need enough sales to cover the cost. We show the sums above.",
        "Why can't I list more items? You may have hit a monthly selling limit. Check Seller Hub, Overview, Monthly limits, and request an increase if you qualify.",
        "Do I pay tax on eBay income in Canada? You may. We could not verify tax rules on eBay's pages. Speak to the Canada Revenue Agency or an accountant.",
      ],
    },
  ],
  tools: [
    { label: "eBay fee calculator", href: "/free-tools/ebay-fee-calculator" },
    { label: "Profit calculator", href: "/free-tools/profit-margin-calculator" },
    { label: "Break-even calculator", href: "/free-tools/ebay-break-even-calculator" },
    { label: "eBay return cost calculator", href: "/free-tools/ebay-return-cost-calculator" },
  ],
  sources: [
    { label: "eBay Canada: Selling fees", url: "https://www.ebay.ca/help/selling/fees-credits-invoices/selling-fees-managed-payments-sellers?id=4822", checkedAt: "2026-12-22" },
    { label: "eBay Canada Seller Centre: Seller fees", url: "https://www.ebay.ca/sellercentre/selling/seller-fees", checkedAt: "2026-12-22" },
    { label: "eBay Canada: Store selling fees", url: "https://www.ebay.ca/help/selling/selling-fees/store-fees?id=4809", checkedAt: "2026-12-22" },
    { label: "eBay Canada Seller Centre: Final value fee changes (January 2025)", url: "https://www.ebay.ca/sellercentre/resources/seller-updates/2025-january/final-value-fees", checkedAt: "2026-12-22" },
    { label: "eBay Canada: Selling on eBay", url: "https://www.ebay.ca/sl/sell", checkedAt: "2026-12-22" },
    { label: "eBay Canada: Getting paid for items you've sold", url: "https://www.ebay.ca/help/selling/selling-getting-paid/get-paid-managed-payments-seller?id=4814", checkedAt: "2026-12-22" },
    { label: "eBay Canada: Selling limits", url: "https://www.ebay.ca/help/selling/listings/selling-limits?id=4107", checkedAt: "2026-12-22" },
    { label: "eBay Canada Seller Centre: How to sell", url: "https://www.ebay.ca/sellercentre/selling/how-to-sell", checkedAt: "2026-12-22" },
  ],
  screenshotRequirements: [],
};
