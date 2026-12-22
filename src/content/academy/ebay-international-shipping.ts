import type { GrowthGuide } from "@/content/growth-guides";

// Facts: eBay.com help "eBay International Shipping program", eBay Seller Center EIS pages and FAQs, eBay.com help "International shipping", eBay.com selling fees, eBay UK Seller Centre. Checked 22 December 2026. Examples are plain arithmetic with assumed numbers.
export const guide: GrowthGuide = {
  slug: "ebay-international-shipping",
  title: "eBay International Shipping: Rules, Fees and Setup",
  description: "How eBay International Shipping works for sellers: eligibility, the $2,500 limit, fees, returns, customs, self-shipping options and a worked fee example.",
  primaryKeyword: "ebay international shipping",
  region: "US, UK (with notes for other sites)",
  status: "published",
  datePublished: "2027-03-18T06:00:00Z",
  dateModified: "2026-12-22",
  topic: "Fix a problem",
  readingMinutes: 16,
  lead: "eBay International Shipping lets a US seller ship an international order to an eBay hub inside the US. eBay then handles customs and the trip abroad. For eligible sellers it is switched on for you. This guide explains who qualifies, what it costs, how returns and lost parcels work, and how to ship abroad yourself if you prefer.",
  introSummary: "eBay International Shipping, or EIS, is eBay's program for selling abroad from the US. You ship the item to a US hub with a domestic label. eBay handles customs, the international delivery and international returns. It applies to orders up to $2,500 from eligible sellers, and the eBay international fee does not apply when you use it.",
  processFlowTitle: "How eBay International Shipping works",
  processFlow: ["Buyer abroad orders", "You ship to the US hub", "Hub accepts the parcel", "eBay handles customs", "eBay delivers abroad", "You keep the sale"],
  sections: [
    {
      heading: "1. What eBay International Shipping is",
      paragraphs: [
        "eBay International Shipping, called EIS for short, is a program that lets you sell to buyers in other countries without handling the trip abroad yourself.",
        "The idea is simple. A buyer in another country buys your item. eBay tells you and gives you the address of a shipping hub inside the US. You send the item to that hub, like any domestic order. From there, eBay takes over: customs paperwork, international delivery and tracking.",
        "eBay's seller page says your sale is complete when your item arrives at its domestic shipping hub. That is the key idea. For international orders in the program, your job ends at the hub.",
        "This guide is about eBay.com sellers first. Section 14 covers the UK, and Section 13 lists what to check on other sites.",
        "eBay may change program rules. We checked eBay's own pages on 22 December 2026. If a rule here differs from what your Seller Hub shows, follow your Seller Hub.",
      ],
    },
    {
      heading: "2. Who can use EIS: seller and item rules on eBay.com",
      paragraphs: [
        "EIS is not open to every seller. eBay enrolls eligible sellers, and notifies them by email and My eBay Messages. If you are eligible, eBay says you are opted in. EIS then becomes your default international option when you offer no other international shipping, and it is added to your current listings.",
        "eBay lists these seller requirements: Above Standard or Top Rated seller performance, eligibility for seller protections, Low or Average Service Metrics, and compliance with eBay rules and policies. Transaction limits may apply to some accounts.",
        "The item must meet these rules, per eBay's help page: it must be physically in the US and listed on eBay.com. It must be eligible for export. The order cost, including shipping, must be $2,500 USD or less. The package can be no longer than 48 inches, and no more than 84 inches in length plus girth. Billable weight must be 44 pounds or less, or 66 pounds for Canada.",
        "Billable weight is not always the weight on the scale. eBay's page specifies billable weight, so big, light boxes can count as heavier than they feel.",
      ],
      table: {
        caption: "EIS item limits on eBay.com (as listed by eBay)",
        headers: ["Rule", "Limit"],
        rows: [
          ["Order cost including shipping", "$2,500 USD or less"],
          ["Package length", "48 inches or less"],
          ["Length plus girth", "84 inches or less"],
          ["Billable weight", "44 lb or less (66 lb for Canada)"],
          ["Item location", "In the US, listed on eBay.com"],
          ["Combined orders", "Order total no more than $1,000 USD, and not auctions"],
        ],
      },
      subsections: [
        {
          heading: "Items eBay excludes",
          paragraphs: [
            "Items that break eBay's hazardous materials policy or its International trading policy are excluded. eBay's page lists examples: radioactive items, dangerous goods, certain lithium batteries, drones, fragrances, aerosols, high-value jewelry, pepper spray and stun guns, firearms and parts, CO2 cartridges, heavy equipment, knives and blades, airbags, AC refrigerant, vehicle paint, stamps, coins and paper money.",
            "That list is not complete. Read the full policy before you list a borderline item. If you drop-ship small electronics, check batteries first. Our guide on drop-shipping on eBay explains why.",
          ],
        },
        {
          heading: "Safety certificates for business sellers",
          paragraphs: [
            "eBay says business sellers of certain general-use or children's products need a General Certificate of Conformity or a Children's Product Certificate. You upload it on the eBay website or through Seller Hub, not the app. Without a valid certificate, listings may not be visible to US customers.",
          ],
        },
      ],
    },
    {
      heading: "3. How an EIS order works, step by step",
      paragraphs: [
        "Step 1. A buyer abroad sees eBay International Shipping as a shipping option on your eligible listing. Listings qualify by category, value and location, and they display automatically.",
        "Step 2. The buyer pays. They pay the US domestic shipping and handling, the international shipping, and any import fees such as duties, taxes and brokerage set by eBay or the carrier.",
        "Step 3. eBay notifies you and gives you the hub address.",
        "Step 4. You pack the item and ship it to the hub. Add the tracking number and the reference number on the label. eBay says that if you create the label on eBay, this is done for you.",
        "Step 5. The hub receives the parcel. International tracking starts once the hub receives it, so you and the buyer can follow it.",
        "Step 6. eBay manages restrictions, customs paperwork and international delivery.",
        "Step 7. You keep the sale. If a parcel is lost or damaged abroad, eBay refunds the buyer and you keep the sale.",
        "To print the hub label, use eBay Labels. Our guide on eBay shipping labels covers the steps, the print sizes and how to void a label.",
      ],
      subsections: [
        {
          heading: "Insuring the trip to the hub",
          paragraphs: [
            "You are responsible for the item until it reaches the US hub. eBay's FAQ says domestic insurance is optional and that eBay insures the international leg. So think about insuring only the trip to the hub, and only if the item's value justifies it.",
          ],
        },
      ],
    },
    {
      heading: "4. What EIS costs you",
      paragraphs: [
        "eBay's page says there is no extra EIS charge and no international fee. Standard selling fees may apply.",
        "eBay's fee page says the international fee is charged when your item or buyer is outside the US. It is calculated as 1.65% of the total amount of the sale. The page also says it is not charged if your registered address is in the US and you use eBay International Shipping.",
        "eBay's FAQ says final value fees on EIS orders are based on the item price plus the shipping charged to reach the US hub. They are not based on the international shipping the buyer pays, or on the import fees. That is good for you, because the buyer's big international charges do not raise your fee base.",
        "The standard rates still apply. On eBay.com, most categories pay a final value fee of 13.6% of the total sale up to $7,500 per item, plus a per-order fee of $0.30 for orders of $10.00 or less and $0.40 above that. Other categories and Store sellers pay other rates. Check your category first.",
      ],
      subsections: [
        {
          heading: "A worked fee example",
          paragraphs: [
            "Say a buyer in Canada orders an item priced at $80.00, and you charge $12.00 to reach the US hub. These numbers are assumed for the example. The fee base is $92.00.",
            "The final value fee at 13.6% is $12.51. The per-order fee is $0.40. The total is $12.91. There is no international fee on top, because you use EIS.",
            "Now say the same order was shipped by you directly to the buyer outside EIS. The international fee of 1.65% would be $1.52 on $92.00, if the fee applied to that order. So the fee difference on this example is $1.52. Whether you save depends on what the parcel costs you to ship and what you charge. The fee is only one part.",
          ],
        },
      ],
      table: {
        caption: "Fee example on eBay.com, most categories (assumed prices)",
        headers: ["Line", "EIS order", "Self-shipped abroad order"],
        rows: [
          ["Item price", "$80.00", "$80.00"],
          ["Shipping charged to the buyer", "$12.00 (to the hub)", "$12.00 (assumed the same, for comparison)"],
          ["Total sale used for the fee", "$92.00", "$92.00"],
          ["Final value fee (13.6%)", "$12.51", "$12.51"],
          ["Per-order fee", "$0.40", "$0.40"],
          ["International fee (1.65%)", "$0.00", "$1.52"],
          ["Total fees", "$12.91", "$14.43"],
        ],
      },
    },
    {
      heading: "5. Returns, refunds and lost parcels under EIS",
      paragraphs: [
        "This is the part many sellers like most. eBay processes all returns for EIS orders. Buyers have 30 days from delivery, and the return policy is set to 30 days automatically.",
        "eBay refunds the buyer, usually within 5 to 7 business days after the return reaches its inspection hub. You keep the sale. eBay says items that could not be delivered may not be returned to you. A returned item goes to a third-party provider or is liquidated.",
        "If an item is lost or damaged on the international leg, you are not at fault. eBay's help page says late or no delivery, and Money Back Guarantee claims tied to international shipping, do not affect your seller performance. Negative or neutral feedback about international handling is removed.",
        "You are protected from refund obligations for loss or damage in transit or at the hub, from Money Back Guarantee cases, from payment disputes, from not-as-described returns in your metrics, and from related feedback. This applies once you have shipped the item safely to the hub and it has been accepted.",
        "There is a cost to this. You may never see the item again. If you sell high-value or unique items, think about that before you leave EIS switched on.",
      ],
      bullets: [
        "You are responsible until the hub accepts the parcel.",
        "Pack well. If the hub rejects a damaged parcel, eBay's protection may not apply.",
        "Keep your proof of shipment to the hub.",
        "Do not tell buyers to send returns to you. eBay manages them.",
      ],
    },
    {
      heading: "6. Combined orders, duties and taxes",
      paragraphs: [
        "Orders combine automatically when eligible. A buyer who buys several items from you can have them shipped together. eBay says combining does not apply if the order is over $1,000 USD, the listing is auction-style, the item was bought by Best Offer or seller offer, the items exceed package limits, or import fees are split between checkout and delivery. Each order should fit in one package.",
        "On duties, eBay's FAQ says it handles customs clearance and the import declaration. Duties are either DDU, which means the buyer pays before delivery, or DDP, which means the buyer pays at checkout. They are predefined per transaction.",
        "As the seller, do not promise that the buyer pays no duty. The program says the buyer pays import fees. Sellers should also say so clearly in the listing. eBay's international shipping page gives sample wording that begins: Import duties, taxes and charges are not included in the item price or postage cost.",
        "Do not mark an item as a gift, or lower its declared value, to help a buyer avoid fees. eBay says falsifying customs declarations or labelling an item a gift to avoid fees is illegal.",
      ],
    },
    {
      heading: "7. How to check, opt out of and manage EIS",
      paragraphs: [
        "To see whether you are enrolled, go to Account Settings, then Shipping Preferences. Enrolled means your account is in the program. Listings must show eBay International Shipping at purchase time, so other international services must be removed from your listings if you want EIS only.",
        "To opt out, go to My eBay, then Account, then Shipping Preferences. Select Opt Out next to EIS and choose Done. You will be asked for a reason. Your existing shipping exclusions remain. You can opt back in 24 hours after opting out. Go to Shipping Preferences and select Enroll next to EIS.",
        "You can control where you sell. Shipping exclusions are managed in Shipping Preferences, Business Policies, or on individual listings. Toggling exclusions on lets eligible items ship to excluded locations through EIS. eBay says buyers in over 200 countries can see an eligible item, and sellers can exclude countries in their preferences or on individual listings.",
        "If you also offer self-shipped international options, buyers can choose either. If you want EIS only, remove the self-shipped international options.",
      ],
    },
    {
      heading: "8. Should you use EIS or ship abroad yourself?",
      paragraphs: [
        "EIS suits most sellers who sell low to mid-value items and do not want to learn customs rules. Self-shipping can suit sellers with special items, high order values above the EIS limit, or items that EIS excludes.",
        "Use this table as a first view. It lists the facts we verified, not our opinion of which is better.",
      ],
      table: {
        caption: "EIS compared with shipping abroad yourself (eBay.com)",
        headers: ["Topic", "EIS", "Self-shipped international"],
        rows: [
          ["Where you ship", "A US hub with a domestic label", "Directly to the buyer abroad"],
          ["Customs forms", "eBay handles them", "You complete them (for USPS, forms such as 2976 or 2976-A)"],
          ["Returns", "eBay handles them and you keep the sale", "Your own return policy applies"],
          ["Lost or damaged abroad", "Not your fault under the program", "You carry the risk unless you insure"],
          ["International fee (1.65%)", "Not charged for US-registered sellers", "Charged when item or buyer is outside the US"],
          ["Order value limit", "$2,500 USD including shipping", "No program limit, but export filing rules apply above $2,500"],
          ["Buyer duties", "Buyer pays, DDU or DDP", "Buyer generally pays, and you must say so"],
        ],
      },
    },
    {
      heading: "9. Shipping abroad yourself: how to set it up",
      paragraphs: [
        "If you do not use EIS, you can offer international shipping in your own shipping policy. eBay's help page for eBay.com describes two listing tools.",
        "In the quick listing tool, go to How you will ship it, choose Select shipping for me or Select shipping myself, then Create your own international shipping option. Pick Charge actual cost, which is calculated from the buyer's ZIP code, package size and weight, or Charge a flat cost, which is the same for all buyers. Pick the destination countries and a carrier.",
        "In the advanced listing tool, open the Shipping section and use the three-dot menu beside Shipping policy. Choose Edit or Create new policy. Under International shipping, choose Flat or Calculated. Then set Ship to, Services, Cost for flat, Combined shipping discounts if you want them, and Handling cost for calculated. Use Create exclusion list to block places you do not ship to.",
        "eBay may ask you to sign an International Selling Agreement. It covers other eBay sites where your items appear, including the eBay Money Back Guarantee. Before payouts for international sales, you may need extra verification for the sites you are listed on.",
      ],
      subsections: [
        {
          heading: "Customs forms for USPS",
          paragraphs: [
            "eBay's page lists the forms. For Letter Post, use green form 2976 for under $400, and white form 2976-A for $400 or more. For Parcel Select, use white form 2976-A for all packages. For Global Priority Mail, use green form 2976 for non-dutiable items and white form 2976-A for dutiable items.",
            "Required entries include your name and address and the recipient's, detailed contents (general words such as samples or food products are not permitted), the item value in US dollars, net and total weight, country of origin, and the six-digit HS tariff number if known. Include an invoice for commercial items.",
          ],
        },
        {
          heading: "Export filing above $2,500",
          paragraphs: [
            "eBay says an Internal Transaction Number, or ITN, is required for items over $2,500 or items that need an export license, unless exemptions apply. You get one through AESDirect. The page lists exemption legends such as NOEEI 30.37(a) for items under $2,500 and NOEEI 30.36 for shipments to Canada.",
            "Our advice: if you reach this level, talk to your carrier or a customs broker. Do not guess on filings.",
          ],
        },
      ],
    },
    {
      heading: "10. Common mistakes sellers make with international orders",
      paragraphs: [
        "These mistakes are easy to avoid once you know them.",
      ],
      bullets: [
        "Listing a restricted item. Check eBay's exclusion list and the International trading policy before you list.",
        "Assuming the buyer pays no import charges. Say clearly in your listing that duties and taxes are the buyer's cost.",
        "Mixing EIS with other international services. Remove other services if you want EIS only.",
        "Shipping to the wrong address. For EIS, use the hub address eBay gives you for that order.",
        "Forgetting the reference number. Create the label on eBay so it is added for you.",
        "Underestimating billable weight. A big, light box can bill as heavy.",
        "Pricing without checking the fee. Use the fee calculator with the right category.",
        "Marking a package as a gift. eBay says this is illegal when used to avoid fees.",
        "Skipping the safety certificate when it applies to your product type.",
        "Not checking returns. Under EIS you may never get an item back.",
      ],
    },
    {
      heading: "11. Is selling abroad good for dropshippers?",
      paragraphs: [
        "eBay's page says EIS gives access to millions more buyers on eligible listings. We cannot give a figure for your listings, and we will not guess one.",
        "For dropshippers there is one hard rule. EIS requires the item to be physically in the US and listed on eBay.com. If your supplier ships from overseas to your US buyer, the item is not in the US when you sell. Check the eligibility rule and eBay's policies on drop shipping before you plan around EIS.",
        "Our guide on whether you can dropship on eBay explains the platform rules. Read it before you set up a business that relies on international orders.",
        "If you do qualify, test EIS on a few listings first. Compare your profit per order with the fees in Section 4. Then expand.",
      ],
    },
    {
      heading: "12. A worked pricing check for an international order",
      paragraphs: [
        "Here is a simple way to check that an EIS sale still makes money. Use your own numbers.",
        "Step 1. Write the item price and the hub shipping you charge. Add them. This is your fee base.",
        "Step 2. Multiply the fee base by your category fee rate. Add the per-order fee.",
        "Step 3. Subtract the cost of the item and your cost to ship to the hub.",
        "Step 4. The remainder is your profit before ads.",
        "Example with assumed numbers: item price $80.00, hub shipping charged $12.00, item cost $35.00, your cost to ship to the hub $10.00. Fee base $92.00. Fees $12.91 as in Section 4. Profit is $92.00 minus $12.91 minus $35.00 minus $10.00, which is $34.09.",
        "If that number is small, raise the price, charge more to the hub, or leave out low-margin items. The eBay profit calculator does these sums for you.",
      ],
    },
    {
      heading: "13. Other eBay sites: what to check",
      paragraphs: [
        "EIS is not the same everywhere. The numbers in Sections 2 to 6 are from eBay.com. Do not copy them to another site.",
        "On other sites, check these points on that site's own help page: who is eligible, the order value limit, the weight and size limits, the fee rules, where the hub is and how returns work.",
        "eBay's Australian pages for international selling were not reviewed for this guide, so we do not give Australian rules here. Open eBay.com.au Seller Centre for current rules.",
      ],
    },
    {
      heading: "14. UK sellers: how the UK program differs",
      paragraphs: [
        "eBay's UK Seller Centre describes its own version. Only listings on ebay.co.uk qualify, and the item must be physically in the UK. The item must be in an eligible category and valued up to £900, excluding duties, the buyer protection fee and delivery fees.",
        "The UK page says sellers pay no additional EIS fees, and that international selling fees are waived on EIS orders. Buyers pay international shipping and any import duties and taxes at checkout. The page says EIS ships to 195 or more countries, subject to eBay's screening and your exclusions.",
        "Multi-item orders from one buyer session must ship together in one package with one domestic label. eBay issues refunds to buyers at no cost to you, and returned items go to a third-party provider or are liquidated. You are covered for lost, damaged or delayed items from the moment the hub accepts the parcel.",
        "The UK page says eligible listings move to EIS automatically in phases starting August 2026, and that once you are enrolled, the Global Shipping Programme is no longer available, even if you opt out. To opt out, go to My eBay, then Postage Preferences, then eBay Shipping Options, and select Opt out of the eIS Programme.",
        "Older guides talk about the Global Shipping Program. eBay's US help page at the old Global Shipping Program address now describes EIS only. If you used the old program, check your own account to see what applies to you.",
      ],
    },
    {
      heading: "15. A short checklist before you sell abroad",
      paragraphs: [
        "Run through this list for each new product.",
      ],
      bullets: [
        "Is the item in the US and listed on eBay.com?",
        "Is the order value, including shipping, under $2,500?",
        "Is the package within the size and billable weight limits?",
        "Is the item allowed under eBay's international trading and hazardous materials policies?",
        "Do you need a product safety certificate?",
        "Did you remove other international services from the listing, if you want EIS only?",
        "Did you price the item with the fee base and the category fee rate?",
        "Does your listing say that import charges are the buyer's cost?",
        "Is your return policy right for items that you may never see again?",
      ],
    },
    {
      heading: "16. Frequently asked questions",
      paragraphs: [
        "What is eBay International Shipping? It is eBay's program that lets eligible sellers ship international orders to an eBay hub in their own country. eBay then handles customs, international delivery and international returns, and the seller keeps the sale.",
        "How much does eBay International Shipping cost the seller? eBay says there is no extra EIS charge and no international fee. Standard selling fees apply, and the fee base is the item price plus the shipping charged to reach the US hub. The international fee of 1.65% is not charged when a US-registered seller uses EIS.",
        "What is the maximum order value for eBay International Shipping? On eBay.com the order cost, including shipping, can be no more than $2,500 USD. eBay's FAQ says buyers cannot bid above the limit through EIS, though domestic buyers can.",
        "Who pays import duties on eBay international orders? The buyer pays duties, taxes and brokerage under EIS, either before delivery (DDU) or at checkout (DDP). If you ship yourself, buyers generally pay these charges and you should say so in your listing.",
        "What happens if an international parcel is lost? Under EIS, eBay refunds the buyer and you keep the sale once the hub has accepted your parcel. eBay insures the international leg. You are responsible until the hub accepts it.",
        "Can I opt out of eBay International Shipping? Yes. Go to My eBay, Account, Shipping Preferences, and select Opt Out next to EIS. You can opt back in 24 hours later.",
        "Which items cannot be shipped with EIS? Items that violate eBay's hazardous materials or International trading policies are excluded. Examples listed by eBay include certain lithium batteries, drones, fragrances, aerosols, firearms, knives, stamps, coins and paper money. The list is not complete.",
        "Do I need customs forms for EIS orders? No. You ship a domestic parcel to the hub, and eBay handles customs. Customs forms apply if you ship abroad yourself.",
      ],
    },
  ],
  tools: [
    { label: "eBay fee calculator", href: "/free-tools/ebay-fee-calculator" },
    { label: "Profit calculator", href: "/free-tools/profit-margin-calculator" },
    { label: "Shipping profit calculator", href: "/free-tools/ebay-shipping-profit-calculator" },
  ],
  sources: [
    { label: "eBay.com help: eBay International Shipping program", url: "https://www.ebay.com/help/selling/shipping-items/setting-shipping-options/ebay-international-shipping-program?id=5348", checkedAt: "2026-12-22" },
    { label: "eBay Seller Center: eBay International Shipping details", url: "https://www.ebay.com/sellercenter/shipping/ebay-international-shipping/details", checkedAt: "2026-12-22" },
    { label: "eBay Seller Center: eBay International Shipping FAQs", url: "https://www.ebay.com/sellercenter/shipping/ebay-international-shipping/faqs", checkedAt: "2026-12-22" },
    { label: "eBay.com help: International shipping", url: "https://www.ebay.com/help/selling/posting-items/setting-postage-options/international-postage?id=4182", checkedAt: "2026-12-22" },
    { label: "eBay.com selling fees", url: "https://www.ebay.com/help/selling/fees-credits-invoices/selling-fees?id=4822", checkedAt: "2026-12-22" },
    { label: "eBay UK Seller Centre: eBay International Shipping", url: "https://www.ebay.co.uk/sellercentre/postage/ebay-international-shipping", checkedAt: "2026-12-22" },
    { label: "eBay Seller Center: Shipping FAQs", url: "https://www.ebay.com/sellercenter/shipping/faqs", checkedAt: "2026-12-22" },
  ],
  screenshotRequirements: [],
};
