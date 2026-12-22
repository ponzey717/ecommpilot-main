import type { GrowthGuide } from "@/content/growth-guides";

// Facts: eBay.com VeRO program page, eBay.com Seller Center intellectual property page and eBay.com VeRO policy page, checked 22 December 2026.
// This guide describes eBay.com. eBay.co.uk and eBay.com.au pages were not used for VeRO, so sellers there should confirm details on their own site.
export const guide: GrowthGuide = {
  slug: "ebay-vero",
  title: "eBay VeRO Explained: Avoid Takedowns and Fix a Notice",
  description: "What eBay VeRO means for sellers: why listings are removed, what to do after a notice, how appeals and counter notices work, and how to avoid repeat violations.",
  primaryKeyword: "ebay vero",
  region: "US (eBay.com), with notes for other sites",
  status: "published",
  datePublished: "2027-04-08T06:00:00Z",
  dateModified: "2026-12-22",
  topic: "Fix a problem",
  readingMinutes: 19,
  lead: "VeRO is eBay's program that lets owners of brands, copyrights and other intellectual property report listings that may infringe their rights. If you get a VeRO notice, eBay removes the listing, often without warning. This guide explains what VeRO is, what to do in the first hour, how to appeal, and how to avoid the problem next time.",
  introSummary: "eBay VeRO, the Verified Rights Owner program, lets rights owners report listings that may infringe their intellectual property. When a report is upheld, eBay can remove the listing, warn you, restrict your selling or suspend your account. Repeat violations bring tougher action. You can appeal with proof of permission, ask the rights owner to retract, or revise the listing.",
  processFlowTitle: "What to do after a VeRO notice",
  processFlow: ["Read the notice", "Do not relist", "Find the cause", "Appeal, retract or revise", "Fix your process"],
  sections: [
    {
      heading: "1. What eBay VeRO is, in plain words",
      paragraphs: [
        "VeRO stands for Verified Rights Owner. It is a program run by eBay for people who own intellectual property, or who act for the owner. Intellectual property means things like trademarks, copyrights, designs and patents. A rights owner uses VeRO to tell eBay about a listing that may break their rights.",
        "eBay's own page describes it as a program for rights owners and their authorized representatives to report listings that may infringe. It covers infringing intellectual property, counterfeits or replicas, and copyrighted content used without permission.",
        "For a seller, VeRO looks like this. You list an item. A rights owner reports it. eBay checks the report, and if it finds a violation, it can remove your listing and tell you why. You do not get to argue before the removal. eBay removes reported listings quickly, which is why it may not contact you first.",
        "VeRO is a big topic for dropshippers. You list items you do not hold. You often reuse supplier photos and text. You may use a brand name in your title to help buyers find the item. Each of these is a common way to trigger a report. We explain each one in this guide.",
        "A note on scope. We based this guide on eBay's US pages. Other eBay sites have their own help pages, and local law differs. If you sell on eBay.co.uk or eBay.com.au, read the VeRO and intellectual property pages on your own site as well. Nothing here is legal advice.",
      ],
    },
    {
      heading: "2. Who can report you and how",
      paragraphs: [
        "Rights owners have several ways to report a listing. The main route is the VeRO Portal. There, owners can submit reports, manage more than one brand and track what they have reported.",
        "For copyright claims, an owner can also send a DMCA notice to eBay's designated agent. eBay's page says that a valid notice must include things like a signature, a description of the work and where the material appears, contact details, a good-faith statement and a statement under penalty of perjury. Claims about items outside the US and claims that are not about copyright must go through the VeRO Portal.",
        "People who are not rights owners can report too. On an item page, they use the question-mark icon, choose Submit report and pick a reason. That means a buyer or another seller can start a report, although eBay says it acts on intellectual property reports as legally required.",
        "After a report, the process is simple. eBay reviews the report for completeness and may contact the rights owner. If it finds a violation, it may remove the listing and tell the seller the reason. Repeat violators may face selling restrictions or account suspension.",
      ],
      table: {
        caption: "Ways a listing can be reported (eBay.com)",
        headers: ["Reporter", "How they report", "What it usually covers"],
        rows: [
          ["Rights owner or agent", "VeRO Portal", "Trademark, copyright, counterfeit and other intellectual property claims, including non-US items"],
          ["Copyright owner", "DMCA notice to eBay's designated agent", "Copyright claims"],
          ["Anyone else", "Question-mark icon on the item page, then Submit report", "A reason chosen from a list"],
        ],
      },
    },
    {
      heading: "3. What VeRO does not cover",
      paragraphs: [
        "It helps to know the limits, because some sellers think VeRO lets a brand stop all resale. It does not.",
        "eBay's VeRO page says the program does not cover resale control, minimum price rules, or items that governments control as illegal. Its intellectual property page says eBay does not accept reports based only on selective distribution, minimum advertised price (MAP) pricing or other private contract terms.",
        "Also, VeRO cannot be used to report stolen items. Those go to law enforcement.",
        "What does this mean for you? A brand cannot use VeRO simply because it dislikes that you sell its genuine product at a low price. A report has to be about intellectual property, such as a fake product, a copied photo or a misused logo.",
        "Be careful, though. This does not give you permission to resell any branded item. eBay also says it cannot verify whether an item is authentic or legal to sell, so you must confirm that yourself. We are not lawyers. If you sell branded goods, take advice on your own situation.",
      ],
    },
    {
      heading: "4. What happens to your listing and account",
      paragraphs: [
        "When eBay upholds a report, you get a message. eBay's page says the notice tells you the reason, the part of the listing that may have infringed and, where possible, how to revise it.",
        "What eBay can do falls into four steps. It can remove the listing or other content, issue a warning, restrict your activity or suspend the account. Which one you get depends on the case and on your history.",
        "If the item itself infringes, no listing for it is allowed. If only your wording or pictures infringe, you may be able to revise the listing and take the problem content out.",
        "Repeat violations bring escalating action. That can run from selling restrictions all the way to permanent suspension. You may be eligible for a fee refund, depending on the policy violated and your history.",
      ],
      subsections: [
        {
          heading: "Three facts that surprise sellers",
          paragraphs: [
            "First, ending the listing yourself does not clear a violation that was already reported. The record stays.",
            "Second, a revised listing is reviewed as a separate case. That is true even if your appeal of the original was denied. So a revised listing can succeed even when the first appeal fails.",
            "Third, eBay does not always warn you first. It removes reported listings quickly. Read your Messages in My eBay every day, so you see notices at once.",
          ],
        },
      ],
    },
    {
      heading: "5. Why honest sellers still get VeRO notices",
      paragraphs: [
        "Many sellers who get a notice did nothing deliberate. The causes are usually small and avoidable. eBay's own advice lists the main ones, and we add what each means for a dropshipper.",
      ],
      table: {
        caption: "Common triggers and a safer habit (based on eBay's seller advice)",
        headers: ["Trigger", "Why it is a problem", "Safer habit"],
        rows: [
          ["A brand name in the title of an item that is not that brand", "Suggests the item is genuine or made by the brand", "Use brand names only for genuine brand products. For accessories, say fits or for, for example for a named phone model"],
          ["Photos or text copied from a website, catalog or stock source", "Copyright belongs to the owner", "Take your own photos, or get written permission"],
          ["Unauthorized logos on the item or in the pictures", "May break trademark rights", "Avoid logos you have no right to use"],
          ["Listing items made for another market", "Parallel imports can infringe in some places", "Do not list region-restricted products for other markets"],
          ["Wrong warranty claims", "Misstates the brand's terms", "Check the manufacturer's terms before you promise a warranty"],
          ["Replica, fake, dupe or lookalike items", "eBay says counterfeits, fakes, dupes and replicas of branded items are not allowed", "Do not list them at all"],
        ],
      },
      subsections: [
        {
          heading: "The dropshipping angle",
          paragraphs: [
            "When you dropship, you list before you own the item. You rely on a supplier's photos and description. You may not know the item's exact brand status. Each of those gaps is a place for a mistake.",
            "Supplier photos are the biggest risk. A supplier may have copied them from the brand or from another seller. If you copy them again, you share the problem. Take new photos if you can, or use images you have the right to use.",
            "Another risk is the supplier's description. It may name a famous brand to attract clicks, or it may claim a feature the brand has. Rewrite the listing in your own words and only state what you can check.",
          ],
        },
      ],
    },
    {
      heading: "6. Before you list: a six-step VeRO check",
      paragraphs: [
        "Run this check on every new product. It takes a few minutes and can save your account.",
      ],
      subsections: [
        {
          heading: "Step 1: Name the brand honestly",
          paragraphs: [
            "Look at the item. Does it show a brand name or logo? If it does, you need to be sure the item is genuine and that you are allowed to sell it. If it does not, you must not suggest a brand in the title or the description.",
          ],
        },
        {
          heading: "Step 2: Check the rights owner's profile",
          paragraphs: [
            "Rights owners can create a free VeRO participant profile with eBay. eBay tells sellers to check that profile first when they want to contact an owner. The profile can show what the owner cares about. Read it for any brand you plan to sell.",
          ],
        },
        {
          heading: "Step 3: Check your images",
          paragraphs: [
            "Ask where each photo came from. If you cannot say, do not use it. eBay's advice is not to use third-party images or text without written permission.",
          ],
        },
        {
          heading: "Step 4: Check the market",
          paragraphs: [
            "Is this item made for the market where you sell? If it is a product made for another region, do not list it for a different market, because it can count as a parallel import.",
          ],
        },
        {
          heading: "Step 5: Check your words",
          paragraphs: [
            "Read the title and description as a rights owner would. Remove brand names that do not apply. Replace claims such as same as the original with plain facts about the item. Use compatibility words such as fits or for when the item is an accessory.",
          ],
        },
        {
          heading: "Step 6: Keep a record",
          paragraphs: [
            "Save proof for each product: the supplier name, the supplier page, the date and the source of each image. If you ever need to appeal, this record is what you will need.",
          ],
        },
      ],
    },
    {
      heading: "7. If you get a VeRO notice: what to do in the first hour",
      paragraphs: [
        "Stay calm and work in order. Hasty actions make things worse.",
      ],
      bullets: [
        "Read the notice in full. Write down the listing number, the reason, the rights owner and the part of the listing named.",
        "Do not relist the item with the same content. Ending a listing does not clear a reported violation, and eBay says repeat violations bring escalating consequences.",
        "Check your other listings for the same photos, text or brand. The same problem may exist elsewhere, and another report may be coming.",
        "Decide which of the three routes below fits your case.",
        "Keep a copy of every message you send and receive.",
      ],
    },
    {
      heading: "8. Your three options: appeal, retraction or revision",
      paragraphs: [
        "eBay's intellectual property page lists three options after a removal. Pick the one that matches your evidence.",
      ],
      table: {
        caption: "Your options after a VeRO removal (eBay.com)",
        headers: ["Option", "Use it when", "What you do"],
        rows: [
          ["Appeal", "You have evidence that the rights owner gave you permission", "Send documentation, such as a contract, to vero@ebay.com"],
          ["Ask the rights owner to retract", "You think the report was a mistake, or you can settle it with them", "Contact the owner. eBay's notice includes their contact details. They can send a retraction to eBay"],
          ["Revise the listing", "You have no evidence of permission, but the problem is in your wording or pictures", "Use the Resolution Hub. Remove the problem content and follow the listing policies"],
        ],
      },
      subsections: [
        {
          heading: "Option 1: Appeal with proof of permission",
          paragraphs: [
            "An appeal needs evidence. eBay's page names documentation of permission from the rights owner, such as a contract. Without such proof, an appeal has little to stand on. A statement that the item is genuine, with no proof, is unlikely to be enough, because eBay says it cannot verify authenticity.",
            "Write your appeal in short, plain sentences. Give the listing number, your user ID and what you are asking for. Attach the contract or the written permission. Do not argue about unrelated matters.",
          ],
        },
        {
          heading: "Option 2: Ask the owner to retract",
          paragraphs: [
            "Many reports are retracted after a polite message. Check the owner's VeRO participant profile before you write. Then send a short message.",
            "Include your eBay user ID, your eBay email, the removed listing numbers and product images if possible. State what you sold, where it came from and what you will change. Keep it factual and polite. Do not make threats.",
            "Retractions are emailed to eBay by an authorized address of the owner. The owner, not you, sends it. You cannot make them do it, so be realistic about the chance.",
          ],
        },
        {
          heading: "Option 3: Revise the listing",
          paragraphs: [
            "If the problem is a photo, a brand word or a text claim, the quickest fix is often to remove it. Use the Resolution Hub to submit the revised listing. eBay reviews it as a separate case.",
            "Revise honestly. Take the brand word out. Replace the copied photo with your own. Remove a claim you cannot support. Then keep the same changes in all your other listings for that product.",
          ],
        },
      ],
    },
    {
      heading: "9. Counter notices for US copyright reports",
      paragraphs: [
        "There is one more route, and it is narrow. It applies only to US copyright reports. If you believe a copyright report is wrong, you can send a counter notice under the DMCA, 17 U.S.C. section 512(g)(3), to copyright@ebay.com.",
        "eBay says that if the counter notice is valid, it forwards it to the rights owner and reinstates the listing after 10 business days, unless the owner tells eBay that they have filed a court action.",
        "This is a legal step, so think before you use it. A counter notice makes a formal statement to the rights owner. If you are not sure you are right, get legal advice first. It is not a tool for trademark reports, and it is not for items outside the US copyright process. For those, use the three options in section 8.",
      ],
    },
    {
      heading: "10. A short template for contacting a rights owner",
      paragraphs: [
        "Keep this message short. We give a plain outline, not a legal letter. Fill in your details and remove what does not apply.",
        "Line one: Hello, my eBay user ID is [ID] and my eBay email is [email]. Line two: eBay removed my listing [number] after a report from your company. Line three: I sold [describe the item]. I bought it from [supplier]. I did not intend to infringe your rights. Line four: I have removed [the photo, the brand word, the claim] and I will not use it again. Line five: Please would you consider retracting the report. Line six: Thank you for your time. Attach a photo of the item if you have one.",
        "Do not argue, accuse or ask for money. Do not send the same message many times.",
      ],
    },
    {
      heading: "11. Protecting your account from repeat violations",
      paragraphs: [
        "A single notice is a warning sign. Several are a pattern, and eBay treats patterns seriously. Repeat violations can lead to selling restrictions and, in the end, permanent suspension. The Selling practices policy also lists removing listings, warnings, restrictions and suspension as the actions eBay may take if you do not follow its rules.",
        "Here is how to lower the risk across your whole store, not just one listing.",
      ],
      bullets: [
        "Audit your listings. Search your own store for brand names and check each one.",
        "Replace third-party photos in your best sellers first.",
        "Write your own titles and descriptions instead of pasting supplier text.",
        "Remove items you cannot prove are genuine.",
        "Train anyone who lists for you. Give them a short written checklist.",
        "Keep a log of notices, dates and outcomes. If you see the same brand twice, stop listing that brand.",
        "Do not open a new account to dodge a restriction. eBay's multiple accounts page says opening accounts to avoid restrictions is not allowed, and a suspended seller cannot open a new account.",
      ],
    },
    {
      heading: "12. The four kinds of intellectual property, in simple terms",
      paragraphs: [
        "eBay's page says listings can infringe copyrights, trademarks, designs, patents or utility models. You do not need to be an expert, but you should know what each word means in daily selling. These are general explanations, not legal advice, and the rules differ by country.",
      ],
      table: {
        caption: "Intellectual property types and how a seller meets them",
        headers: ["Type", "Simple meaning", "How a seller can trip over it"],
        rows: [
          ["Trademark", "A name, logo or sign that tells buyers who made a product", "Using a brand name or logo on an item or in a title when the item is not that brand"],
          ["Copyright", "Protection for original works such as photos, text and artwork", "Copying a photo or description from a website, catalog or another listing"],
          ["Design", "Protection for how a product looks", "Selling a close copy of a protected product design"],
          ["Patent or utility model", "Protection for how a product works", "Selling an item that copies a patented feature"],
        ],
      },
      subsections: [
        {
          heading: "Why the first two cause most notices",
          paragraphs: [
            "Trademark and copyright problems are the ones sellers can see. A logo is visible. A copied photo is visible. Design and patent problems are harder to spot, because you may not know a product copies a protected feature.",
            "That is why a supplier is not a safe shield. A supplier may offer a cheap copy of a branded product. You may never know. If the item looks like a famous brand's product, treat it with suspicion before you list it.",
          ],
        },
      ],
    },
    {
      heading: "13. Four worked scenarios",
      paragraphs: [
        "These examples are made-up situations to show how to think. They are not eBay cases, and the right answer for your real case can differ.",
      ],
      subsections: [
        {
          heading: "Scenario A: the phone case with a famous name in the title",
          paragraphs: [
            "A seller lists a plain silicone phone case. The title starts with a famous phone brand name, then the word case. The case is unbranded and is made by someone else. The report says the title suggests the case is made by the brand.",
            "What went wrong: the title used the brand name as if it described the product. What to do: revise the title so it says the case is for a named phone model. That follows eBay's advice to use compatibility terms such as fits or for for accessories. Use the Resolution Hub to submit the revised listing.",
          ],
        },
        {
          heading: "Scenario B: the copied product photo",
          paragraphs: [
            "A seller dropships a kitchen gadget. The supplier's photos came from another seller's store. The original photographer reports the listing for copyright.",
            "What went wrong: the seller reused an image without permission. What to do: remove the photo, take your own photos when the stock arrives or use images you have rights to, then revise the listing. Check every other listing that uses the same supplier's photos.",
          ],
        },
        {
          heading: "Scenario C: a genuine branded item with a permission letter",
          paragraphs: [
            "A seller buys branded goods from an authorized distributor and holds a written agreement that allows resale. A report arrives anyway.",
            "What to do: appeal. eBay's page says to send evidence of permission, such as a contract, to vero@ebay.com. Attach the document and keep the message short. Without that paper, the appeal would be weak.",
          ],
        },
        {
          heading: "Scenario D: the item looks like a luxury brand",
          paragraphs: [
            "A seller lists a handbag described as inspired by a luxury brand. Pictures show a very similar design. The title uses the luxury brand name.",
            "What went wrong: eBay says that counterfeits, fakes, dupes and replicas of branded items are not allowed. What to do: do not relist it, remove the product and check the rest of your catalog for similar items. This is not a case to appeal unless you have proof of rights.",
          ],
        },
      ],
    },
    {
      heading: "14. Keep a VeRO evidence file",
      paragraphs: [
        "A short record makes appeals and messages to rights owners much easier. Keep one row per product in a sheet. The table shows the columns we suggest.",
      ],
      table: {
        caption: "A simple evidence record for each product",
        headers: ["Column", "What to write"],
        rows: [
          ["Product and listing number", "Your title and the eBay item number"],
          ["Supplier and link", "Who you buy from and the supplier page"],
          ["Brand status", "Branded, unbranded, or unknown"],
          ["Proof of authenticity or permission", "Invoice, contract or written permission, if you have one"],
          ["Image source", "Your own photo, licensed image, or permission note"],
          ["Date checked", "The day you ran your checklist"],
        ],
      },
    },
    {
      heading: "15. Quick decision guide",
      paragraphs: [
        "Use this table to pick your next step fast. It is a guide, not a promise of the result.",
      ],
      table: {
        caption: "Which route fits your situation",
        headers: ["Your situation", "Best next step"],
        rows: [
          ["You have a contract or written permission from the owner", "Appeal with the document"],
          ["You sold a genuine item but used a copied photo", "Revise the listing with your own photo"],
          ["You used a brand name in the title for an accessory", "Revise to use fits or for with the device name"],
          ["You think the owner made a mistake", "Contact the owner and ask for a retraction"],
          ["It is a US copyright report and you are sure it is wrong", "Consider a counter notice, after legal advice"],
          ["You cannot prove the item is genuine", "Do not relist. Remove the product from your store"],
          ["You have had more than one notice", "Audit every listing and stop selling the brands involved"],
        ],
      },
    },
    {
      heading: "16. Common mistakes",
      paragraphs: [
        "These are common mistakes. Each one makes a bad situation worse.",
      ],
      bullets: [
        "Relisting at once with the same pictures and words.",
        "Ending other listings in a panic, without checking which ones carry the problem.",
        "Arguing in your appeal instead of attaching proof.",
        "Assuming a genuine item is always safe to list with the brand name.",
        "Using the brand name to get search traffic when the item is not that brand.",
        "Ignoring eBay messages for days.",
        "Opening a second account to keep selling the same item.",
        "Using a counter notice without checking that it applies to your case.",
      ],
    },
    {
      heading: "17. Frequently asked questions",
      paragraphs: [
        "What does VeRO mean on eBay? VeRO stands for Verified Rights Owner. It is an eBay program that lets rights owners and their authorized agents report listings that may infringe their intellectual property, including counterfeits or replicas and copyrighted content used without permission.",
        "Why was my eBay listing removed for VeRO when my item is genuine? A listing can be removed because of its content, not only the item. A copied photo, a brand name used in the wrong way or a misstated warranty can all lead to a report. eBay says that if only the wording or images infringe, you may be able to revise the listing.",
        "How do I appeal a VeRO takedown? If you have evidence of permission from the rights owner, such as a contract, send it to vero@ebay.com. You can also contact the rights owner and ask for a retraction, or revise the listing through the Resolution Hub if you lack proof.",
        "Can eBay suspend my account for VeRO violations? Yes. eBay can remove the listing, issue a warning, restrict your activity or suspend the account. Repeat violations can bring escalating consequences, from selling restrictions to permanent suspension.",
        "Does ending my listing clear a VeRO violation? No. eBay says that ending a listing does not clear a violation that was already reported. A revised listing is reviewed as a separate case.",
        "Can a brand stop me selling its genuine product at a low price? Not through VeRO alone. eBay says VeRO does not cover resale control or minimum price rules, and it does not accept reports based only on selective distribution or MAP pricing. Other legal issues may still apply, so take advice if you are unsure.",
        "How long does a DMCA counter notice take? For US copyright reports, eBay says that if a counter notice is valid, it forwards it to the rights owner and reinstates the listing after 10 business days, unless the owner tells eBay they have filed a court action.",
        "Can a dropshipper avoid VeRO problems? You can lower the risk a lot. Use your own photos and words, never use a brand name for an item that is not that brand, avoid products made for another region, and keep proof of where each item came from.",
      ],
    },
  ],
  tools: [
    { label: "eBay fee calculator", href: "/free-tools/ebay-fee-calculator" },
    { label: "eBay dropshipping profit calculator", href: "/free-tools/ebay-dropshipping-profit-calculator" },
  ],
  sources: [
    { label: "Verified Rights Owner (VeRO) program (eBay.com)", url: "https://pages.ebay.com/vero/", checkedAt: "2026-12-22" },
    { label: "Intellectual property, Seller Center (eBay.com)", url: "https://www.ebay.com/sellercenter/resources/intellectual-property", checkedAt: "2026-12-22" },
    { label: "VeRO policy (eBay.com)", url: "https://www.ebay.com/help/policies/listing-policies/verified-rights-owner-program-vero-ebay-policies?id=4349", checkedAt: "2026-12-22" },
    { label: "Multiple accounts (eBay)", url: "https://export.ebay.com/en/first-steps/how-use-ebay-seller-account/multiple-accounts/", checkedAt: "2026-12-22" },
    { label: "Selling practices policy (eBay.com)", url: "https://www.ebay.com/help/policies/selling-policies/selling-practices-policy?id=4346", checkedAt: "2026-12-22" },
  ],
  screenshotRequirements: [],
};
