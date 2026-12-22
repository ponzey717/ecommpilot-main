import type { GrowthGuide } from "@/content/growth-guides";

// Title rules: eBay.com Seller Center, eBay UK Seller Centre and eBay Australia Seller Centre pages, checked 22 December 2026. Example titles are invented for practice; character counts were computed with a script.
export const guide: GrowthGuide = {
  slug: "how-to-write-an-ebay-title",
  title: "eBay Title Builder: How to Write a Title That Sells",
  description: "Build an eBay title buyers can find: use all 80 characters, put keywords first, skip spam, and follow a fill-in formula with before-and-after examples.",
  primaryKeyword: "ebay title builder",
  region: "US, UK and Australia",
  status: "published",
  datePublished: "2027-02-09T06:00:00Z",
  dateModified: "2026-12-22",
  topic: "Listings",
  readingMinutes: 14,
  lead: "Your eBay title is the first thing a buyer reads and the main thing eBay search reads. A good title is short on fluff and full of the words a buyer would type. This guide gives you a simple title builder you can fill in by hand: the rules from eBay, a formula, a worksheet, and before-and-after examples with exact character counts.",
  introSummary: "To build an eBay title, use all 80 characters and start with the words buyers search for. Add brand, product type, model, size, colour and one or two key features. Remove filler, repeated words and special characters. Count the characters, then check that the title matches your item specifics and photos.",
  processFlowTitle: "How to build a title in six steps",
  processFlow: ["List the item facts", "Collect buyer words", "Order the words", "Cut filler", "Count to 80", "Match specifics and photos"],
  sections: [
    {
      heading: "1. What an eBay title builder is, and what it is not",
      paragraphs: [
        "A title builder helps you put a title together. Some are web forms. Some are templates. Some suggest keywords. All of them do the same basic job: they help you choose the right words, put them in a good order, and stay inside the character limit.",
        "You do not need special software to do that. The method below works with a pen, a spreadsheet or our free title character counter. The counter tells you how many characters you have used and how many are left. It does not check that the words are accurate or that they will rank. That part is your job, and this guide shows how.",
        "Be careful with any tool that promises a title that will rank. No tool can promise that. eBay decides how listings are ordered, and it does not publish the full recipe. What you can control is clarity. A clear, accurate title with the words buyers use gives you the best chance of being found by the right person.",
        "We will also keep one rule in front of us all the way through. Every word in the title must be true for the exact item the buyer will receive. A title that gets a click and then disappoints costs you returns, bad feedback and lost trust.",
      ],
    },
    {
      heading: "2. What eBay itself says about titles",
      paragraphs: [
        "We read eBay's own seller pages for the rules. Here is what they say.",
        "The eBay.com Seller Center page on creating listings allows 80 characters in a title. It says to use as many as you can and to include the brand, model or type, colour, style and model number. It says to avoid special characters and irrelevant words.",
        "The eBay UK Seller Centre says to use all 80 characters and focus on relevant keywords. Its examples for phones and laptops show a title that carries storage, colour, network status and grade.",
        "The eBay Australia Seller Centre gives the most detail. It says longer titles of 65 to 80 characters are more likely to sell. It tells sellers to double-check spelling, especially brand names, and to lead with the keywords buyers search for. It asks for accurate, descriptive language. It says to avoid unnecessary words and repeated keywords, and warns that keyword spamming can get a listing demoted.",
        "It also gives a structure you can follow: Condition, Brand, Product Name, Model No., Variants such as size and colour, then Additional Keywords. And it lists the details to include where relevant: brand, product type, model, size, colour, material, style, key features, model number, and other details such as handmade or limited edition.",
        "That is a short list, and it is enough to build a good title. Notice what it does not say. It does not give a magic keyword. It does not say to copy a competitor. It asks for accurate words in a sensible order.",
      ],
      bullets: [
        "Use up to 80 characters.",
        "Lead with the words buyers search for.",
        "Include brand, product type, model, size, colour, material, style and key features where they apply.",
        "Spell brand names correctly.",
        "Avoid special characters, filler words and repeated keywords.",
        "Never stuff keywords. It can get a listing demoted.",
      ],
    },
    {
      heading: "3. Step one: write down the facts of your item", figure: { src: "/images/guides/ebay-start-your-listing.png", alt: "eBay Start your listing page with a search box and three steps: share item details, find a match, edit and list", caption: "The Start your listing page on eBay Australia. Type what you are selling, pick a matching item, then edit and list. Our own screenshot, December 2026. Your screen may look different by country and account." },
      paragraphs: [
        "Start with the item, not the title. Open a blank page and list every fact you can prove about the exact product you will send.",
        "Write the product type in plain words. Write the brand if it has one. If it is unbranded, write that down and do not invent a brand. Write the model or part number only if it appears on the product, the box or the maker's page. Write the size, the colour, the material, the pack count and the main features.",
        "If you dropship, take these facts from the selected supplier option, not from a listing page that shows many options at once. A parent page may show several colours or sizes. Your buyer will get one. The title must describe that one.",
        "Mark any fact you are not sure about. Leave it out of the title until you have checked it. A missing word is a small loss. A wrong word is a return.",
        "Our worksheet in section 8 gives you a table to fill in for this step.",
      ],
    },
    {
      heading: "4. Step two: collect the words buyers use",
      paragraphs: [
        "Buyers do not always use the maker's words. One buyer types chopping board. Another types cutting board. One types sneakers. Another types trainers. You want the common words, in the market where you sell.",
        "Here are three honest ways to find them. First, look at how similar items are named in search results on your own eBay site. Second, open the listings of items that sold, and read their titles and item specifics. Third, use Product Research in Seller Hub. eBay says it lets you compare top-performing listings' photos, prices and item specifics, so you can see how sellers describe items like yours.",
        "Write the words you find next to your fact list. Mark the ones that appear again and again. These are your priority words.",
        "Use the words that are true for your item. If sold listings use a word that does not describe your product, do not use it. Copying a competitor's exact title is not a plan. It may also copy their mistakes.",
        "Keep the market in mind. Spelling and terms differ between the US, the UK and Australia. A word that is common in one country can be rare in another. Collect words from the eBay site where you will list.",
      ],
    },
    {
      heading: "5. Step three: put the words in the right order",
      paragraphs: [
        "Order matters. People read from left to right, so the first words are the ones a buyer meets first. Screens differ in how much of a long title they show, so put the key words early.",
        "A simple order works for most products. Start with the product type and the most important descriptive words. Then add brand and model if they matter to buyers. Then size and quantity. Then colour. Then one or two key features. Then extra words if space remains.",
        "eBay Australia's suggested structure is a good guide: Condition, Brand, Product Name, Model No., Variants such as size and colour, then Additional Keywords. Use it as a starting point. For unbranded items, you can drop the brand. For used items, make the condition clear in the item specifics and the title. For new items, the word New is not always needed, so only keep it if it helps you.",
        "Do not write a sentence. A title is a string of keywords. You do not need words such as the, a, with or for unless they help meaning. Every character is worth something, so spend it on a word that helps a buyer decide.",
      ],
      table: {
        caption: "A word order that suits most products",
        headers: ["Position", "What goes here", "Example"],
        rows: [
          ["1", "Product type and main descriptor", "Bamboo Cutting Board"],
          ["2", "Brand and model, if real", "(none: unbranded item)"],
          ["3", "Size, quantity or set", "Set 3 Pack"],
          ["4", "Use or buyer word", "Kitchen Chopping Boards"],
          ["5", "Key feature", "Juice Groove"],
          ["6", "Colour or finish", "Natural"],
        ],
      },
    },
    {
      heading: "6. Step four: cut the filler and count the characters",
      paragraphs: [
        "Count the characters in your draft. Spaces count. Punctuation counts. The limit is 80.",
        "If you are over, cut in this order. Remove words that repeat what another word already says. Remove filler such as best, great, hot or amazing. Buyers do not search for those words. Remove special characters. eBay's own page says to avoid them. Then shorten long words only if the short word is just as clear.",
        "If you are well under, ask what true fact is missing. It might be the size, the pack count, a material or a compatible device. Add it. Do not add random words to fill the space. eBay's Australian page says unnecessary and repeated words can hurt.",
        "Use our free title character counter to check the count as you type. It shows how many characters are left under the standard 80-character limit. Check the limit in your own listing form too, as eBay sets it there.",
      ],
    },
    {
      heading: "7. Before and after: worked title examples",
      paragraphs: [
        "These titles are made up for practice. They are not real listings. We counted every character with a script.",
        "Example one is a bamboo cutting board set. The weak title is 20 characters: Bamboo Cutting Board. It is clear, but it leaves 60 characters unused. A buyer cannot tell if it is one board or three, what size, or what it does.",
        "The better title is 76 characters: Bamboo Cutting Board Set 3 Pack Kitchen Chopping Boards Juice Groove Natural. It says the material, the product, the set size, the use, a feature and the colour. It uses the buyer's other word, chopping, once. It has no filler.",
        "Example two is a rubber dog ball. A spammy title reads: HOT!!! NEW 2027 Dog Toy Chew Ball Pet Toys Dogs Puppy Squeaky Best Gift Free Shipping Cheap. It is 91 characters, so it is over the limit. It uses special characters, repeats dog, toy and pet, and includes words such as hot, best and cheap that add nothing. Free Shipping belongs in the shipping options, not the title.",
        "A good version reads: Rubber Dog Chew Ball Squeaky Toy Medium Large Breeds Teething Blue 3 Inch. It is 73 characters. It names the material, the product, the sound, who it suits, the use, the colour and the size. It is easy to read and has no repeated keywords.",
        "A version with the word New and the connecting words for and Large is 81 characters: New Rubber Dog Chew Ball Squeaky Toy for Medium Large Breeds Teething Blue 3 Inch. That is one over the limit. Cutting the word for brings it to 77. This is why you count.",
      ],
      table: {
        caption: "Example titles with exact character counts",
        headers: ["Title", "Characters", "Verdict"],
        rows: [
          ["Bamboo Cutting Board", "20", "Too short, leaves 60 characters unused"],
          ["Bamboo Cutting Board Set 3 Pack Kitchen Chopping Boards Juice Groove Natural", "76", "Good: clear and complete"],
          ["HOT!!! NEW 2027 Dog Toy Chew Ball Pet Toys Dogs Puppy Squeaky Best Gift Free Shipping Cheap", "91", "Over the limit, spammy, repeats words"],
          ["New Rubber Dog Chew Ball Squeaky Toy for Medium Large Breeds Teething Blue 3 Inch", "81", "One character over the limit"],
          ["Rubber Dog Chew Ball Squeaky Toy Medium Large Breeds Teething Blue 3 Inch", "73", "Good: fits and reads clearly"],
        ],
      },
    },
    {
      heading: "8. A title worksheet you can copy",
      paragraphs: [
        "Fill in one row per fact. Then write the title from the last column. Use a new sheet for every product.",
      ],
      table: {
        caption: "Title worksheet (fill in one row per fact)",
        headers: ["Fact", "Your answer", "Source you checked", "In the title?"],
        rows: [
          ["Product type", "", "Supplier option or the item itself", "Yes"],
          ["Brand", "Unbranded or the real brand", "Product label or box", "Only if real"],
          ["Model or part number", "", "Product label or maker page", "Only if real"],
          ["Size or dimensions", "", "Selected option", "Yes"],
          ["Colour or finish", "", "Selected option", "Yes"],
          ["Material", "", "Specification", "If confirmed"],
          ["Pack or set size", "", "Selected option", "Yes"],
          ["Main feature", "", "Specification", "One or two"],
          ["Compatibility", "", "Verified model list", "Only if verified"],
          ["Buyer words", "", "Sold listings, Product Research", "Top two or three"],
        ],
      },
    },
    {
      heading: "9. Words to be careful with",
      paragraphs: [
        "Some words get sellers into trouble. Others waste space. Here is how to deal with each.",
      ],
      subsections: [
        {
          heading: "Brand names",
          paragraphs: [
            "Use a brand name only when the item is that brand. Do not put a famous brand in the title of an unbranded product, even to say it is similar to or like that brand. It can mislead buyers and break eBay's rules. If you are not sure whether you may use a brand name, read eBay's current listing policies first.",
            "Spell brand names correctly. The eBay Australia page says to double-check spelling, especially brand names. A buyer who types the correct spelling will not find a misspelled title.",
          ],
        },
        {
          heading: "Compatibility claims",
          paragraphs: [
            "Do not write that an item fits a device unless you have checked it. For parts and accessories, use the exact model that the maker or supplier confirms. A wrong fit is a return.",
          ],
        },
        {
          heading: "Hype words and shipping words",
          paragraphs: [
            "Words such as hot, best, amazing, cheap or free shipping do not describe the item. Free shipping belongs in your shipping options. Price belongs in the price field. Keep the title for the product.",
          ],
        },
        {
          heading: "Years and dates",
          paragraphs: [
            "A year in a title can make a listing look out of date next year. Only use a year if it is part of the product, such as a model year.",
          ],
        },
        {
          heading: "Repeated words and special characters",
          paragraphs: [
            "Say each thing once. Dog Toy Dogs Toys Pet Toys wastes characters and may be seen as keyword stuffing. eBay's own pages say to avoid special characters and repeated keywords.",
          ],
        },
      ],
    },
    {
      heading: "10. Make the title match your item specifics and photos",
      paragraphs: [
        "A title does not work alone. The eBay Australia page says item specifics help buyers filter search results. They can include brand, size, colour, material, style, model and compatibility. Complete as many as you can.",
        "The eBay UK page adds that you should enter product identifiers such as EANs, GTINs, ISBNs or MPNs so the listing appears in more searches and details fill in automatically. It also warns against picking a similar but incorrect catalogue version.",
        "Use the title for the words you want a buyer to see at once. Use item specifics for the facts that filters need. The same fact can appear in both places, but they must agree. If the title says blue and the item specifics say black, you will confuse buyers and eBay.",
        "Check the photos too. The first photo should show the item as described. If the title says set of 3, the photo should show three. The eBay Australia page asks for clear, well-lit images from several angles, and says you can add up to 24 photos.",
        "For variation listings, keep the title about what all options share. Put the colour and size choices in the variation fields. If a title says Blue but half the options are red, the title is wrong for half the buyers.",
      ],
    },
    {
      heading: "11. Dropshipping titles: do not copy the supplier",
      paragraphs: [
        "Supplier titles are often written for a different site and a different buyer. They can be long, stuffed with words and full of claims you have not checked. Treat them as a source of facts, not as a finished title.",
        "Read the supplier title and the product page. Pull out the true facts. Check each one. Then rebuild the title for eBay buyers using the steps in this guide.",
        "Make sure the title matches what the supplier will actually send. If the supplier sends a single piece in a box and the page shows a set, your title must say single. A mismatch is a return, a refund and a risk to your seller level.",
        "Keep a record of the source for each fact. If a buyer asks, or if you need to fix a listing, you can see where each word came from.",
      ],
    },
    {
      heading: "12. Test, change and learn",
      paragraphs: [
        "A good title is not always right the first time. Treat it as a draft you can improve.",
        "Check how your listing performs after it has had a fair chance to show. Look at impressions, clicks and sales in your Seller Hub reports. Do not judge a title after a day.",
        "Change one thing at a time. If you change the title, the photo and the price together, you will not know what helped. Keep a note of the old title and the date.",
        "If a listing gets views but no sales, the title may be fine and the price or photos may be the problem. If it gets few views, look at the keywords and the category first.",
        "Come back to old listings. Sellers often write the title once and never look again. A short review every few months can find a missing word or a better buyer term.",
      ],
    },
    {
      heading: "13. Common title mistakes",
      paragraphs: [
        "These are the mistakes we would check first on any title.",
      ],
      bullets: [
        "Leaving most of the 80 characters unused.",
        "Going over the limit and losing the end of the title.",
        "Starting with filler instead of the product.",
        "Repeating the same keyword.",
        "Using special characters, capital letters for emphasis or hype words.",
        "Putting shipping or price words in the title.",
        "Naming a brand the item does not have.",
        "Claiming compatibility that was not checked.",
        "Copying a supplier or competitor title word for word.",
        "A title that does not match the item specifics or photos.",
      ],
    },
    {
      heading: "14. Frequently asked questions",
      paragraphs: [
        "How long can an eBay title be? Up to 80 characters. eBay.com's Seller Center and the UK Seller Centre both tell sellers to use as many of the 80 characters as they sensibly can. Check the limit shown in your own listing form.",
        "How do I write a good eBay title? List the true facts about the item, collect the words buyers use, put the product type and main keywords first, cut filler and repeated words, count to 80 or less, and check that the title matches your item specifics and photos.",
        "Should I use all 80 characters? Use as many as you can fill with true, useful words. The eBay Australia page says longer titles of 65 to 80 characters are more likely to sell. Do not add filler just to reach 80.",
        "Does the order of words in an eBay title matter? Yes. eBay Australia says to lead with the keywords buyers search for. Buyers also read left to right, so the first words matter most to them.",
        "Can I put the brand in the title if the item is unbranded? No. Use a brand only when it is the item's real brand. Naming another brand can mislead buyers and may break eBay's rules. Read eBay's listing policies for the details.",
        "Should I put free shipping or the price in the title? No. Use the shipping options and price fields for that. Title space is limited, and those words do not help a buyer find the product.",
        "What is keyword stuffing? It means repeating keywords or adding unrelated ones to catch more searches. eBay Australia warns that keyword spamming can get a listing demoted, so keep each word useful and each fact true.",
        "Is there a free eBay title builder? You can build titles by hand with the worksheet in this guide, and check length with our free title character counter. Our counter checks length only. It does not judge ranking, accuracy or policy.",
      ],
    },
  ],
  tools: [
    { label: "eBay title character counter", href: "/free-tools/title-length-checker" },
    { label: "eBay HTML description cleaner", href: "/free-tools/ebay-html-description-cleaner" },
    { label: "eBay image resizer", href: "/free-tools/ebay-image-resizer" },
  ],
  sources: [
    { label: "eBay Seller Center: create great listings", url: "https://www.ebay.com/sellercenter/listings/create-listings", checkedAt: "2026-12-22" },
    { label: "eBay UK Seller Centre: listing best practices", url: "https://www.ebay.co.uk/sellercentre/listings/create-listings/best-practices", checkedAt: "2026-12-22" },
    { label: "eBay Australia Seller Centre: create a great listing", url: "https://www.ebay.com.au/sellercentre/create-a-great-listing", checkedAt: "2026-12-22" },
    { label: "eBay research tools", url: "https://www.ebay.com/sellercenter/growth/ebay-research-tools", checkedAt: "2026-12-22" },
  ],
  screenshotRequirements: [],
};
