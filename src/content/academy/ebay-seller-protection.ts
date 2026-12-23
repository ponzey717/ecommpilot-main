import type { GrowthGuide } from "@/content/growth-guides";

// Facts: eBay.com seller protection policy (help id 4345), eBay Seller Center seller protections, eBay payment dispute seller protections page, eBay UK seller protections, eBay.com selling fees (dispute fee). Checked 22 December 2026. Examples are plain arithmetic with assumed numbers.
export const guide: GrowthGuide = {
  slug: "ebay-seller-protection",
  title: "eBay Seller Protection: What It Covers and What It Does Not",
  description: "A plain guide to eBay seller protection: item not received, used returns, false claims, payment disputes, Top Rated perks, exact limits and how to stay covered.",
  primaryKeyword: "ebay seller protection",
  region: "US (with notes for the UK)",
  status: "published",
  datePublished: "2027-01-15T06:00:00Z",
  dateModified: "2026-12-22",
  topic: "Fix a problem",
  readingMinutes: 16,
  lead: "eBay seller protection is a set of rules that stop some buyer problems from costing you money or hurting your seller level. It covers things like parcels that arrive late for reasons you cannot control, abusive buyers, used returns and payment disputes. It is not automatic for every case. This guide shows what is covered, the exact conditions, and the habits that keep your protection in place.",
  introSummary: "eBay seller protection covers events that are not your fault, such as abusive buyers, unpaid orders, carrier delays and some item-not-received and payment dispute cases. To be covered you usually need to ship on time, upload tracking, follow eBay's rules and keep your service metrics out of Very High. Top Rated sellers get extra perks.",
  processFlowTitle: "How to stay covered by seller protection",
  processFlow: ["Describe the item honestly", "Ship inside handling time", "Upload tracking from a carrier", "Keep proof of delivery", "Respond to disputes fast", "Report abusive buyers"],
  sections: [
    {
      heading: "1. What eBay seller protection is",
      paragraphs: [
        "Seller protection is eBay's name for the safeguards it gives sellers. It sits inside eBay's seller protection policy. It covers cases where a buyer or an outside event causes a problem that should not be held against you.",
        "eBay describes the benefits in plain terms. Some protections remove negative feedback or defects from your record. Some remove a case from your service metrics. Some cover the money in a payment dispute. Some let you keep part of a refund when a buyer returns an item used or damaged.",
        "Seller protection is not a general insurance policy. It does not pay you for any loss. It applies when the conditions are met, and eBay can take it away if you break its rules. Read each section for the conditions.",
        "This guide uses eBay.com's policy as the base. Section 15 lists what is different on eBay UK, using eBay's UK page.",
        "We checked eBay's own pages on 22 December 2026. Policies change. If your Seller Hub or eBay's live page says something different, follow eBay.",
      ],
    },
    {
      heading: "2. Who is covered, and what is different for Top Rated sellers",
      paragraphs: [
        "All sellers get a base set of protections. Top Rated sellers get extra ones. eBay's Seller Center also says that sellers who are not Top Rated are protected from abusive buying and from events outside their control, and that feedback, defects and open claims are removed from service metrics when they meet service standards.",
        "Some protections have extra conditions. For example, the used-return deduction needs a seller who is not Below Standard and listings that offer free returns. The false item-not-as-described return label credit is for Top Rated sellers who offer returns of 30 days or longer.",
        "To be Top Rated on eBay.com, eBay's Seller Center lists all of these: an active account for at least 90 days, 100 or more transactions and $1,000 or more in sales in the previous 12 months with US buyers, a defect rate of 0.5% or less, cases closed without seller resolution of 0.3% or less, a late shipment rate of 3% or less, and tracking uploaded within handling time with carrier validation for 95% of US transactions. Qualifying sellers are upgraded automatically at the next evaluation.",
      ],
      table: {
        caption: "Protections by seller type on eBay.com (as listed by eBay)",
        headers: ["Protection", "All sellers", "Top Rated sellers"],
        rows: [
          ["Abusive buyer feedback and defects removed", "Yes", "Yes"],
          ["Unpaid or retracted bids and orders", "Yes", "Yes"],
          ["Buyer demands changes not in the listing", "Yes", "Yes"],
          ["Used or damaged return deduction (up to 50%)", "Yes, if not Below Standard and returns are free", "Yes"],
          ["Late delivery adjustments, weather and carrier events", "Yes", "Yes"],
          ["Item not received, with tracking and delivery proof", "Yes", "Yes"],
          ["Return label credit up to $6.00 for a false not-as-described claim", "No", "Yes, with 30-day or longer returns"],
        ],
      },
    },
    {
      heading: "3. Item not received: what protects you",
      paragraphs: [
        "Item not received claims are among the most common. The buyer says the parcel never arrived.",
        "eBay's policy says that if you shipped within your handling time, and uploaded tracking before the estimated delivery date from an integrated carrier showing proof of delivery, you are not responsible for a refund.",
        "If you used an eBay shipping label and the item is in transit, eBay says you are protected if it arrives within 21 calendar days. The case is excluded from your metrics. Orders over $5,000 and orders sent through Authenticity Guarantee are excluded from this rule.",
        "A buyer cannot use two ways of getting money back at once. eBay says a chargeback or buyer protection claim closes open item-not-received or return requests for the same order.",
      ],
      subsections: [
        {
          heading: "Why tracking is the key",
          paragraphs: [
            "Without tracking, you have little proof. eBay's policy on late arrival says that without tracking or a carrier scan, a parcel is not counted late unless the buyer says it was late. That is a thin protection. Tracking is better.",
            "Buy shipping labels through eBay when you can. Tracking uploads to the order automatically. Our guide on eBay shipping labels explains the steps.",
          ],
        },
        {
          heading: "A worked example with assumed numbers",
          paragraphs: [
            "Say you sell an item for $45.00 total. You ship on day one of a three-day handling time. You buy an eBay label, and tracking uploads at once. The tracking shows delivered five days later, before the latest estimated delivery date. The buyer says it never came.",
            "Under the policy as eBay describes it, you shipped within handling time and uploaded tracking before the estimated delivery date with proof of delivery. You are not responsible for a refund. Without that tracking, you could have lost the sale and the shipping cost.",
          ],
        },
      ],
    },
    {
      heading: "4. Used or damaged returns: the 50% deduction",
      paragraphs: [
        "Sometimes a buyer sends back an item that is used or damaged. eBay's policy lets you deduct up to 50% from the refund in some cases.",
        "The conditions: you are not Below Standard, and your listing offers free returns. You must report the buyer. You must send the refund within 2 business days of receiving the item back. You lose fee credits on the amount you deduct.",
        "If eBay steps in on a return or item-not-received request, you can no longer deduct from the refund. If you are found responsible, feedback is not removed and the case counts as closed without seller resolution.",
        "The UK page lists the same 50% limit and the same two business day refund rule. It adds that if eBay steps in after you have refunded, the return stays open up to 10 days.",
      ],
      subsections: [
        {
          heading: "A worked example with assumed numbers",
          paragraphs: [
            "A buyer paid $60.00 for an item. They return it worn and scuffed. The most you can deduct is 50%, which is $30.00. So the refund would be at least $30.00. You must still refund within 2 business days of getting the item back, and report the buyer.",
            "Deduct only what you can justify. Take photos of the item as it arrived. If you deduct too much, eBay can treat it as misuse of protection. eBay's Seller Center lists withholding too high a partial refund as a way sellers lose protection.",
          ],
        },
      ],
    },
    {
      heading: "5. False not as described claims: the $6.00 return label credit",
      paragraphs: [
        "Top Rated sellers on eBay.com get an extra protection. If a buyer falsely claims the item was not as described, eBay may subsidize the return label up to $6.00 per return. The credit comes within up to 60 days, according to the policy page, and shows on your monthly invoice according to the Seller Center. Related negative or neutral feedback is removed.",
        "To use it, you must complete the return, issue the refund and report the buyer. You must be Top Rated at the time, have no Very High service metric rating, list on eBay.com, and offer returns of 30 days or longer.",
        "The amount is small. It does not cover the full cost of a false claim. But the removal of the feedback and the defect can matter more than the $6.00.",
      ],
    },
    {
      heading: "6. Payment disputes and chargebacks",
      paragraphs: [
        "A payment dispute is when a buyer goes to their bank or card company, not to eBay, to get money back. If it is eligible, eBay's policy says it covers the dispute amount, waives the dispute fee and removes related feedback.",
        "eBay's fee page says that if you are found responsible, it charges a $20.00 dispute fee, excluding sales tax, for each dispute. The payment dispute page says no more than one dispute fee is charged per order.",
        "eBay's payment dispute page lists the details. Protections may apply when the buyer says the item did not arrive, they do not recognize the transaction, or the item does not match the listing. You must accept or challenge the dispute within 5 calendar days of the notice.",
      ],
      table: {
        caption: "What eBay asks for in a payment dispute (as listed by eBay)",
        headers: ["Type of dispute", "Evidence eBay looks for"],
        rows: [
          ["Item not received or not recognized", "Carrier tracking showing delivered, the delivery date, and an address matching the order, including city or county, or zip code"],
          ["Order of $750 or more", "Proof of signature confirmation, uploaded as an image"],
          ["In-store pickup", "Order ID, item number, title, amount paid, collection date, buyer's signature, photo ID if available and the pickup address"],
          ["Item does not match the listing", "Photos of the item's condition before shipment. eBay looks for a full refund, a partial refund for a used or damaged return, or a resolved Money Back Guarantee case of the same type"],
        ],
      },
      bullets: [
        "Funds may be held for up to 90 calendar days.",
        "If you are not eligible and the buyer is refunded, eBay deducts the amount from undisbursed payouts or charges your payment method.",
        "Appeals must be sent within 30 calendar days of the outcome notice.",
        "Items that break prohibited or restricted item policies are not covered.",
        "Refunds made outside eBay are excluded.",
      ],
      subsections: [
        {
          heading: "A worked example with assumed numbers",
          paragraphs: [
            "An order of $120.00 is disputed. You shipped with eBay tracking that shows delivered to the order address, but you did not add signature confirmation. The order is under $750, so the signature rule does not apply. If the case is eligible, eBay covers the $120.00 and waives the $20.00 dispute fee.",
            "If you were found responsible, you would lose the $120.00 and pay the $20.00 fee, a total of $140.00 on top of your own cost for the item.",
            "The $750 figure comes from eBay's payment dispute page. eBay UK lists £450 on its own page. Always check the amount for your site before shipping a high-value order.",
          ],
        },
      ],
    },
    {
      heading: "7. Abusive buyers, unpaid orders and unfair demands",
      paragraphs: [
        "Some protections deal with buyer behavior. eBay's policy says that if a buyer abuses the system, related feedback and defects are removed. Buyer return privileges may be limited, and accounts suspended in serious or repeated cases. Use the Report a buyer option.",
        "If a buyer retracts a bid or does not pay, you can cancel the order. Feedback and canceled-order defects are removed. eBay says requiring immediate payment helps prevent unpaid items.",
        "If a buyer demands changes that are not in the listing, you never have to agree. You can cancel or complete the sale on the original terms. Feedback and defects are removed when the demand appears in eBay messages. So keep your messages on eBay, where they can be seen.",
        "Do not take the sale off eBay. eBay says taking a transaction off eBay is one way you lose your protections.",
      ],
    },
    {
      heading: "8. Late deliveries, weather and carrier problems",
      paragraphs: [
        "eBay's policy covers events outside your control.",
        "For late arrival where tracking shows on-time shipment, your late shipment rate is adjusted if the carrier scan is within your handling time, or if the item arrived by the latest estimated delivery date.",
        "For severe weather or carrier disruption, your late rate is adjusted and canceled-transaction defects are removed if the carrier scan is within handling time, or if you were told to hold or cancel.",
        "For international carrier issues, your late rate is adjusted and negative or neutral feedback is removed if a domestic carrier scan falls within handling time.",
        "For eBay International Shipping, you must get the item safely to the US hub. You are then protected from Money Back Guarantee cases and payment disputes for not-arrived or damaged claims, and from feedback when you are not responsible or shipped to the hub on time. Our guide on eBay international shipping covers the program.",
        "The common thread is the carrier scan. The scan proves when you handed the parcel over. Make sure it falls inside handling time.",
      ],
    },
    {
      heading: "9. Service metrics: when low numbers do not hurt you",
      paragraphs: [
        "eBay's policy says there are no service metric consequences if your rate is under 1% in a category, or you have fewer than 10 item-not-as-described or item-not-received requests from unique buyers.",
        "There is also a grace period for Top Rated sellers. It applies if you have fewer than 100 US transactions or under $1,000 in US sales in 12 months, or tracking within handling time for under 95% but not below 90% of US transactions in 3 months. It needs 3 or more consecutive months as Top Rated and gives two evaluation cycles to recover.",
        "These rules are detailed. If you are near a limit, open your Seller Hub performance page and read the live numbers.",
      ],
    },
    {
      heading: "10. How you can lose seller protection",
      paragraphs: [
        "Protection is not permanent. eBay lists several ways to lose it.",
      ],
      bullets: [
        "Operating under a false identity.",
        "Failing your service promises, such as your stated return policy.",
        "Serious violations, such as counterfeits, prohibited drop shipping or taking sales off eBay.",
        "Fulfilling sales through retailers or other marketplaces, as eBay's Seller Center lists.",
        "Misrepresenting item location.",
        "Being rated Very High in service metrics.",
        "Shipping slower than the service selected at checkout.",
        "Abusing protections, such as filing too many false item-not-as-described reports, giving partial refunds on cases that are not eligible, or withholding too high a partial refund.",
      ],
      subsections: [
        {
          heading: "What this means for dropshippers",
          paragraphs: [
            "eBay names prohibited drop shipping and fulfilling sales through retailers as reasons to lose protection. If you drop-ship, learn eBay's rules first. Our guide on whether you can dropship on eBay explains what is allowed. Protection that you lose is protection you cannot use in your hardest case.",
          ],
        },
      ],
    },
    {
      heading: "11. Appeals, hidden listings and fixing policy issues",
      paragraphs: [
        "eBay's Seller Center lists more protections that help when something goes wrong.",
        "If a case closes in the buyer's favor, you can appeal through the Resolution Center within 30 days of closure. If it is reversed, the final value fee is refunded and transaction defects are removed.",
        "A return creates a defect only if eBay must help and rules for the buyer. If neither party asks eBay for help, the return times out after 30 days with no impact on your seller standing.",
        "For policy issues, eBay says flagged listings get a chance to be corrected before any account disruption. You are told by email and My eBay messages, with a grace period to fix the issue.",
        "Hide All Listings can be used instead of suspension. Fixed-price listings disappear from search and browsing, but you can still ship orders, leave and receive feedback, resolve buyer problems and serve watchers and bidders. You still owe fees. Listings return with their history intact after the temporary period.",
        "eBay also says sellers can offer a partial refund for item-condition problems, subject to its item condition policy, and that it sends a monthly email listing your protections.",
      ],
    },
    {
      heading: "12. Items and sales that are not covered",
      paragraphs: [
        "Some items are outside the protection. eBay says prohibited or restricted items are not covered. Items excluded from the eBay Money Back Guarantee are not covered, such as vehicles, real estate, websites and businesses for sale, classified ads, services, digital content and intangible goods, and some business equipment categories.",
        "Check your category rules before you list. If your item is in an excluded group, assume you are on your own.",
      ],
    },
    {
      heading: "13. Habits that keep you protected: a practical checklist",
      paragraphs: [
        "Most protection comes down to a few daily habits.",
      ],
      bullets: [
        "Write an honest listing. Use clear photos of the real item.",
        "Offer the return terms you can keep. Failing your own promise is a reason to lose protection.",
        "Ship inside handling time, using a service no slower than the buyer chose.",
        "Buy labels through eBay or use an integrated carrier so tracking uploads at once.",
        "Check tracking shows delivered, with a matching address.",
        "Add signature confirmation on high-value orders. Check the limit for your site.",
        "Keep all buyer contact in eBay messages.",
        "Photograph the item before you pack it, and photograph the parcel.",
        "Answer payment disputes inside 5 calendar days.",
        "Report abusive buyers.",
        "Refund within 2 business days when you use the used-return deduction.",
        "Watch your service metrics each week.",
      ],
    },
    {
      heading: "14. What seller protection costs you and what it does not fix",
      paragraphs: [
        "We found no separate fee for seller protection on the eBay pages we read. But some of the rules cost you money in practice. Free returns, for example, can cost you shipping when a buyer returns an item. The return label credit of $6.00 covers only part of that.",
        "Use our return cost calculator and profit calculator to see what returns cost you. The calculators use your numbers, so you get the real picture.",
        "Seller protection also does not fix a bad product. If many buyers say the item is not as described, your rate rises, and the protections shrink. A weak product is a bigger risk than any claim.",
      ],
      table: {
        caption: "Quick numbers from eBay's pages (eBay.com unless noted)",
        headers: ["Item", "Figure"],
        rows: [
          ["Used or damaged return deduction", "Up to 50% of the refund"],
          ["Refund deadline after used return", "2 business days"],
          ["Return label credit, Top Rated", "Up to $6.00 per return (UK: up to £3.50)"],
          ["Payment dispute response time", "5 calendar days"],
          ["Payment dispute appeal", "30 calendar days"],
          ["Signature proof for not received disputes", "$750 or more (UK page: £450 or more)"],
          ["Dispute fee if found responsible", "$20.00 per dispute"],
          ["eBay label, item in transit protection", "Arrives within 21 calendar days"],
          ["Appeal a case closed for the buyer", "30 days from closure"],
        ],
      },
    },
    {
      heading: "15. UK sellers: what differs on eBay UK",
      paragraphs: [
        "eBay UK's page calls its top tier enhanced protections for business sellers. The requirements are a business account with a UK registered address, a seller performance level of Above Standard or Top Rated, no Very High rating in any service metric, and the item listed on eBay.co.uk.",
        "On the UK page, the return postage credit for a false not-as-described claim is up to £3.50, and it can take up to 60 days to credit. The deduction for used or damaged returns is up to 50%, with a refund inside 2 business days.",
        "For item not arrived, UK protection applies if you uploaded tracking before the latest estimated delivery date and it shows delivered or attempted delivery, with the date and a matching recipient address. Signature confirmation is needed on orders of £450 or more.",
        "The UK page also notes that for eBay International Shipping you are responsible for getting the item safely to the UK shipping hub, and that Simple Delivery protection applies if you use the prepaid label and dispatch within your handling time.",
        "Our research for this guide does not cover eBay Australia's seller protection page. Check the page on ebay.com.au before you rely on any number.",
      ],
    },
    {
      heading: "16. Common mistakes",
      paragraphs: [
        "These mistakes cost sellers money. Avoid them.",
      ],
      bullets: [
        "Shipping without tracking. You have little proof.",
        "Uploading tracking after the estimated delivery date.",
        "Using a service slower than the buyer paid for.",
        "Moving the conversation off eBay.",
        "Deducting too much from a used return.",
        "Missing the 5-day window for a payment dispute.",
        "Ignoring signature confirmation on a high-value order.",
        "Offering returns you do not honor.",
        "Assuming every case is covered. It is not.",
      ],
    },
    {
      heading: "17. Frequently asked questions",
      paragraphs: [
        "What is eBay seller protection? It is a set of safeguards in eBay's seller protection policy. It removes some buyer problems from your record and, in some cases, covers money. It applies when conditions are met, such as shipping on time and uploading tracking.",
        "Does eBay seller protection cover item not received? Yes, if you shipped within handling time and uploaded tracking before the estimated delivery date from an integrated carrier showing proof of delivery. For eBay label parcels still in transit, eBay says you are protected if the item arrives within 21 calendar days, with orders over $5,000 excluded.",
        "How much can I deduct from a used or damaged return? Up to 50% of the refund. You must report the buyer, refund within 2 business days of getting the item back, and be a seller who is not Below Standard with free returns on the listing.",
        "Does seller protection cover chargebacks? It can. If a payment dispute is eligible, eBay covers the dispute amount, waives the dispute fee and removes related feedback. You must accept or challenge within 5 calendar days, and orders of $750 or more need proof of signature confirmation under eBay's payment dispute page.",
        "What is the $6.00 return label credit? Top Rated sellers on eBay.com who offer returns of 30 days or longer can get up to $6.00 per return when a buyer falsely claims an item was not as described. The seller must complete the return, issue the refund and report the buyer.",
        "How do I lose seller protection? You can lose it by operating under a false identity, failing your service promises, serious violations such as counterfeits or prohibited drop shipping, taking sales off eBay, shipping slower than the service chosen at checkout, being rated Very High in service metrics, or abusing the protections.",
        "Is seller protection the same on eBay UK? No. The UK page lists a return postage credit of up to £3.50 and signature confirmation on orders of £450 or more. It also describes an enhanced tier for UK business sellers.",
        "Does seller protection cover drop shipping? eBay lists prohibited drop shipping as a reason to lose protections. Read eBay's drop shipping rules before you rely on any protection.",
      ],
    },
  ],
  tools: [
    { label: "eBay return cost calculator", href: "/free-tools/ebay-return-cost-calculator" },
    { label: "Profit calculator", href: "/free-tools/profit-margin-calculator" },
    { label: "eBay fee calculator", href: "/free-tools/ebay-fee-calculator" },
  ],
  sources: [
    { label: "eBay.com seller protection policy", url: "https://www.ebay.com/help/policies/selling-policies/seller-protection-policy?id=4345", checkedAt: "2026-12-22" },
    { label: "eBay Seller Center: Seller protections", url: "https://www.ebay.com/sellercenter/selling/seller-protections", checkedAt: "2026-12-22" },
    { label: "eBay payment dispute seller protections", url: "https://export.ebay.com/in/fees-regulations-policies/seller-protection/payment-dispute-seller-protections/", checkedAt: "2026-12-22" },
    { label: "eBay UK seller protections", url: "https://www.ebay.co.uk/help/policies/selling-policies/seller-protections?id=4345", checkedAt: "2026-12-22" },
    { label: "eBay.com selling fees (dispute fee)", url: "https://www.ebay.com/help/selling/fees-credits-invoices/selling-fees?id=4822", checkedAt: "2026-12-22" },
  ],
  screenshotRequirements: [],
};
