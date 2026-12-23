import type { GrowthGuide } from "@/content/growth-guides";

// Facts: eBay.com help "Registering as a seller" and "Setting up your account", eBay UK registering help, eBay export seller account type page, eBay Seller Center tax information, eBay Stores terms. Checked 22 December 2026. Examples are plain arithmetic with assumed numbers.
export const guide: GrowthGuide = {
  slug: "ebay-business-account",
  title: "eBay Business Account: How to Open or Switch to One",
  description: "How to open an eBay business account or upgrade a personal one: steps, documents, bank rules, the one-way switch, tax reports and which type suits your selling.",
  primaryKeyword: "ebay business account",
  region: "US, UK and other eBay sites",
  status: "published",
  datePublished: "2027-01-11T06:00:00Z",
  dateModified: "2026-12-22",
  topic: "Fix a problem",
  readingMinutes: 16,
  lead: "An eBay business account is the account type for registered businesses and sole proprietors. You can open one when you register, or upgrade a personal account later. The upgrade cannot be undone. This guide gives the exact steps, the documents eBay may ask for, the bank rules that trip people up, and a simple way to decide which type you need.",
  introSummary: "To get an eBay business account, choose Create a business account when you register. If you already have a personal account, go to Account settings, then Personal information, then Edit next to Account type, confirm, and enter your business details. eBay says that once you upgrade, you cannot go back to a personal account.",
  processFlowTitle: "How to get an eBay business account",
  processFlow: ["Decide if you need one", "Gather business details", "Register or upgrade", "Verify your identity", "Link a matching bank account", "Check your tax settings"],
  sections: [
    {
      heading: "1. What an eBay business account is",
      paragraphs: [
        "eBay has two main account types for sellers: personal and business. A personal account is for individuals who are not selling through a registered business. A business account is for registered businesses and sole proprietors.",
        "eBay's account page says a business account gives you more options for managing listings, returns and shipping. It also gives access to advanced tools and certain eBay Store subscriptions, lets you register under a company name that appears on correspondence and invoices, and gives access to business programs and dedicated customer support.",
        "In plain words, the business account is the account type built for people who sell as a business, not just to clear out a cupboard.",
        "This guide is for sellers on eBay.com first, because most readers ask about the US. Section 12 covers the UK, where eBay publishes its own document list.",
        "A warning before we start. Opening a business account is not just a button. It changes who eBay thinks you are. It asks for legal details, and the switch cannot be reversed. Read the whole guide before you click.",
      ],
    },
    {
      heading: "2. Personal or business account: how to choose",
      paragraphs: [
        "eBay does not give one test that fits every seller. Its pages give clues. Business sellers should register as business sellers, and eBay's page says the bank account type should match the eBay account type. A business bank account goes with a business eBay account.",
        "Use the questions below. Answer them honestly.",
      ],
      table: {
        caption: "A simple way to choose an account type",
        headers: ["Question", "If yes, lean towards", "Why"],
        rows: [
          ["Do you buy items to resell for profit on a regular basis?", "Business", "Your selling is a business activity. Check your local rules."],
          ["Do you run a registered company, LLC or partnership?", "Business", "eBay offers business registration for these types."],
          ["Do you have a business bank account for eBay payouts?", "Business", "eBay says bank account type should match account type."],
          ["Do you want to use business-only options such as certain Store subscriptions?", "Business", "eBay lists access to certain Stores for business accounts."],
          ["Do you sell a few of your own used items once in a while?", "Personal", "Personal accounts are for individuals not selling through a registered business."],
          ["Do you want the option to go back later?", "Personal, until you are sure", "The business upgrade cannot be reversed."],
        ],
      },
      subsections: [
        {
          heading: "What we cannot tell you",
          paragraphs: [
            "We cannot tell you whether the law calls your selling a business. That depends on where you live. Tax and trading rules vary. Ask an accountant or your tax authority.",
            "We also found no page on eBay that lists a different final value fee for business and personal accounts. The fee depends on category and Store level. Use the eBay fee calculator and your Seller Hub, not a rumour, to check what you pay.",
          ],
        },
      ],
    },
    {
      heading: "3. What you need before you register",
      paragraphs: [
        "Gather these first. It saves you from stopping halfway.",
        "For all account types, eBay asks for your name, email address, password, then your contact address and telephone number. For a business account, it also asks for your business name, business type and address, plus any beneficial owners, officers, directors or account managers.",
        "eBay.com lists these business types: sole proprietor or single-member LLC, corporation or multi-member LLC, and partnership. Its seller registration page also covers publicly traded companies and charities or nonprofits.",
      ],
      bullets: [
        "Your legal business name, exactly as on your registration papers.",
        "Your doing-business-as name, if you have one.",
        "Your EIN, if you are a US registered business seller.",
        "A physical business address. eBay says no PO boxes.",
        "Names and details of owners, directors, partners and principal officers.",
        "A business checking account in the same name, if you register as a business.",
        "A phone that can receive a call or text for verification.",
      ],
    },
    {
      heading: "4. How to open a new eBay business account",
      paragraphs: [
        "On the eBay registration page, select Create a business account. eBay then asks for your business name, business type and address.",
        "Enter your details. Choose a strong password. Then verify the account. eBay says you must verify your account before you can buy or sell, and that it emails you instructions.",
        "After that, set up seller registration. eBay verifies your identity, the bank account for payouts, and your business details. Verification happens at registration and again whenever relevant details change.",
        "Take your time with names. The name on your eBay account, your documents and your bank account must match. This is the most common cause of delays.",
      ],
    },
    {
      heading: "5. How to switch from a personal account to a business account",
      paragraphs: [
        "If you already have a personal account, you can upgrade it. eBay lists these steps for accounts with bank-account payouts.",
        "Step 1. Go to Account settings in My eBay.",
        "Step 2. Select Personal information.",
        "Step 3. Select Edit next to Account type. You may be asked to sign in again.",
        "Step 4. Select Confirm to upgrade to a business account.",
        "Step 5. Say whether you operate as a legal entity or as a sole proprietor, then select Continue.",
        "Step 6. Enter your business information, such as name, contact information and returns policy, then select Save.",
        "eBay's page has a separate set of steps for accounts that receive payouts through Payoneer. We did not read those steps in full, so check them on eBay if that is you.",
      ],
      subsections: [
        {
          heading: "The upgrade is one way",
          paragraphs: [
            "eBay says that once you upgrade, it will not be possible to revert to a personal account. Think of it like signing a lease. You cannot just hand back the keys.",
            "That is why we suggest you wait until your selling is regular and you have your business details ready. If you are still testing a product idea, a personal account lets you test without a permanent change. If your selling is already a business, do not delay for the wrong reasons.",
          ],
        },
        {
          heading: "Will my listings and history move over?",
          paragraphs: [
            "eBay's pages that we read do not say what happens to your history, feedback or listings during an upgrade. We will not guess. Before you upgrade, ask eBay Customer Service, and keep a record of your listings.",
          ],
        },
      ],
    },
    {
      heading: "6. Verification: documents eBay may ask for",
      paragraphs: [
        "eBay says it verifies you at seller registration, before you use an eBay balance, after you reach certain sales amounts, when it sees unusual selling activity, and when you update relevant account information. If it cannot verify you, it may contact you or show a banner on your account, and payouts may be held until verification is done.",
        "On eBay.com, individual sellers need a full name, an address with country of residence and no PO boxes, a date of birth and a Social Security Number. Registered business sellers need a legal business name, a DBA name if any, an EIN, a physical business address, identity details for stakeholders such as beneficial owners, directors, partners and principal officers, and the stock exchange and ticker for public companies only.",
        "eBay may also email you to ask for a photo of a government ID, and sometimes a selfie. For US residents, accepted individual IDs include a US passport, a driver's license, a state ID card, a residence permit, an employment authorization card, a permanent resident card and a Puerto Rico electoral ID.",
      ],
      table: {
        caption: "Business document examples on eBay.com, by business type",
        headers: ["Business type", "Examples of accepted documents"],
        rows: [
          ["Sole proprietor", "IRS 147c EIN letter, the first page of your last two years of tax returns (redacted), an unexpired business license, a tax certificate or permit, or a Secretary of State document with the state seal"],
          ["LLC or corporation", "The sole proprietor documents plus certified articles of incorporation or organization, and in some cases a certificate of good standing"],
          ["Partnership", "The above plus a partnership agreement"],
          ["Nonprofit", "A letter of authorization and proof of nonprofit registration"],
        ],
      },
      bullets: [
        "eBay says IRS documents completed by the customer, such as a W-9, are not acceptable as verification documents.",
        "Names must match your eBay account.",
        "Documents must be current, unexpired and readable edge to edge, including all four corners.",
        "Accepted file types are JPEG, JPG, PDF and PNG.",
        "Size limits are 4 MB for photo IDs and 10 MB for other documents.",
      ],
    },
    {
      heading: "7. The bank account rules that cause most problems",
      paragraphs: [
        "Payouts go to the bank account you link. The most common problem is a mismatch.",
        "eBay.com lets you link a checking account, or a Visa or Mastercard debit card. The account holder name on the bank and eBay accounts must match. For business accounts, the bank's business name must match the name you register with. The account type must match too: a business eBay account needs a business checking account.",
        "To verify the account, eBay needs the account name, bank name, routing number and account number.",
      ],
      subsections: [
        {
          heading: "Three ways to verify the bank account",
          paragraphs: [
            "Bank login is recommended. If your bank appears in the Add a bank account list, you log in through it.",
            "Microdeposits are the second option. eBay sends two small deposits that arrive in 2 to 4 business days. Enter the amounts only after they arrive, or the verification can fail.",
            "A bank statement is the third. It must be a color PDF from your bank, dated within three months. It must show your name, the last four digits of the account, the bank name and your eBay address. Screenshots and voided checks are not accepted. Credit unions must show the account number, not the member number. The maximum size is 10 MB.",
          ],
        },
      ],
    },
    {
      heading: "8. Taxes and tax forms for business sellers",
      paragraphs: [
        "eBay does not give tax advice. Its tax policy says sellers must follow all tax regulations that apply to eBay sales, and must declare and pay income tax on eBay sales income.",
        "Two things matter for most US business sellers. The first is the Form 1099-K. The second is sales tax, which is covered in our guide on eBay sales tax.",
        "On 1099-K, eBay's Seller Center says that for 2025 sales, eBay issues a Form 1099-K to sellers with more than $20,000 in gross sales and more than 200 transactions. The threshold is lower in some states, which eBay lists. eBay says the form reports gross amounts, before credits, discounts, fees and refunds, and that receiving one does not mean you owe tax, since tax applies to net income. Multiple accounts under the same SSN or ITIN are combined for the threshold.",
        "These thresholds can change from year to year. Check eBay's tax information page for the current year before you rely on any number.",
        "For LLCs, eBay lets you set your tax filing status in account settings: owned by an individual, owned by an entity, or filed Form 8832.",
      ],
      subsections: [
        {
          heading: "A worked example with assumed numbers",
          paragraphs: [
            "Say a seller has 150 sales in a year averaging $150. Gross sales are $22,500. That is above $20,000, but 150 transactions is below 200, so under the federal numbers eBay quotes, no 1099-K would be issued on those two tests alone. A seller in a state with a lower limit may still get one.",
            "Say another seller has 250 sales averaging $60. Gross sales are $15,000. That is more than 200 transactions but under $20,000, so again no form under the federal numbers. Both tests must be met.",
            "None of this changes what you owe. You still report your income. Keep your own records.",
          ],
        },
      ],
    },
    {
      heading: "9. Costs: does a business account change what you pay?",
      paragraphs: [
        "A business account itself does not carry a fee on the eBay pages we read. We found no monthly price for the account type.",
        "What can cost money is a Store subscription. eBay says business accounts have access to certain Store subscriptions. On eBay.com the yearly-term prices run from $4.95 to $2,999.95 a month, and the monthly-term prices are higher. Our eBay Store subscription guide has the full table and a break-even test.",
        "Your selling fees follow your category and Store level. On eBay.com, most categories pay 13.6% of the total sale up to $7,500 per item, plus a per-order fee of $0.30 for orders of $10.00 or less and $0.40 above. Use the fee calculator to see what you keep.",
        "Your business may also have its own costs outside eBay, such as registration, accountant fees and a business bank account. Those are outside this guide.",
      ],
    },
    {
      heading: "10. Business sellers and product rules",
      paragraphs: [
        "Business status can add duties. eBay says business sellers of certain general-use or children's products shipped into the US need a General Certificate of Conformity or a Children's Product Certificate. You upload it on the eBay website or in Seller Hub, not the app. Without a valid certificate, listings may not be visible to US customers.",
        "eBay also says sellers can add Public Business Information in Account Settings to meet Digital Services Act requirements for EU buyers.",
        "If you drop-ship, remember that eBay's policies on drop shipping apply regardless of account type. A business account does not change them. Our guide on whether you can dropship on eBay explains the rules.",
      ],
    },
    {
      heading: "11. Common mistakes and how to avoid them",
      paragraphs: [
        "These are the mistakes that cost sellers time. Each is easy to avoid.",
      ],
      bullets: [
        "Upgrading in a hurry. The change cannot be reversed. Gather your details first.",
        "Using a personal bank account for a business account. eBay says account types should match.",
        "Names that do not match. Use the exact legal name on your documents, account and bank.",
        "Using a PO box. eBay says no PO boxes for business addresses.",
        "Sending a W-9 as proof. eBay says customer-completed IRS forms are not accepted.",
        "Sending a document cut off at the edges. All four corners must show.",
        "Sending a screenshot of a bank statement. eBay says screenshots are not accepted.",
        "Using an expired ID or licence. Documents must be current.",
        "Waiting for microdeposits and entering the wrong amounts. Enter them only after they arrive.",
        "Forgetting to update your details when they change. Verification happens again when relevant details change.",
      ],
    },
    {
      heading: "12. UK sellers: how the process differs",
      paragraphs: [
        "On eBay UK, the registration page lists different documents. Individual sellers give a full name, nationality, address and date of birth, and a valid passport or photocard driving licence.",
        "Registered businesses on eBay UK include sole traders, companies, LPs, LLPs, publicly traded companies and charities. They give a legal business name, any trade name, a company or charity registration number, a business address, and identity details for owners, directors, partners and others with control.",
        "eBay UK lists documents by entity type. A sole trader can use an HMRC Self Assessment, an HMRC document from the last tax year, or a tax return from the last two years. A corporation can use a Companies House document or the HMRC documents. A partnership can use a partnership agreement plus each partner's tax return. A charity needs evidence of registration. A letter of authorisation is needed if the primary contact is not a director, partner or trustee.",
        "Upload rules in the UK are formats JPEG, JPG, PDF or PNG, at most 4 MB, in colour and visible edge to edge. Names must match the eBay account. A business eBay account needs a business bank account, and the bank's business name must match the name you register with.",
        "UK bank verification offers three routes: bank login, microdeposits that can take up to five business days to arrive, and a colour bank statement no more than three months old. The statement must show your name and address, at least the last four digits of the account number, and the bank's official letterhead.",
        "For UK VAT, eBay's Seller Centre tax page says sellers in the EU and UK may need to register for VAT based on their establishment, inventory location and sales level. Ask your accountant or HMRC. Do not rely on a guide.",
      ],
    },
    {
      heading: "13. A step-by-step plan for a new seller",
      paragraphs: [
        "If you are starting from zero, follow this order. It keeps you from paying for things you do not need.",
        "Week 1. Decide the account type. Use the table in Section 2. If you are unsure, ask an accountant one question: does my selling count as a business in my country?",
        "Week 1. Gather your documents. Use the lists in Section 6 or Section 12. Scan each one at full size, in colour, with all four corners showing.",
        "Week 2. Open the account or upgrade. Verify it. Link your matching bank account.",
        "Week 2. Check your tax settings. Set your LLC tax status if it applies.",
        "Week 3. List a few items. Use the fee calculator to price them.",
        "Month 2 or 3. Look at your sales and decide whether a Store subscription helps. Use the Store break-even test.",
        "Every quarter. Review your records, your tax setup, and your documents.",
      ],
    },
    {
      heading: "14. Questions to ask eBay or your accountant",
      paragraphs: [
        "Some questions have no single answer on eBay's pages. Ask them before you act.",
      ],
      bullets: [
        "Ask eBay: what happens to my listings, history and feedback when I upgrade?",
        "Ask eBay: is there anything on my account that changes when the type changes, such as payout holds?",
        "Ask your accountant: does my selling count as a business, and what do I register?",
        "Ask your accountant: do I need to register for sales tax or VAT beyond what eBay collects?",
        "Ask your accountant: what records should I keep, and for how long?",
        "Ask your bank: can I open a business account in my business name?",
      ],
    },
    {
      heading: "15. Frequently asked questions",
      paragraphs: [
        "How do I create an eBay business account? On the registration page, select Create a business account and enter your business name, type and address, plus any owners, officers or directors. Then verify your account. eBay emails instructions.",
        "How do I switch from a personal to a business account on eBay? Go to Account settings in My eBay, select Personal information, select Edit next to Account type, confirm, say whether you are a legal entity or sole proprietor, then enter your business information and save.",
        "Can I change a business account back to a personal account? No. eBay says that once you upgrade, it will not be possible to revert to a personal account.",
        "Do I need an EIN for an eBay business account? eBay.com lists an EIN as part of the details a registered business seller gives. It says that if you have not given an SSN, EIN or ITIN, it will ask for one. Your business type decides what you need.",
        "Does a business account cost money? We found no fee for the account type on eBay's pages. A Store subscription costs extra, and selling fees apply to sales as usual.",
        "Do I need a business bank account? eBay says your bank account type should match your eBay account type. A business eBay account needs a business checking account, and the bank's business name must match the name you register with.",
        "What documents does eBay ask for? It depends on your business type and country. In the US it lists documents such as an IRS 147c EIN letter, a tax return page, a business license or a Secretary of State document. In the UK it lists HMRC and Companies House documents. IRS forms you fill in yourself, such as a W-9, are not accepted.",
        "Will I get a 1099-K? eBay says that for 2025 sales it issues a 1099-K to sellers with more than $20,000 in gross sales and more than 200 transactions, with lower thresholds in some states. Check eBay's tax page for the current year.",
      ],
    },
  ],
  tools: [
    { label: "eBay fee calculator", href: "/free-tools/ebay-fee-calculator" },
    { label: "Profit calculator", href: "/free-tools/profit-margin-calculator" },
    { label: "Break-even calculator", href: "/free-tools/ebay-break-even-calculator" },
  ],
  sources: [
    { label: "eBay.com help: Registering as a seller", url: "https://www.ebay.com/help/selling/getting-paid/registering-seller?id=4792", checkedAt: "2026-12-22" },
    { label: "eBay.com help: Setting up your account", url: "https://www.ebay.com/help/account/default/setting-account?id=4191", checkedAt: "2026-12-22" },
    { label: "eBay.com help: Creating and verifying your account", url: "https://www.ebay.com/help/account/account-getting-started/setup-verify?id=4191", checkedAt: "2026-12-22" },
    { label: "eBay export site: How to change your seller account type", url: "https://export.ebay.com/en/first-steps/how-use-ebay-seller-account/how-to-change-your-seller-account-type/", checkedAt: "2026-12-22" },
    { label: "eBay UK help: Registering as a seller", url: "https://www.ebay.co.uk/help/selling/getting-paid/registering-seller?id=4792", checkedAt: "2026-12-22" },
    { label: "eBay Seller Center: Tax information", url: "https://www.ebay.com/sellercenter/resources/tax-information", checkedAt: "2026-12-22" },
    { label: "eBay.com tax policy", url: "https://www.ebay.com/help/policies/selling-policies/tax-policy?id=4348", checkedAt: "2026-12-22" },
    { label: "eBay.com selling fees", url: "https://www.ebay.com/help/selling/fees-credits-invoices/selling-fees?id=4822", checkedAt: "2026-12-22" },
    { label: "eBay Seller Center: Store subscriptions and benefits", url: "https://www.ebay.com/sellercenter/payments-and-fees/subscriptions-and-fees", checkedAt: "2026-12-22" },
  ],
  screenshotRequirements: [],
};
