import type { GrowthGuide } from "@/content/growth-guides";

// Facts: eBay.com help "Buying and printing shipping labels", eBay Seller Center shipping FAQs and eBay Labels pages, eBay.com selling fees, checked 22 December 2026. Examples are plain arithmetic with assumed numbers.
export const guide: GrowthGuide = {
  slug: "ebay-shipping-labels",
  title: "eBay Shipping Labels: Buy, Print, Void and Fix Errors",
  description: "How to buy and print eBay shipping labels on eBay.com: single and bulk steps, QR codes, label sizes, voids within 28 days, cost adjustments and worked examples.",
  primaryKeyword: "ebay shipping labels",
  region: "US (with notes for UK and Australia)",
  status: "published",
  datePublished: "2027-03-15T06:00:00Z",
  dateModified: "2026-12-22",
  topic: "Fix a problem",
  readingMinutes: 16,
  lead: "You can buy and print eBay shipping labels from Seller Hub in a few clicks, and eBay uploads the tracking number to the order for you. This guide shows each step, the label sizes, the QR code option, how to void a label, why a label price can change after you buy it, and how shipping costs fit into your profit.",
  introSummary: "To print an eBay shipping label on eBay.com, open Orders in Seller Hub, select Purchase shipping label, enter the weight and size, pick a carrier and service, choose a label format and pay. USPS, FedEx and UPS are supported. Tracking uploads to the order automatically, and unused labels can be cancelled within 28 days.",
  processFlowTitle: "How to print an eBay shipping label",
  processFlow: ["Open the order in Seller Hub", "Enter weight and size", "Pick carrier and service", "Choose label format", "Pay and print", "Ship and check tracking"],
  sections: [
    {
      heading: "1. What eBay shipping labels are and why sellers use them",
      paragraphs: [
        "An eBay shipping label is a postage label you buy inside eBay. Your buyer's name and address load into it for you. When you buy it, eBay adds the tracking number to the order.",
        "On eBay.com you can buy labels from USPS, FedEx and UPS. eBay also offers a standard envelope label for small, light items. Its Seller Center page also lists freight for oversized items and eBay International Shipping for orders that go abroad.",
        "eBay says its negotiated rates can be cheaper than the rate you pay at the post office or a carrier counter for most services. It does not give one fixed discount. The saving depends on the carrier, the service, the weight, the size and the distance. So always compare the price shown on screen before you buy.",
        "eBay also says there is no subscription fee to use eBay Labels with any carrier. You pay the label price when you print the label.",
        "Tracking is a big reason to use labels. Tracking that uploads in time helps protect you if a buyer says an item did not arrive. Our guide on eBay seller protection covers that in detail.",
        "This guide focuses on eBay.com. Section 15 lists what to check on the UK and Australian sites, because their menus and carriers are different.",
      ],
    },
    {
      heading: "2. Before you buy a label: get five things ready",
      paragraphs: [
        "Most label problems start before you click buy. Spend two minutes on this list and you avoid most mistakes.",
      ],
      bullets: [
        "A packed parcel. Weigh it on a scale with the packaging on. Do not guess.",
        "Exact size. Measure length, width and height of the packed box, not the item.",
        "The right buyer address. Check it on the order page. A wrong address can cost you the sale.",
        "The right ship-from address. eBay says your return ZIP code should match the ZIP code you ship from.",
        "A way to print. A home printer, a label printer, or a QR code for a drop-off point.",
      ],
      subsections: [
        {
          heading: "Why accuracy matters",
          paragraphs: [
            "eBay says package weight and dimensions must be accurate and rounded up to the nearest whole number. If the carrier measures your parcel and finds a bigger size or weight, the label price can be adjusted after you ship. Section 9 explains how adjustments work and how to dispute them.",
            "Choose the Irregular package option when the parcel is not a neat rectangle, is not fully boxed in corrugated cardboard, or is not packed at all. Extra carrier charges apply to irregular packages. Choose the Hazardous materials option when it applies to your item.",
          ],
        },
      ],
    },
    {
      heading: "3. How to buy and print one label, step by step", figure: { src: "/images/guides/ebay-seller-hub-orders.png", alt: "Seller Hub Orders page showing Awaiting shipment, with Shipping labels in the side menu", caption: "The Orders area of Seller Hub on eBay Australia. Shipping labels and shipping preferences sit in the side menu. Our own screenshot, December 2026. Your screen may look different by country and account." },
      paragraphs: [
        "These steps follow eBay's own help page for eBay.com. Screens change a little over time, so use the wording on your own screen if it differs.",
        "Step 1. Go to Orders in My eBay or Seller Hub and find the sold item.",
        "Step 2. Select Purchase shipping label.",
        "Step 3. Enter the package details: weight and dimensions. Round up to the next whole number.",
        "Step 4. Choose a Ship on date and a service. Add any options you want, such as signature on delivery.",
        "Step 5. Pick the label format and print size.",
        "Step 6. Select Pay with and choose how to pay.",
        "Step 7. Review the details and select Purchase shipping label.",
        "Step 8. Print the label, or save the QR code. Stick the label flat on the parcel, with no folds over the barcode.",
        "Seller Hub also lets you add a message to the dispatch confirmation email. That is a good place for a short thank-you or a note about delivery.",
        "Some options only appear on the advanced label page. If you do not see an option you need, select Switch to advanced shipping on the basic page.",
        "In the eBay app, go to Selling, then Orders, then open the order. Select the arrow next to Leave Feedback, choose Manage shipping, and then the three dots.",
      ],
    },
    {
      heading: "4. Label sizes and printing options",
      paragraphs: [
        "eBay offers three print formats on eBay.com: 8 x 11 inch, 4 x 6 inch, and 2 x 7 inch. The 2 x 7 inch format is for USPS only.",
        "The 4 x 6 inch format is the usual choice if you own a thermal label printer. The 8 x 11 inch format works on a normal home printer with plain paper or sticky paper. You can print on a home printer or a label printer.",
        "You can only change the print format before you buy. After purchase, the format is fixed. So decide first. If the label prints badly, you can reprint it free of charge.",
        "In My eBay Selling you can set your printer in Label preferences. eBay says you can print up to 100 labels at once, each with free automatic tracking.",
      ],
      table: {
        caption: "Label print formats on eBay.com",
        headers: ["Format", "Typical printer", "Notes"],
        rows: [
          ["8 x 11 inch", "Home printer", "Works with normal paper. Cut or fold to fit your parcel."],
          ["4 x 6 inch", "Label printer", "A common size for thermal printers."],
          ["2 x 7 inch", "Home or label printer", "USPS only."],
          ["QR code", "No printer needed", "Taken to a participating drop-off location."],
        ],
      },
    },
    {
      heading: "5. QR code labels: ship without a printer",
      paragraphs: [
        "If you have no printer, use a QR code. You still enter the weight, size, carrier and service. When you pick the label format, choose QR code instead of a printed label, and then buy.",
        "Only some services support QR codes. On the service list, pick one marked Yes under QR code. eBay says the QR code is emailed to you, and you can also download it from the confirmation page.",
        "Take the parcel and the code to a participating drop-off location for USPS, FedEx or UPS. A retail worker scans the code and prints the label. Some self-service kiosks also work. Before you travel, use the carrier's locator link on eBay's page to confirm your nearest location accepts QR codes.",
        "A QR code label that has been scanned at a drop-off point counts as used. You can no longer cancel it for a refund.",
      ],
    },
    {
      heading: "6. Buying labels in bulk and combining orders",
      paragraphs: [
        "If you have two or more orders to ship, use the bulk tool in Seller Hub. It saves a lot of time.",
        "In Seller Hub Orders, tick the orders. Open the Shipping dropdown and choose Purchase Shipping Labels. Edit the details in the bulk tool, select Review Purchase, then Confirm and pay, then Print Labels.",
        "If one buyer has more than one order, eBay shows a tag that says the buyer has orders to ship. Choose Combine orders per buyer to put them in one parcel under one label. For many buyers at once, filter to Awaiting shipment, set 200 orders per page, select all, choose Get shipping label, then Combine orders per buyer. The limit is 200 orders per batch.",
        "Combining saves postage and gives the buyer one parcel. But it only makes sense when the items fit together and you have promised combined shipping.",
      ],
      subsections: [
        {
          heading: "More than one package for one order",
          paragraphs: [
            "Sometimes one order needs two boxes. After you buy the first label, select Print another label for this order. Each package gets its own tracking number and is charged separately.",
            "eBay limits an order to 5 tracking numbers per transaction.",
          ],
        },
        {
          heading: "The USPS SCAN form",
          paragraphs: [
            "USPS typically requires a SCAN form when you ship 5 or more packages. Create it on the desktop site only, using the SCAN forms link in the bulk shipping tool. Make one for each bulk purchase.",
            "Once USPS scans the form, the labels on it cannot get a credit if you cancel them later. So make the form only when you are ready to hand over the parcels.",
          ],
        },
      ],
    },
    {
      heading: "7. Which carrier and service should you pick?",
      paragraphs: [
        "eBay does not tell you which carrier is cheapest, because it depends on the parcel. The label page shows prices side by side. Use that.",
        "As a guide to what eBay lists: USPS offers free home pickup. FedEx and UPS offer residential delivery seven days a week. The standard envelope is for small, light items. Freight is for oversized items.",
        "Ask three questions before you pick. First, what delivery date did your listing promise? Second, what does the parcel weigh and measure? Third, does the buyer need a signature?",
        "A cheaper, slower service can still be the right choice if your listing promised a longer handling and delivery window. A faster service can be the right choice if your promised date is close. Never choose a service slower than the one the buyer picked at checkout. eBay lists shipping slower than the service chosen at checkout as a reason sellers can lose protections.",
      ],
      table: {
        caption: "Carrier choices on eBay.com as listed by eBay",
        headers: ["Option", "What eBay says it is for"],
        rows: [
          ["USPS", "Home pickup is free. Can be paid from eBay funds or a payment method."],
          ["FedEx", "Residential delivery seven days a week. Paid from your eBay funds first."],
          ["UPS", "Residential delivery seven days a week. Paid from your eBay funds first."],
          ["eBay standard envelope", "Small, lightweight items. Cannot be cancelled once printed."],
          ["Freight", "Oversized items."],
          ["eBay International Shipping", "Orders going abroad. You ship to a US hub."],
        ],
      },
    },
    {
      heading: "8. Label options and extra fees",
      paragraphs: [
        "On the label page you can add options. eBay lists signature on delivery, additional liability coverage, displaying the postage value, and custom text on the label. Fees may apply to these.",
        "Signature on delivery can help with high-value orders. eBay's payment dispute page says orders of $750 or more need proof of signature confirmation if you challenge a dispute for an item not received. The UK page lists £450. Check your own site's page before you rely on a number. Our guide on eBay seller protection explains this rule.",
        "Additional liability coverage is extra insurance. Think about the item's value and how likely a loss is. For a low-priced item, the cost of cover may be more than the risk.",
        "The display postage value option controls whether the postage amount is shown on the label. Look at the wording on your own label screen before you choose it.",
        "Carrier surcharges are included in the label fee, based on the weight and size you entered. eBay says FedEx and UPS surcharges include fuel, extra handling, residential and delivery area charges. USPS surcharges include non-standard and dimensional noncompliance fees. The eBay shipping calculator shows them.",
      ],
    },
    {
      heading: "9. Why a label price can change after you ship: cost adjustments",
      paragraphs: [
        "Sellers often ask: I paid one price for the label, so why was I charged more later? The usual reason is a shipping cost adjustment.",
        "A carrier can weigh and measure your parcel after it ships. If its numbers are bigger than the ones you entered, it can change the price. eBay calls this a shipping cost adjustment.",
        "To check one, open Shipping Labels in Seller Hub or My eBay. For FedEx and UPS, find the transaction, open the service name link and compare the weights and sizes you entered with the carrier-audited ones. For USPS, look in the Shipping Cost Adjustments section of your Manage Shipping Labels dashboard.",
        "To dispute a USPS adjustment, contact USPS Customer Care with the tracking number and the USPS Revenue Assurance ID. eBay says USPS responds in 5 to 15 business days. For FedEx and UPS, contact eBay Customer Service. If a dispute is approved, the credit goes to your Payments account.",
        "To avoid adjustments: keep the parcel within carrier limits, enter accurate values, round up to the whole number, and make sure your return ZIP code matches the ZIP code you ship from.",
      ],
      bullets: [
        "Weigh the parcel packed, with tape, filler and the label.",
        "Measure the longest points of the box, not the item inside.",
        "Do not use a box much bigger than needed. Big boxes raise the price.",
        "If the box bulges, measure it where it bulges.",
        "Keep a photo of the packed parcel on the scale for disputes.",
      ],
    },
    {
      heading: "10. Reprint, cancel and void a shipping label",
      paragraphs: [
        "Label problems happen. A printer jams. A buyer changes the address. You pack the wrong item. Here is what eBay allows.",
      ],
      subsections: [
        {
          heading: "Reprint a label",
          paragraphs: [
            "Reprints are free within 7 days of purchase. Go to the Shipping Labels page in Seller Hub, or Manage shipping labels in My eBay, and use Download label or Download QR code. You can also use the order's More actions menu and choose Print packing slip and more.",
            "A single label also comes as a PDF attached to the confirmation email. If a label printed incorrectly, eBay says you can reprint it free of charge.",
          ],
        },
        {
          heading: "Cancel and get a refund",
          paragraphs: [
            "You have 28 days to cancel an unused USPS, FedEx or UPS label that you bought on eBay. The carrier can take up to 21 days to approve or reject the refund. An approved refund goes to your original funding source.",
            "To cancel, go to Shipping Labels in Seller Hub, or Manage shipping labels in My eBay. Select Cancel Label in the Actions column, choose a reason and select Send request.",
            "Some labels cannot be cancelled. eBay standard envelope labels cannot be cancelled once printed. A QR code label that was scanned at a drop-off point is used. A label on a USPS SCAN form that USPS has scanned cannot receive a credit.",
            "If you cancel a label and still ship the order, add the new tracking number to the order as an additional tracking number. If you do not, the buyer may see no tracking.",
          ],
        },
      ],
    },
    {
      heading: "11. Tracking, and what happens after the label is printed",
      paragraphs: [
        "eBay says tracking information uploads to the eBay order automatically when you buy the label. You do not need to type it in. The buyer can follow the parcel from their order page.",
        "Ship the parcel inside your handling time. Handling time is the number of days you promised in the listing before the parcel is sent. Shipping late can count against your seller performance, so print the label the day you pack.",
        "For the standard envelope, eBay's FAQ says the shipment does not track on the USPS website. Tracking is in My eBay or Seller Hub. It also says each shipment includes a $20 protection plan for single-item orders, and up to $50 for combined orders. Claims for loss can be filed only after 30 days, must be filed within 90 days of label creation, and cannot be more than the sold price.",
        "Keep your drop-off receipt or a photo of the parcel at the drop-off point. It is simple proof if a question comes later.",
      ],
    },
    {
      heading: "12. How shipping labels affect your profit: worked examples",
      paragraphs: [
        "Labels are a cost. They also change your fee base, because eBay charges its final value fee on the total sale amount, which includes shipping you charge the buyer.",
        "These examples use eBay.com rates for most categories: a 13.6% final value fee on the total sale up to $7,500, plus a per-order fee of $0.40 for orders over $10.00. The item cost of $15.00 and the label cost of $7.00 are assumed numbers for the example. They are not real rates.",
      ],
      table: {
        caption: "Three ways to price the same parcel (assumed item cost $15.00, assumed label $7.00)",
        headers: ["Case", "Buyer pays in total", "Final value fee (13.6%)", "Per-order fee", "Profit after item cost and label"],
        rows: [
          ["A. Price $40.00 plus $5.00 shipping charged", "$45.00", "$6.12", "$0.40", "$16.48"],
          ["B. Price $45.00 with free shipping", "$45.00", "$6.12", "$0.40", "$16.48"],
          ["C. Price $40.00 with free shipping", "$40.00", "$5.44", "$0.40", "$12.16"],
        ],
      },
      subsections: [
        {
          heading: "What this table teaches",
          paragraphs: [
            "Cases A and B give the same profit. Charging $5.00 shipping on a $40.00 item is the same, to eBay, as selling at $45.00 with free shipping. The fee base is $45.00 either way.",
            "Case C looks the same to a buyer who sees $40.00 and free shipping, but you earn $4.32 less than in case A, because the label cost comes out of your pocket.",
            "The lesson: work out the label before you set the price. Use the eBay shipping profit calculator, and the fee calculator, with your own label price. If you ship at a loss on a label, no free shipping banner will fix it.",
          ],
        },
        {
          heading: "A cost adjustment example",
          paragraphs: [
            "Imagine you bought a label at an assumed $7.00 and the carrier later changes it to $8.50 after measuring your box. That is $1.50 off your profit on this sale. In case A, profit falls from $16.48 to $14.98.",
            "If this happens on one parcel in ten, it is small. If your box is wrong on every parcel, it is a large and repeated loss. Fix the size and weight in your listing template.",
          ],
        },
      ],
    },
    {
      heading: "13. Shipping labels for international orders",
      paragraphs: [
        "On eBay.com, orders that go abroad can use eBay International Shipping. eBay's FAQ says you print a domestic label to a domestic hub, and eBay handles the international leg.",
        "Because the label goes to a US hub, you do not fill in customs forms for those orders. Eligibility rules, limits and fees are covered in our guide on eBay international shipping.",
        "If you ship abroad yourself, you pick international services in your shipping policy. Customs forms, buyer duties and carrier limits then apply. Our international shipping guide lists those steps.",
      ],
    },
    {
      heading: "14. Common label problems and how to fix them",
      paragraphs: [
        "Here are the problems we see sellers report most, with a plain fix for each. The fixes use only the options eBay lists.",
      ],
      bullets: [
        "The label printed too small or cut off. Reprint it free, and choose the right print size next time. You can only change the format before you buy.",
        "The label will not print at all. Download the PDF from the Shipping Labels page, or use the one attached to the confirmation email.",
        "I bought the wrong service. Cancel the unused label within 28 days and buy a new one. Wait for the refund decision, which can take up to 21 days.",
        "The buyer sent me a new address. Cancel the unused label, then buy a new one for the new address. Do not change the address by hand on a printed label.",
        "I cannot find the QR code. Open the Shipping Labels page and use Download QR code, or check the confirmation email.",
        "The tracking did not show on the order. Open the order and check the tracking section. If you cancelled and re-bought a label, add the new tracking number as an additional tracking number.",
        "I was charged more after shipping. Check Shipping Cost Adjustments, compare the weights and sizes, and dispute if the carrier is wrong.",
        "My parcel is too big for a service. Pick a different service, repack in a smaller box, or use freight for oversized items.",
      ],
    },
    {
      heading: "15. UK, Australia and other eBay sites",
      paragraphs: [
        "The exact steps differ on other eBay sites, and carriers differ too. Our research for this guide used the eBay.com help page. Search results show similar help pages on ebay.co.uk, ebay.com.au and ebay.ca, but we did not read them closely enough to quote their rules.",
        "Before you use the steps above on another site, check three things on your own site's page: which carriers it lists, whether the label sizes are the same, and how long you have to cancel an unused label.",
        "Do not assume that the 28-day cancellation window or the 7-day reprint window is the same on every site. We have verified those numbers only for eBay.com.",
      ],
    },
    {
      heading: "16. A short checklist for every label",
      paragraphs: [
        "Print this list or keep it near your packing table.",
      ],
      bullets: [
        "Parcel packed and weighed.",
        "Box measured at its longest points.",
        "Weight and size rounded up to the whole number.",
        "Buyer address checked on the order.",
        "Return ZIP code matches the ZIP code you ship from.",
        "Irregular package option picked if it applies.",
        "Service not slower than what the buyer chose at checkout.",
        "Label format chosen before buying.",
        "Label stuck flat, barcode clear.",
        "Parcel shipped inside handling time.",
        "Tracking checked on the order.",
      ],
    },
    {
      heading: "17. Frequently asked questions",
      paragraphs: [
        "How do I print an eBay shipping label? Go to Orders in Seller Hub or My eBay, select Purchase shipping label, enter the weight and size, choose a carrier and service, pick a label format, pay and print. The tracking number uploads to the order automatically.",
        "How much do eBay shipping labels cost? The price depends on the carrier, service, weight, size and distance. eBay says its negotiated rates can be cheaper than the post office or a carrier counter for most services, but it does not give one fixed price. The label page shows the exact price before you pay.",
        "Can I print an eBay shipping label without a printer? Yes. Choose a service marked Yes under QR code and pick QR code as the label format. Take the emailed or downloaded code to a participating USPS, FedEx or UPS location, where staff scan it and print the label.",
        "How do I cancel an eBay shipping label? Go to Shipping Labels in Seller Hub or Manage shipping labels in My eBay, select Cancel Label in the Actions column, pick a reason and send the request. You have 28 days for an unused USPS, FedEx or UPS label, and the carrier can take up to 21 days to decide on the refund.",
        "How long do I have to reprint a shipping label? eBay says reprints are free within 7 days of purchase. A label that printed incorrectly can be reprinted free of charge.",
        "Why was my label price adjusted after I shipped? A carrier can weigh and measure the parcel after it ships. If its figures are bigger than the ones you entered, it can change the price. Check Shipping Cost Adjustments and dispute the change if you think the carrier is wrong.",
        "Who pays for the label, the seller or the buyer? That depends on your listing. If you offer free shipping, you pay the label from your own funds. If you charge shipping, the buyer pays that amount, and you pay the label. The final value fee applies to the total including shipping you charge.",
        "Can I buy labels for more than one order at once? Yes. In Seller Hub, tick the orders and choose Purchase Shipping Labels. You can combine orders for one buyer, with a limit of 200 orders per batch.",
      ],
    },
  ],
  tools: [
    { label: "eBay fee calculator", href: "/free-tools/ebay-fee-calculator" },
    { label: "Profit calculator", href: "/free-tools/profit-margin-calculator" },
    { label: "Shipping profit calculator", href: "/free-tools/ebay-shipping-profit-calculator" },
  ],
  sources: [
    { label: "eBay.com help: Buying and printing shipping labels", url: "https://www.ebay.com/help/selling/shipping-items/labels/buying-printing-shipping-labels?id=4157", checkedAt: "2026-12-22" },
    { label: "eBay Seller Center: Shipping FAQs", url: "https://www.ebay.com/sellercenter/shipping/faqs", checkedAt: "2026-12-22" },
    { label: "eBay Seller Center: eBay Labels and services", url: "https://www.ebay.com/sellercenter/shipping/ebay-labels-services", checkedAt: "2026-12-22" },
    { label: "eBay.com selling fees", url: "https://www.ebay.com/help/selling/fees-credits-invoices/selling-fees?id=4822", checkedAt: "2026-12-22" },
    { label: "eBay.com help: eBay International Shipping program", url: "https://www.ebay.com/help/selling/shipping-items/setting-shipping-options/ebay-international-shipping-program?id=5348", checkedAt: "2026-12-22" },
    { label: "eBay payment dispute seller protections", url: "https://export.ebay.com/in/fees-regulations-policies/seller-protection/payment-dispute-seller-protections/", checkedAt: "2026-12-22" },
    { label: "eBay UK seller protections", url: "https://www.ebay.co.uk/help/policies/selling-policies/seller-protections?id=4345", checkedAt: "2026-12-22" },
  ],
  screenshotRequirements: [],
};
