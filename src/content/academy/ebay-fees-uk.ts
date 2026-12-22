import type { GrowthGuide } from "@/content/growth-guides";

// Fee figures: eBay.co.uk business and private seller fee pages, last updated by eBay on 1 December 2026, checked 22 December 2026. Business fees are shown by eBay excluding VAT. All examples are plain arithmetic computed by script.
export const guide: GrowthGuide = {
  slug: "ebay-fees-uk",
  title: "eBay Fees UK: Private vs Business Seller Costs",
  description: "eBay fees UK explained: free selling for private sellers, business fees by category, the regulatory fee, VAT and worked examples so you know what you keep.",
  primaryKeyword: "ebay fees uk",
  region: "United Kingdom",
  status: "published",
  datePublished: "2027-01-22T06:00:00Z",
  dateModified: "2026-12-22",
  topic: "Fees",
  readingMinutes: 17,
  lead: "On eBay UK, what you pay depends first on whether you sell as a private seller or as a business. UK private sellers pay no final value fee on most items. Business sellers pay a percentage that depends on the category, a fixed fee per order and a small regulatory fee. This guide gives the rates, the formula and worked examples.",
  introSummary: "UK private sellers pay no final value fee or regulatory operating fee, except on motors. Business sellers pay a category percentage (many are 9.9% to 12.9%), a fixed fee of £0.30 or £0.40 per order, and a 0.35% regulatory operating fee. Business fees are shown excluding VAT.",
  processFlowTitle: "How to work out your eBay UK fees",
  processFlow: ["Private or business seller", "Find your category rate", "Add the per-order fee", "Add the regulatory fee", "Add extras and VAT"],
  sections: [
    {
      heading: "1. The first question: private or business",
      paragraphs: [
        "Before any rate matters, eBay UK asks whether you sell as a private seller or as a business. The two have different fee pages and very different costs.",
        "A UK private seller pays no final value fee and no regulatory operating fee on sales, in all categories except motors. eBay's Seller Centre page says this has applied since 1 October 2024. A UK private seller also pays no per-order fee. That fee applies only to private sellers who live outside the UK.",
        "A business seller pays the full fee set: a final value fee that depends on the category, a fixed per-order fee and a regulatory operating fee. Business fees are shown by eBay excluding VAT.",
        "eBay's business fee page says fees are charged at a different rate if you are not registered as a business on eBay. It also says that if you change from a private to a business account, existing listings that sell after the change are subject to the business fees.",
        "Which type you are depends on how you use eBay and how your account is registered. Selling for profit on a regular basis can make you a business in the eyes of the law. We cannot give legal or tax advice, so check with eBay and with HMRC if you are not sure. This guide explains the fees. It does not tell you which type you are.",
      ],
    },
    {
      heading: "2. What UK private sellers pay",
      paragraphs: [
        "Here are the private seller rules from eBay's UK private seller fees page, last updated by eBay on 1 December 2026.",
      ],
      bullets: [
        "Final value fee and regulatory operating fee: none for UK-based private sellers, excluding motors.",
        "Free listings: 300 a month, or 400 with an eBay Shop subscription. After that, each listing costs 35p. Listing fees are not refunded.",
        "Per-order fee: not charged to UK sellers. It applies only to private sellers who live outside the UK.",
        "Optional upgrades: reserve price is 4% of the reserve (minimum reserve £50, fee capped at £150). A subtitle is £2. Gallery Plus is £2.50 and free in some categories. A second category is 35p.",
        "International fee: 3% of the total sale if the buyer's delivery address is outside the UK. There is no fee if the seller has a UK registered address and uses eBay International Shipping.",
        "Dispute fee: £16.80 per dispute if you are found responsible.",
        "Seller currency conversion charge: 2.75% for UK-registered sellers.",
        "Shop subscription: £19.99 a month. eBay's private seller page says displayed fees include 20% VAT.",
      ],
      subsections: [
        {
          heading: "Motors are different",
          paragraphs: [
            "Cars, motorcycles and vehicles are not part of free selling. eBay's page points to a separate motors fees article. We do not list amounts here, so read that page if you sell vehicles.",
          ],
        },
        {
          heading: "A private seller example",
          paragraphs: [
            "You sell a used coat for £60, and the buyer pays £4 postage. You pay no final value fee and no regulatory fee. You pay no per-order fee. If the listing is within your 300 free listings, the eBay fees are zero. You keep the full £64 before your own costs, such as the label.",
            "Now suppose you sell the same coat to a buyer abroad and do not use eBay International Shipping. The international fee is 3% of the total sale. On a £60 total that is £1.80.",
          ],
        },
      ],
    },
    {
      heading: "3. The three fees a business seller pays on every sale",
      paragraphs: [
        "A business seller pays three fees on a normal sale. We name them the way eBay does.",
        "The final value fee is a percentage of the total sale amount. The percentage depends on the category. eBay says the sale total includes any applicable taxes, and we describe what that means in section 5.",
        "The per-order fee is £0.30 for orders up to £10.00 and £0.40 for orders over £10.00. eBay says it is reduced to 10p for orders up to £10 in some selected listings. These are Collectables listings created on or after 1 February 2022 and Home, Furniture & DIY listings created on or after 19 April 2022.",
        "The regulatory operating fee is 0.35% of the sale total, including postage and taxes. It is charged on top of the final value fee.",
        "In short: total eBay fee = (total sale amount x category rate) + per-order fee + (total sale amount x 0.35%).",
        "All three are shown by eBay excluding VAT. We come back to VAT in section 7.",
      ],
    },
    {
      heading: "4. Business final value fee rates by category",
      paragraphs: [
        "The table below lists the business final value fee rates from eBay UK's business selling fees page, as we checked them on 22 December 2026. Where a row shows an up-to and above rate, eBay says the tiers apply per item.",
        "The table is long, because eBay UK splits many categories into sub-categories with their own rates. Find your category and any sub-category rule that applies, then confirm it on the live page. Rates change, and the live page always wins.",
      ],
      table: {
        caption: "eBay UK business seller final value fee rates (excluding VAT). Source: eBay UK business selling fees page, checked 22 December 2026.",
        headers: ["Category", "Rate on the sale total"],
        rows: [
          ["Antiques; Art; Collectables; Dolls & Bears; Garden & Patio; Health & Beauty; Musical Instruments & DJ Equipment; Pottery, Ceramics & Glass; Sporting Goods; Sports Memorabilia; Stamps; Toys & Games", "10.9% (NFTs in Art, Collectables, Sports Memorabilia and Toys & Games: 5%)"],
          ["Baby", "10.9%"],
          ["Books, Comics & Magazines", "9.9%"],
          ["Business, Office & Industrial", "12.5%"],
          ["Cameras & Photography", "9.9%; Camcorders, Digital Cameras, Film Photography, Lenses & Filters: 6.9% up to £1,000 per item, 3% above"],
          ["Clothes, Shoes & Accessories", "11.9%; Women's Bags & Handbags: 12.9% up to £800, 7% above; Trainers: 11.9%, or 7% if the item price is £100 or more"],
          ["Coins", "10.9% up to £450 per item, 3% above"],
          ["Computers, Tablets & Networking", "9.9%; Desktops, Drives & Storage, Enterprise Networking, Tablets & eBook Readers, Laptops, Printers & Scanners: 6.9% up to £1,000, 3% above"],
          ["Crafts; Event Tickets; Pet Supplies; Wholesale & Job Lots; Everything Else", "12.9%"],
          ["Films & TV; Music; Video Games & Consoles; Sound & Vision", "9.9%"],
          ["Sound & Vision sub-categories: DVD/Blu-ray & Home Cinema, Headphones, Home Audio & HiFi Separates, Televisions", "6.9% up to £1,000, 3% above"],
          ["Video Game Consoles", "6.9% up to £400, 2% above"],
          ["Health & Beauty sub-categories", "Hair Extensions & Wigs 11.9%; Electronic Smoking 12.9%"],
          ["Holidays & Travel", "7.9% up to £650, 3% above"],
          ["Home, Furniture & DIY", "11.9% up to £500, 7.9% above; Appliances and DIY Tools & Workshop Equipment: 6.9% up to £400, 3% above; Furniture, Bath, Other Home Plumbing: 10.9% up to £500, 7.9% to £1,000, 3% above £1,000"],
          ["Jewellery & Watches", "14.9% up to £1,000, 4% above; Watches, Parts & Accessories: 12.9% up to £750, 3% above"],
          ["Mobile Phones & Communication", "9.9%; Mobile & Smart Phones: 6.9% up to £1,000, 3% above"],
          ["Vehicle Parts & Accessories", "9.5% up to £750, 3% above; Tyres, GPS & Sat Nav, Power Tools & Equipment: 6.9% up to £750, 3% above"],
          ["Memorials & Funerals", "11.9%"],
        ],
      },
      subsections: [
        {
          heading: "A note on the table",
          paragraphs: [
            "We grouped categories that share a rate to keep the table readable. If a category you sell in is missing, it most likely sits under Everything Else at 12.9%, but check eBay's live page. Some rows on eBay's page also list a few special cases, such as Power Strips & Surge Protectors, Tents and some NFT rates, which we do not repeat here.",
            "The high-ticket tiers matter. A £1,500 laptop pays 6.9% on the first £1,000 and 3% on the extra £500, not 6.9% on the whole price.",
          ],
        },
      ],
    },
    {
      heading: "5. What counts as the sale total",
      paragraphs: [
        "eBay says the final value fee is calculated on the sale total, and that the total includes any applicable taxes. The regulatory operating fee uses the same base and includes postage. So the fee base is more than the item price.",
        "That has a direct effect. You sell an item for £50 and charge £4 postage. The base is £54, not £50. Both the percentage fee and the regulatory fee are charged on the £54.",
        "The cost of the label you buy does not reduce the base. If you charge £4 and the label costs £5, the fee is based on the £4 you charged, and you cover the £1 gap yourself.",
        "If you offer free postage, the postage is inside your price, and the whole price is the base. That is the simplest case.",
      ],
    },
    {
      heading: "6. Worked examples for a business seller",
      paragraphs: [
        "These examples use a 10.9% category, such as Sporting Goods. The per-order fee is £0.30 up to £10 and £0.40 above. The regulatory fee is 0.35%. We computed every figure by script and show fees excluding VAT.",
      ],
      table: {
        caption: "Business fees in a 10.9% category (excluding VAT, computed by script)",
        headers: ["Sale total", "Final value fee", "Per-order fee", "Regulatory fee", "Total fee", "Left after eBay fees"],
        rows: [
          ["£8.00", "£0.87", "£0.30", "£0.03", "£1.20", "£6.80"],
          ["£20.00", "£2.18", "£0.40", "£0.07", "£2.65", "£17.35"],
          ["£60.00", "£6.54", "£0.40", "£0.21", "£7.15", "£52.85"],
          ["£100.00", "£10.90", "£0.40", "£0.35", "£11.65", "£88.35"],
          ["£500.00", "£54.50", "£0.40", "£1.75", "£56.65", "£443.35"],
          ["£1,000.00", "£109.00", "£0.40", "£3.50", "£112.90", "£887.10"],
        ],
      },
      subsections: [
        {
          heading: "Reading the table",
          paragraphs: [
            "On a £100 sale the three fees add up to £11.65, which is 11.65% of the sale. The per-order fee is a small part of that. On an £8 sale the total is £1.20, which is 15% of the sale. Low-value sales carry a higher effective rate, because the per-order fee is fixed.",
            "Look at the £60 row. The item is £55 and the postage is £5. The base is £60. The final value fee is £6.54. The regulatory fee is £0.21 and the per-order fee is £0.40. The total is £7.15, so you keep £52.85 before the item cost and the label.",
          ],
        },
        {
          heading: "A tiered example",
          paragraphs: [
            "A laptop sells for £1,200. In the laptops category, 6.9% applies up to £1,000 per item and 3% above. The first £1,000 pays £69.00. The extra £200 pays £6.00. The final value fee is £75.00. Add £0.40 for the order and 0.35% of £1,200, which is £4.20. The total is £79.60, which is about 6.6% of the sale.",
          ],
        },
      ],
    },
    {
      heading: "7. How category rates change the fee on a £100 sale",
      paragraphs: [
        "This table shows what a £100 sale costs at five common rates. Each row includes the £0.40 per-order fee and £0.35 regulatory fee.",
      ],
      table: {
        caption: "Total business fee on a £100 sale (excluding VAT, computed by script)",
        headers: ["Rate", "Example category", "Total fee", "Left after fees"],
        rows: [
          ["6.9%", "Mobile & Smart Phones (up to £1,000)", "£7.65", "£92.35"],
          ["9.9%", "Books, Comics & Magazines", "£10.65", "£89.35"],
          ["10.9%", "Sporting Goods", "£11.65", "£88.35"],
          ["11.9%", "Clothes, Shoes & Accessories", "£12.65", "£87.35"],
          ["12.9%", "Pet Supplies; Everything Else", "£13.65", "£86.35"],
          ["14.9%", "Jewellery & Watches (up to £1,000)", "£15.65", "£84.35"],
        ],
      },
      subsections: [
        {
          heading: "What VAT does to these figures",
          paragraphs: [
            "eBay says all the fees on its business page are exclusive of VAT. So VAT may be added on top of them. If VAT at 20% were added to the £11.65 above, the fee would be £13.98. We show that only as an illustration, because how VAT applies to your fees depends on your VAT status and on your invoice.",
            "If you are VAT registered, ask your accountant how to treat VAT on eBay fees, and whether you can reclaim it. Whatever the answer, keep your costs and fees on the same VAT basis. Mixing an ex-VAT fee with a VAT-inclusive cost gives a wrong profit.",
          ],
        },
      ],
    },
    {
      heading: "8. Listing fees and Shop subscriptions for business sellers",
      paragraphs: [
        "Business sellers also pay insertion fees, which depend on whether you have a Shop. Fees are per listing, are not refunded and are shown excluding VAT.",
      ],
      table: {
        caption: "Business listing fees and Shop plans (excluding VAT). Source: eBay UK business selling fees page, checked 22 December 2026.",
        headers: ["Plan", "Monthly price", "Fixed-price listing", "Free fixed-price listings a month", "Auction-style listing"],
        rows: [
          ["No Shop", "£0", "30p", "None listed", "30p"],
          ["Basic Shop", "£27", "10p", "250", "15p (100 free)"],
          ["Featured Shop", "£77", "5p", "1,500", "15p (600 free)"],
          ["Anchor Shop", "£437", "Free (unlimited)", "Unlimited", "15p (1,000 free)"],
        ],
      },
      subsections: [
        {
          heading: "When does a Basic Shop pay for itself?",
          paragraphs: [
            "Look only at the listing fees. With no Shop, a fixed-price listing costs 30p. A Basic Shop costs £27 a month and includes 250 free fixed-price listings. At 90 listings a month, the no-Shop cost is 90 x 30p, which is £27.00, the same as the Shop. Above 90 listings, up to 250, the Shop is cheaper on listing fees alone.",
            "This ignores the Shop's other benefits, and it ignores any final value fee effects. eBay's page lists rates for sellers in general, so check whether a Shop changes the rate for your category before you count on a saving.",
          ],
        },
        {
          heading: "Other listing extras",
          paragraphs: [
            "Reserve price is 4% of the reserve, with a minimum reserve of £50 and a maximum fee of £150. A subtitle is £2. Gallery Plus is £2.50 and is free in Clothes, Shoes & Accessories, Home, Furniture & DIY and Pet Supplies. Buy It Now and the scheduler are free. Upgrades are charged whether or not the item sells.",
          ],
        },
      ],
    },
    {
      heading: "9. International fees, surcharges and other charges",
      paragraphs: [
        "Business sellers can pay more than the three standard fees. These are the other charges on eBay's business page.",
      ],
      table: {
        caption: "Other business seller charges (excluding VAT). Source: eBay UK business selling fees page, checked 22 December 2026.",
        headers: ["Charge", "Amount"],
        rows: [
          ["International fee: Eurozone and Northern Europe (Denmark, Finland, Iceland, Norway, Sweden)", "1.05% of the sale total"],
          ["International fee: US and Canada", "1.8%"],
          ["International fee: all other countries", "2.0%"],
          ["International fee for UK-registered sellers using eBay International Shipping", "None"],
          ["Below Standard surcharge (evaluated on the 20th, applied the following month)", "+6 percentage points on the final value fee"],
          ["Below Standard for four or more consecutive months", "+7 points until Above Standard or better"],
          ["Very High item not as described rate (per category)", "+4 points"],
          ["Very High for four or more consecutive months", "+5 points until High or better"],
          ["Dispute fee", "£14 per dispute if you are found responsible"],
          ["Seller currency conversion charge", "2.75% for UK-registered sellers"],
          ["Top Rated Sellers", "10% off the variable part of the final value fee on Premium Service listings (not the per-order fee)"],
        ],
      },
      subsections: [
        {
          heading: "What a Below Standard month costs",
          paragraphs: [
            "Take the £100 sale at 10.9% again. A 6 point surcharge takes the rate to 16.9%. The final value fee is £16.90. Add £0.40 and the £0.35 regulatory fee, and the total is £17.65, compared with £11.65. That is £6.00 more on the same sale.",
            "Keep service levels high. Late dispatch, poor descriptions and returns do not only lose sales. They can raise your fee on every order.",
          ],
        },
        {
          heading: "Ads and promoted listings",
          paragraphs: [
            "Promoted Listings fees vary by campaign type. They can be per click, a percentage of the sale or a flat fee. eBay's page does not give a number, so we leave ads out of the examples. If you advertise, add that cost to your profit sum.",
          ],
        },
      ],
    },
    {
      heading: "10. How to work out the price you need",
      paragraphs: [
        "Often you know your cost and the profit you want, and you need the price. Because fees are a percentage of the price, you cannot simply add them to your cost. You divide.",
        "For a business seller, the formula is: price = (cost + target profit + per-order fee) divided by (1 minus the category rate minus 0.0035). The 0.0035 is the regulatory fee. All the figures are excluding VAT.",
        "Example: your item and label cost £25 and you want £10 profit. The category rate is 10.9%. The price is (25 + 10 + 0.40) divided by 0.8875, which is £39.89. Check it. The final value fee is £4.35, the regulatory fee is £0.14 and the per-order fee is £0.40. The total fee is £4.89. Then 39.89 minus 4.89 minus 25 is £10.00.",
        "The category rate moves the price. At 9.9% the same target needs £39.44. At 12.9% it needs £40.81. A one-point change in the rate moves the price by about 45p here.",
        "If the answer comes to £10.00 or less, use the 30p per-order fee and repeat the sum. For tiered categories, the simple formula works only below the first threshold. Above it, work out the tiers in pieces.",
      ],
    },
    {
      heading: "11. The same sale as a private seller and as a business",
      paragraphs: [
        "The clearest way to see the gap is to run one sale both ways. You sell an item for £60 and the buyer pays £4 postage, so the sale total is £64. The category rate for a business is 10.9%. We computed the figures by script.",
      ],
      table: {
        caption: "One £64 sale, two seller types (business fees excluding VAT, computed by script)",
        headers: ["Fee", "UK private seller", "Business seller (10.9% category)"],
        rows: [
          ["Final value fee", "£0.00", "£6.98"],
          ["Per-order fee", "£0.00", "£0.40"],
          ["Regulatory operating fee", "£0.00", "£0.22"],
          ["Total fee", "£0.00", "£7.60"],
          ["Left after eBay fees", "£64.00", "£56.40"],
        ],
      },
      subsections: [
        {
          heading: "What this means for pricing",
          paragraphs: [
            "The business seller keeps £7.60 less on the same sale. To end up with the same money, the business seller would need a higher price, which you can work out with the formula in section 10.",
            "This is why the type of account matters so much for resellers. Selling a few of your own unwanted items is one thing. Buying stock to resell is another. If your selling is regular and for profit, plan on business fees, and check your tax position with an adviser.",
            "The private rules apply only to sales in the allowed categories, and only for UK sellers. Motors are excluded. International sales carry the 3% fee for private sellers.",
          ],
        },
      ],
    },
    {
      heading: "12. A month of orders for a business seller",
      paragraphs: [
        "One sale is easy to work out. A month of orders shows whether the numbers work. The order count, price and cost below are assumptions for illustration. They are not eBay figures. We computed the results by script, excluding VAT.",
        "You sell 100 orders in a month in a 10.9% category. Each order has a £25 total, including postage, and costs you £14 for the item and the label. The fee on each order is 10.9% of £25, which is £2.725, plus £0.40, plus 0.35% of £25, which is £0.0875. The total is £3.2125 per order, or £321.25 for the month.",
        "Sales are £2,500.00. Costs are £1,400.00. Profit is 2,500 minus 321.25 minus 1,400, which is £778.75.",
        "Now suppose the account is Below Standard for a month. The rate rises by 6 points, to 16.9%. The fee per order is £4.2250 plus £0.40 plus £0.0875, which is £4.7125, or £471.25 for the month. Profit falls to £628.75. The surcharge costs £150.00, which is about 19% of the profit.",
        "Shop fees add another layer. Say you list 300 items in a month. With no Shop, listing fees are 300 x 30p, which is £90.00. With a Basic Shop at £27 a month, 250 listings are free and the other 50 cost 10p each, which is £5.00, so the total is £32.00. The Shop saves £58.00 in listing fees that month. Check that the same sums work for your own listing numbers.",
      ],
      table: {
        caption: "100 assumed orders of £25 with a £14 cost, in a 10.9% category (excluding VAT, computed by script)",
        headers: ["Line", "Normal month", "Below Standard month"],
        rows: [
          ["Sales", "£2,500.00", "£2,500.00"],
          ["eBay fees on orders", "£321.25", "£471.25"],
          ["Item and label costs", "£1,400.00", "£1,400.00"],
          ["Profit before listing fees and VAT", "£778.75", "£628.75"],
        ],
      },
    },
    {
      heading: "13. How to check the fees on a real order",
      paragraphs: [
        "A guide can only give you the rules. Your statement shows what eBay really charged. Do this test once a quarter, and whenever eBay says its fees have changed.",
        "Open your eBay invoice or sales report and pick one order. Write down the sale total, including postage. Find the category rate on eBay's page. Multiply the total by the rate. Add the per-order fee. Add 0.35% of the total for the regulatory operating fee. Compare the answer with the fees on the order.",
        "If the numbers match, your model is right. If they do not, look for the usual causes: a sub-category with its own rate, a tiered rate on a high price, an ad fee on the same order, an international fee or a surcharge from a Below Standard month.",
        "Then look at VAT. eBay shows business fees excluding VAT, so check whether your invoice adds VAT on top, and record both amounts. Your accountant will want to see them.",
        "Keep a simple sheet with one row per order: sale total, each fee, item cost, postage cost and profit. After a month you will know your real margin and not an estimate.",
      ],
    },
    {
      heading: "14. Common mistakes",
      paragraphs: [
        "These are the errors we see most often when sellers estimate UK fees.",
      ],
      bullets: [
        "Using business rates for a private sale, or private rules for a business sale. Check which type you are first.",
        "Forgetting the regulatory operating fee. It is small, but it is on the whole sale total, including postage.",
        "Using the item price and leaving out postage and tax in the fee base.",
        "Applying a top tier rate to the whole price. Tiered rates apply to each slice of the price, per item.",
        "Mixing ex-VAT fees with VAT-inclusive costs.",
        "Using an old fee page. Older articles quote different rates. The date on eBay's page is the one that counts.",
        "Forgetting the international fee and currency charge when you sell abroad.",
        "Ignoring the Below Standard surcharge when you plan a margin.",
      ],
    },
    {
      heading: "15. A checklist before you price a UK listing",
      paragraphs: [
        "Run through this list for each new product.",
      ],
      bullets: [
        "Am I a private seller or a business seller on eBay?",
        "Which category and sub-category is the item in, and what is its rate?",
        "Is there a tier above a threshold that applies to my price?",
        "Is the order total over £10, so the per-order fee is 40p?",
        "Have I added the 0.35% regulatory fee on the whole total?",
        "Does my price include postage, and is that in the fee base?",
        "Am I on the same VAT basis for costs and fees?",
        "Will I sell abroad, so the international fee applies?",
      ],
    },
    {
      heading: "16. Frequently asked questions",
      paragraphs: [
        "How much are eBay fees in the UK? It depends on the seller type. UK private sellers pay no final value fee or regulatory operating fee, except on motors. Business sellers pay a category rate, such as 10.9% for many categories, a fixed fee of £0.30 or £0.40 per order and a 0.35% regulatory operating fee.",
        "Do private sellers pay fees on eBay UK? For most categories, no final value fee, no regulatory operating fee and no per-order fee for UK private sellers. You still pay listing fees beyond your free allowance, which eBay says is 300 listings a month, plus any optional upgrades and the international fee on sales abroad.",
        "What is the eBay UK regulatory operating fee? It is a fee of 0.35% of the sale total for business sellers, including postage and taxes, according to eBay's business fees page. Private sellers in the UK do not pay it.",
        "How much is the eBay UK per-order fee? It is £0.30 for orders up to £10.00 and £0.40 for orders over £10.00 for business sellers. It is reduced to 10p in some selected listings, as set out on eBay's page.",
        "Do eBay UK fees include VAT? Business fees on eBay's page are exclusive of VAT, so VAT may be added. eBay's private seller page says its displayed fees include 20% VAT. Check your invoice and ask your accountant how to treat VAT.",
        "How much does an eBay Shop cost in the UK? A business Basic Shop costs £27 a month, a Featured Shop £77 and an Anchor Shop £437, all excluding VAT. A private seller's Shop subscription is shown as £19.99 a month including VAT.",
        "What is the final value fee for most categories on eBay UK? Many business categories are in the 9.9% to 12.9% range, with 10.9% common. Some electronics and other categories have lower tiered rates, and jewellery has a higher one. Find your category in the table in section 4.",
        "Is there a fee for selling abroad on eBay UK? Yes, business sellers pay an international fee of 1.05%, 1.8% or 2.0% depending on the region, unless they use eBay International Shipping from a UK registered address. A private seller pays 3% on sales to buyers outside the UK.",
      ],
    },
  ],
  tools: [
    { label: "eBay fee calculator", href: "/free-tools/ebay-fee-calculator" },
    { label: "Profit calculator", href: "/free-tools/profit-margin-calculator" },
    { label: "Break-even calculator", href: "/free-tools/ebay-break-even-calculator" },
    { label: "Dropshipping profit calculator", href: "/free-tools/ebay-dropshipping-profit-calculator" },
  ],
  sources: [
    { label: "eBay UK business seller fees", url: "https://www.ebay.co.uk/help/selling/fees-credits-invoices/business-selling-fees?id=4809", checkedAt: "2026-12-22" },
    { label: "eBay UK selling fees", url: "https://www.ebay.co.uk/help/selling/fees-credits-invoices/selling-fees?id=4809", checkedAt: "2026-12-22" },
    { label: "eBay UK private seller fees", url: "https://www.ebay.co.uk/help/selling/fees-credits-invoices/fees-private-sellers?id=4822", checkedAt: "2026-12-22" },
    { label: "eBay UK Seller Centre: fees for private sellers", url: "https://www.ebay.co.uk/sellercentre/selling/start-selling/fees?targetgroup=C2C", checkedAt: "2026-12-22" },
  ],
  screenshotRequirements: [],
};
