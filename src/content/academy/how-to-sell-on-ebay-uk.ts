import type { GrowthGuide } from "@/content/growth-guides";

// Facts: eBay.co.uk selling page, business seller fees, payouts help page, seller performance policy, return policy page, business account page and VAT page, checked 22 December 2026. Examples are plain arithmetic.
export const guide: GrowthGuide = {
  slug: "how-to-sell-on-ebay-uk",
  title: "How to Sell on eBay UK: Private and Business Sellers",
  description: "How to sell on eBay UK step by step: private or business account, free selling rules, fees with worked examples, getting paid, VAT and your first listing.",
  primaryKeyword: "how to sell on ebay uk",
  region: "United Kingdom",
  status: "published",
  datePublished: "2027-05-06T06:00:00Z",
  dateModified: "2026-12-22",
  topic: "Start selling",
  readingMinutes: 16,
  lead: "Selling on eBay UK works very differently depending on whether you are a private seller or a business. Private sellers can now sell for free in most categories. Business sellers pay fees by category. Which one are you? That one choice changes your fees, your payouts and your VAT. This guide explains both paths in plain words, using eBay UK's own pages checked on 22 December 2026.",
  introSummary: "To sell on eBay UK, tap List an item, create and verify your account, add payment details and write your listing. eBay says it is free for UK-based private sellers to sell in most categories, with up to 300 free listings a month. Business sellers pay a category fee plus a per-order fee.",
  processFlowTitle: "How to start selling on eBay UK",
  processFlow: ["Choose private or business", "Create and verify your account", "Check your fees", "List your item", "Post it and get paid"],
  sections: [
    {
      heading: "1. Private seller or business seller: the first choice",
      paragraphs: [
        "On eBay UK you sell either as a private seller or as a business. eBay's business account page explains the difference. A private account suits casual selling, such as clearing out things you no longer want. A business account is for selling in large quantities, selling things you made or bought to resell, or running a business outside eBay.",
        "This is not a small detail. Private and business sellers have different fee rules, different payout rules and different legal duties. Business sellers must follow eBay's business seller policies and may have VAT to think about.",
        "If you are unsure, think about how you act, not what you call yourself. If you buy things in order to sell them, you are probably trading. If you sell your own used things now and then, you are probably private. HMRC may treat regular selling for profit as trading. Check gov.uk or ask an adviser. We cannot give tax advice.",
        "If you start as a private seller and later switch, eBay says existing listings that sell after the change are charged business fees. So switch before you list your stock, not after.",
      ],
    },
    {
      heading: "2. Create your account",
      paragraphs: [
        "To start, go to eBay UK and select List an item. eBay's page says it helps you create and verify your account, and set up payment details, during your first listing. Have your payment account details ready. Be ready for a call or text to verify your phone.",
        "To open a business account, choose the business option on the registration page. eBay then asks for more details, such as your business name, business type and address. The business name should match your records. If you have a limited company, eBay's VAT page says your eBay business name, registered address and VAT details should match HMRC and Companies House records. A name change may mean extra payment verification, which could affect your payouts.",
        "You can also list through the eBay app or by scanning a QR code on the selling page. Use a strong password and an email you control.",
      ],
    },
    {
      heading: "3. Fees for private sellers",
      paragraphs: [
        "eBay UK's selling page says: starting 1 October 2024, it is free to sell for UK-based private sellers. You pay no transaction fees when an item sells. This applies to all categories except motors, which means cars, motorcycles and other vehicles.",
        "Private sellers can list up to 300 items free each month. After that, each listing costs 35p. Extra charges can apply for optional listing upgrades, or if the item sells or ships to a buyer in another country.",
        "Here is what that means in a simple sum. You sell an old coat for £40. A private seller pays no sale fee, so eBay does not take a cut for the sale. You may still pay for extras you choose, so read the screen before you confirm.",
        "Fees for private sellers are on a separate eBay page that we could not read in full. Always check the fee screen in your listing before you publish.",
      ],
    },
    {
      heading: "4. Fees for business sellers",
      paragraphs: [
        "Business sellers pay a final value fee, which is a percentage that depends on the category, plus a per-order fee. eBay UK's business fee page lists the per-order fee as £0.30 for orders of £10.00 or less and £0.40 for orders above £10.00. There is also a regulatory operating fee of 0.35% of the total sale amount.",
        "Here are examples of category rates from that page. They exclude VAT. Check the page for your category before you rely on them.",
      ],
      table: {
        caption: "Examples of final value fee rates for UK business sellers",
        headers: ["Category", "Rate", "Note"],
        rows: [
          ["Books, Comics and Magazines", "9.9%", "Plus per-order and regulatory fees."],
          ["Clothes, Shoes and Accessories", "11.9%", "Plus per-order and regulatory fees."],
          ["Business, Office and Industrial", "12.5%", "Plus per-order and regulatory fees."],
          ["Everything Else", "12.9%", "Plus per-order and regulatory fees."],
          ["Jewellery and Watches", "14.9%", "Up to £1,000, per eBay's page."],
        ],
      },
      subsections: [
        {
          heading: "A worked example for a business seller",
          paragraphs: [
            "You sell a £40 item in Everything Else, with postage included in the total. We assume the fees apply to the total the buyer pays. The final value fee is 12.9% of £40, which is £5.16. The regulatory operating fee is 0.35% of £40, which is £0.14. The per-order fee is £0.40. Total fees are £5.70, and you keep £34.30 before your own costs.",
            "Take a £25 book. At 9.9%, the fee is £2.48. The regulatory fee is £0.09 and the per-order fee is £0.40. The total is £2.96 after rounding. You keep £22.04.",
            "Take a £40 clothing item. At 11.9%, the fee is £4.76. Add £0.14 and £0.40, and the total is £5.30. You keep £34.70.",
            "These sums exclude VAT on fees, postage costs and your item cost. For business sellers, VAT matters. See our guide on eBay VAT for UK sellers.",
          ],
        },
        {
          heading: "Other business fees to know",
          paragraphs: [
            "The same fee page lists a dispute fee of £14 per dispute and a seller currency conversion charge of 2.75% for UK-registered sellers. Optional upgrades cost extra, for example £2 for a subtitle and £2.50 for Gallery Plus. Sellers with low performance ratings can pay extra percentage points.",
            "If you ship outside the UK and do not use eBay International Shipping, an international fee applies: 1.05% for the Eurozone and Northern Europe, 1.8% for the US and Canada, and 2.0% for all other countries. No international fee applies to eligible items shipped through eBay International Shipping from a UK-registered address.",
          ],
        },
      ],
    },
    {
      heading: "5. Listing allowances and Shop plans",
      paragraphs: [
        "Business sellers without a Shop pay 30p for each additional fixed-price listing, according to eBay's fee page. A Shop is an optional monthly subscription with free listings. The prices are Basic £27, Featured £77 and Anchor £437 a month, excluding VAT.",
        "Do not rush to subscribe. A small seller may pay less without one. We show the sums in our guide to eBay store subscriptions in the UK. As a rule from our own arithmetic, Basic beats no Shop on listing fees alone at about 90 fixed-price listings a month, if you would otherwise pay 30p each.",
      ],
    },
    {
      heading: "6. Decide what to sell",
      paragraphs: [
        "Pick items you can price with confidence. Start with things you know. Then check what buyers actually paid, not what sellers are asking. Search for your item, filter to sold items, and write down the price range of items in the same condition. Our guide on how to find eBay sold items shows the steps.",
        "Business sellers have extra duties. If you sell new goods to consumers, eBay's return policy page says you must state in your listing whether you accept returns and on what terms. We did not find a UK legal return period stated on that page, so check gov.uk for your legal duties as a business seller.",
        "Before you buy stock, check that the item is allowed on eBay. Some items are restricted. Read eBay's prohibited and restricted items policy for your product.",
      ],
    },
    {
      heading: "7. Create your first listing",
      paragraphs: [
        "eBay UK's selling page lists three steps for a listing. We add practical detail to each.",
      ],
      subsections: [
        {
          heading: "Create a quality listing",
          paragraphs: [
            "eBay says to use recommended title terms, include specific details, take well-lit photos from several angles, and promote the listing. Put the brand, model, size and colour in the title. Take photos in daylight. Show flaws. Add item specifics, as our guide on matching item specifics explains.",
          ],
        },
        {
          heading: "Choose your price and format",
          paragraphs: [
            "eBay shows a recommended price based on recent similar sales. You can choose Buy It Now or an auction. Auctions can use a lower starting price to attract interest. Best Offer lets buyers make offers that you can accept or decline.",
            "Use the recommended price as a guide, then check your own sums. Our guide on how to price items on eBay and the break-even calculator help you see the lowest price that still pays.",
          ],
        },
        {
          heading: "Choose collection or delivery",
          paragraphs: [
            "You can offer collection in person, delivery by a carrier you choose, or both. eBay says Simple Delivery lets eBay handle postage labels for you. Weigh and measure your parcel first so you can price postage correctly.",
          ],
        },
      ],
    },
    {
      heading: "8. How you get paid as a private seller",
      paragraphs: [
        "Private sellers get paid into an eBay balance. eBay's payout page says that proceeds show as Pending and go into your eBay balance. You then withdraw to your bank, which can take 0 to 4 business days.",
        "When does the money become available? eBay lists these cases for private sellers.",
      ],
      table: {
        caption: "When private seller funds become available",
        headers: ["Case", "When funds are available"],
        rows: [
          ["Tracked item", "2 calendar days after delivery is confirmed."],
          ["Untracked item, or tracked item without delivery confirmation", "14 calendar days after the order date."],
          ["Tracked order under £750 with positive feedback after delivery", "Instantly."],
          ["Order of £10 or less with positive feedback", "Instantly (not for Authenticity Guarantee, eBay International Shipping or Global Shipping Programme orders)."],
          ["Local collection", "Within 24 hours of the buyer's code being entered or QR code scanned."],
        ],
      },
      subsections: [
        {
          heading: "Faster payout for private sellers",
          paragraphs: [
            "From 6 August 2025, eBay lists criteria for faster payouts. You need at least 10 completed sales totalling £150 or more in the last 5 years. Sales with refunds, returns, chargebacks, cancellations or cases do not count. You can have no more than 2 open requests, cases or transaction defects in the last 12 months. If you qualify, funds typically arrive in your eBay balance within 24 hours of payment. You can track your progress in the Payments tab.",
            "This is why tracking matters. An untracked parcel can leave your money pending for 14 days. A tracked parcel can pay out 2 days after delivery.",
          ],
        },
      ],
    },
    {
      heading: "9. How you get paid as a business seller",
      paragraphs: [
        "Business sellers are paid into a linked UK bank account. eBay's page gives these facts.",
      ],
      bullets: [
        "Sales proceeds show as Processing funds and typically become Available for payout 24 hours after you confirm the buyer's payment, unless the order is on hold.",
        "Payouts are daily by default. You can switch to weekly, fortnightly or monthly in Payments, then Payout Settings.",
        "Weekly payouts go out on Tuesdays. Fortnightly payouts go out every second Tuesday. Monthly payouts go out on the first Tuesday of the month.",
        "You can withdraw on demand, except on daily payouts, which are already the fastest option.",
        "Once sent, funds can take up to 4 business days to clear in your bank.",
        "Holds can lengthen the timeline. Use Track your funds on the help page to check.",
      ],
      subsections: [
        {
          heading: "If a payout is Returned or Blocked",
          paragraphs: [
            "eBay says a Returned or Blocked status usually means your bank details are wrong or extra verification is needed. Check that the account name matches the name on your eBay account.",
          ],
        },
      ],
    },
    {
      heading: "10. VAT in one page",
      paragraphs: [
        "All prices on eBay.co.uk are shown including VAT. The standard UK rate is 20%. If your business is VAT-registered, you must display your VAT number in connection with your listings, and you give eBay a gross price and a separate VAT rate.",
        "If you are not registered, you do not enter a VAT number. Check gov.uk for the registration threshold. We do not print it, because it can change.",
        "Here is a quick sum. A VAT-registered seller lists at £120 gross. At 20%, the net price is £100 and the VAT is £20. eBay pays the seller the net amount and passes the VAT to the tax authority.",
        "Our full guide on eBay VAT explains imports, the £135 line, margin schemes and refunds.",
      ],
    },
    {
      heading: "11. Seller levels on eBay UK",
      paragraphs: [
        "eBay UK rates business sellers as Top Rated, Above Standard or Below Standard. It evaluates them on the 20th of each month. If you have more than 400 transactions in the past 3 months, it uses those. Otherwise it uses all of your transactions from the last 12 months.",
        "To stay above the minimum, your defect rate must be up to 2%, and cases closed without your resolution must be 2 or 0.3% of transactions, whichever is higher.",
        "Top Rated needs a defect rate of 0.5% or less, late delivery of 5 or 3% or less, an account active for at least 90 days, and at least 100 transactions and £1,000 in sales to UK and Irish buyers over 12 months. The seller must also be registered as a business seller.",
        "Below Standard can bring lower search ranking, no Promoted Listings, possible payment holds and possibly higher fees. Appeals are possible within 30 days of eBay's decision on a case.",
      ],
    },
    {
      heading: "12. Returns",
      paragraphs: [
        "eBay UK's return policy page says you need to state whether you accept returns, and under what conditions, and the policy must be clearly shown in your listings. It also gives these timings: if tracking shows a return was delivered but not refunded, eBay may refund automatically after 2 business days. If you use return merchandise authorisation, you have 3 business days to provide a return label before the return is accepted automatically.",
        "Our return cost calculator shows how a return rate eats into profit. Decide your policy before you list, not after the first request.",
      ],
    },
    {
      heading: "13. A starter plan for your first month",
      paragraphs: [
        "Use this plan to avoid wasted effort.",
      ],
      bullets: [
        "Week 1: Decide private or business. Create your account. Add payment details.",
        "Week 1: Choose 5 to 10 items. Check sold prices.",
        "Week 2: Photograph and list. Weigh each parcel. Set postage.",
        "Week 2: Choose your return policy.",
        "Weeks 3 and 4: Answer messages quickly. Post on time. Upload tracking.",
        "End of month: Check your payouts, your fees and your profit. Adjust.",
      ],
    },
    {
      heading: "14. Mistakes new UK sellers make",
      paragraphs: [
        "These come up again and again.",
      ],
      bullets: [
        "Selling as a private seller when the activity is really a business.",
        "Forgetting that business fee pages exclude VAT.",
        "Not tracking parcels, which delays private payouts to 14 days.",
        "Pricing from active listings instead of sold ones.",
        "Ignoring the regulatory fee and per-order fee on cheap items.",
        "Subscribing to a Shop too early.",
        "Not stating a return policy.",
        "Using a business name that does not match official records.",
      ],
    },
    {
      heading: "15. Private and business selling side by side",
      paragraphs: [
        "This table puts the facts from eBay UK's pages in one place. Use it to decide which account fits you.",
      ],
      table: {
        caption: "Private and business selling on eBay UK, from eBay's pages",
        headers: ["Topic", "Private seller", "Business seller"],
        rows: [
          ["Selling fees", "Free to sell in all categories except motors, per eBay.", "Category final value fee, plus a per-order fee of £0.30 or £0.40 and a 0.35% regulatory fee."],
          ["Free listings", "Up to 300 a month, then 35p each.", "Depends on Shop plan. Additional fixed-price listings cost 30p without a Shop."],
          ["Where money goes", "eBay balance, then withdraw to bank.", "Linked UK bank account."],
          ["Payout speed", "2 days after delivery for tracked items, or 14 days after order for untracked.", "Available about 24 hours after payment is confirmed. Daily by default."],
          ["VAT", "Not applicable unless you are registered.", "Show your VAT number if registered. Prices show VAT included."],
          ["Seller levels", "eBay's Top Rated page says the seller must be registered as a business.", "Top Rated, Above Standard and Below Standard."],
          ["Rules", "Casual selling of your own items.", "Must follow business seller policies."],
        ],
      },
    },
    {
      heading: "16. Five checks before you press List",
      paragraphs: [
        "Run through these every time you list a new type of item. They take two minutes and prevent most early problems.",
        "Check one: is the item allowed? Read eBay's policy for your item type before you list it, especially for branded goods, electronics and anything for children.",
        "Check two: do the sums work? Enter the price, postage and cost into the profit calculator. If the profit is too thin to survive one return, change something.",
        "Check three: can you post it on time? Weigh the parcel, choose a service and decide when you can drop it off. A promise you cannot keep leads to cases.",
        "Check four: is the listing honest? The photos, title, condition and item specifics should all describe the same item. State flaws plainly.",
        "Check five: is your return policy clear? State whether you accept returns and on what terms. eBay says it must be clearly specified in your listings.",
        "When all five pass, publish. When any one fails, fix it first. This habit protects your seller level and your profit from your very first sale.",
      ],
    },
    {
      heading: "17. Frequently asked questions",
      paragraphs: [
        "Is it free to sell on eBay UK? For UK-based private sellers, eBay says it is free to sell in all categories except motors, with up to 300 free listings a month and 35p each after that. Business sellers pay fees.",
        "How much does eBay take from a business seller? It depends on the category. Examples on eBay's page are 9.9% for books, 11.9% for clothes and 12.9% for Everything Else, plus a £0.30 or £0.40 per-order fee and a 0.35% regulatory operating fee. Fees exclude VAT.",
        "Do I need to be a business to sell on eBay UK? No. Private sellers can sell items they own. A business account is for selling in large quantities, reselling, or running a business.",
        "How long does it take to get paid on eBay UK? Business sellers typically have funds available 24 hours after payment is confirmed, then daily payouts can take up to 4 business days to reach the bank. Private seller timing depends on tracking and delivery.",
        "Do I need to pay VAT on eBay? Only if you are VAT-registered or have to be. eBay UK prices show VAT included, and registered sellers must display a VAT number.",
        "Can I sell on eBay without a bank account? eBay says you need payment details set up during your first listing. Check which payout methods your account offers.",
        "Do I pay tax on what I sell? You may need to declare income. eBay's tax policy says sellers may need to declare and pay tax on eBay income and that it cannot give tax advice. Check gov.uk or ask an adviser.",
        "What is the best way to get faster payouts as a private seller? Use tracking. Tracked items are available 2 calendar days after delivery, and sellers who meet eBay's faster payout criteria can see funds within 24 hours of payment.",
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
    { label: "eBay UK: Sell on eBay", url: "https://ebay.co.uk/sl/sell", checkedAt: "2026-12-22" },
    { label: "eBay UK: Fees for business sellers", url: "https://www.ebay.co.uk/help/selling/fees-credits-invoices/selling-fees?id=4809", checkedAt: "2026-12-22" },
    { label: "eBay UK: Shop subscription fees", url: "https://www.ebay.co.uk/help/selling/fees-credits-invoices/store-subscription-fees?id=4809", checkedAt: "2026-12-22" },
    { label: "eBay UK Seller Centre: Create a business account", url: "https://www.ebay.co.uk/sellercentre/selling/create-ebay-business-account", checkedAt: "2026-12-22" },
    { label: "eBay UK: Getting paid for items you've sold", url: "https://www.ebay.co.uk/help/selling/getting-paid/getting-paid-items-youve-sold?id=4814", checkedAt: "2026-12-22" },
    { label: "eBay UK: Seller performance policy for business sellers", url: "https://www.ebay.co.uk/help/policies/selling-policies/seller-performance-policy-business-sellers?id=4347", checkedAt: "2026-12-22" },
    { label: "eBay UK: Setting up your return policy", url: "https://www.ebay.co.uk/help/selling/managing-returns-refunds/setting-return-policy?id=4368", checkedAt: "2026-12-22" },
    { label: "eBay UK: Your VAT obligations", url: "https://www.ebay.co.uk/help/selling/selling/vat-obligations-eu?id=4650", checkedAt: "2026-12-22" },
    { label: "eBay UK: Tax policy", url: "https://www.ebay.co.uk/help/policies/selling-policies/tax-policy?id=4348", checkedAt: "2026-12-22" },
  ],
  screenshotRequirements: [],
};
