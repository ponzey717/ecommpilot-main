import type { ToolGuide } from "./types";

export const titleLengthGuide: ToolGuide = {
  checked: "22 December 2026",
  shortAnswer: "An eBay listing title can be up to 80 characters. Spaces count. Use as many as you can with words a buyer would type, put the brand and product type first, and leave out filler. Paste your title in the counter above and it shows how many characters you have left as you type.",
  shotCaption: "The counter with an example title: 78 of 80 characters used, 2 remaining.",
  sections: [
    {
      id: "limit",
      title: "The eBay title character limit",
      paragraphs: [
        "eBay allows 80 characters in a standard listing title. The limit has been 80 since eBay raised it from 55 in 2011. Every letter, number, space and symbol counts as one character.",
        "The title is the main thing eBay's search reads, so it is the most valuable text in your listing. A title that wastes characters leaves out words buyers type. A title over the limit will not save. This tool counts for you, so you can edit before you paste into eBay.",
        "Some categories may apply a lower limit. If eBay's listing form shows a shorter limit for your category, follow the form. Always confirm in the eBay listing tool, because it has the final say.",
      ],
    },
    {
      id: "how-to-use",
      title: "How to use the character counter",
      paragraphs: [
        "Paste or type your title in the box. The counter shows characters used, characters left and a bar that fills as you type. When you are happy, press Copy title and paste it into eBay.",
        "The counter reports Unicode characters. It tells you about length only. It does not predict ranking or check eBay policy, so you still need to read your title once as a buyer would.",
      ],
    },
    {
      id: "structure",
      title: "A simple structure for eBay titles",
      paragraphs: [
        "A good title answers the question a buyer types into the search box. Most buyers search with a brand, a product type and one or two details. A reliable order is below.",
      ],
      list: [
        "Brand, if the item has one. Buyers often search by brand.",
        "Product type, in the words buyers use. Say \"Bluetooth Earbuds\" rather than \"audio device\".",
        "Model or part number, when it exists. These are very specific searches.",
        "Key details: size, colour, capacity, material, compatibility or quantity.",
        "Condition word, such as New, if it helps. Do not repeat what an item specific already shows.",
      ],
      after: [
        "Example: \"Wireless Bluetooth Earbuds Noise Cancelling Waterproof Charging Case Black New\" is 78 characters and contains product type, three features, an accessory, a colour and a condition. Every word is something a buyer could type.",
      ],
    },
    {
      id: "avoid",
      title: "What to leave out of your title",
      paragraphs: [
        "Every character you waste is a character that could hold a search word. These are the usual wasters.",
      ],
      list: [
        "Symbols and decoration such as stars, arrows and long dashes. They add nothing to search. eBay's own advice is to avoid special characters.",
        "Words like WOW, L@@K or AMAZING. Buyers do not search for them.",
        "ALL CAPS. Capital letters do not help search, and a title in normal case is easier to read.",
        "Repeated words. Saying \"Black\" twice does not help.",
        "Words that are not true. Misleading titles break eBay's rules and lead to returns.",
        "Brand names the item is not. Using another brand's name to attract search traffic is not allowed.",
      ],
    },
    {
      id: "item-specifics",
      title: "Use item specifics so the title does not have to carry everything",
      paragraphs: [
        "eBay searches the title and also the item specifics, which are the structured fields such as brand, colour and size. Sellers in the eBay community often point out that you do not need to cram every detail into the title. Put the details that matter most in the title, and fill every relevant item specific as well.",
        "Item specifics also power the filters on the left of a search page. A listing with blank item specifics can be hidden when a buyer filters by colour or size, even if the title says it. Filling them in is free and takes a minute.",
      ],
    },
    {
      id: "hidden",
      title: "Why a title can be \"too long\" when it is not",
      paragraphs: [
        "Sometimes eBay says a title is over the limit even though it looks shorter. Text copied from a spreadsheet, a word processor or another listing can carry hidden characters, such as invisible spaces or zero-width characters. eBay counts them.",
        "The fix is to paste the title into a plain text editor first, or retype it, and check it with the counter again. If this counter shows fewer characters than eBay does, hidden characters are the likely cause.",
      ],
    },
    {
      id: "examples",
      title: "Before and after examples",
      paragraphs: [
        "The examples below are illustrations, not real listings. They show how trimming filler makes room for search words.",
      ],
      table: {
        caption: "Weak titles and stronger rewrites",
        headers: ["Weak title", "Why it is weak", "Stronger title"],
        rows: [
          ["*** WOW Great Earbuds Best Price ***", "Symbols and hype, no product detail", "Wireless Bluetooth Earbuds with Charging Case Waterproof Black"],
          ["Leather Wallet", "Too short, no brand, size or type", "Men's Slim Leather Bifold Wallet RFID Blocking Brown Card Holder"],
          ["PHONE CASE NEW NEW NEW", "Caps, repeated word, no model", "Shockproof Phone Case Clear Cover for iPhone 15 Pro Max New"],
        ],
      },
      after: [
        "Notice that the stronger titles carry the words a buyer types: product type, model, material and colour. They are also readable. A buyer scanning a results page decides in a second.",
      ],
    },
    {
      id: "research",
      title: "How to choose the words",
      paragraphs: [
        "Start with the way buyers describe the item. Type the first words of your title into eBay's search box and look at the suggestions that appear. Those are searches real buyers make. Look at the titles of similar listings that sell, and note the words that repeat.",
        "Then check how your listing compares. If competing titles all include a detail you left out, such as a size or a compatible model, add it. If you cannot fit every detail, keep the ones buyers filter by most.",
        "Do not copy a competitor's title word for word. It will not help you stand out, and if their title has a mistake you copy it too.",
      ],
    },
    {
      id: "descriptions",
      title: "Titles versus descriptions",
      paragraphs: [
        "The title gets the click and the description closes the sale. Do not try to do the work of the description inside the title. Shipping promises, return policies and long feature lists belong in the description and item specifics.",
        "For the description itself, eBay's developer guide notes an 800-character limit in the mobile-friendly summary section of a listing description, and text after that limit is ignored. If you use HTML in descriptions, the HTML cleaner on this site removes unsafe or unnecessary markup.",
      ],
    },
  ],
  faq: [
    { question: "How many characters can an eBay title have?", answer: "80 characters for a standard listing title. Spaces count as characters." },
    { question: "Do spaces count in the eBay title limit?", answer: "Yes. Every space, letter, number and symbol counts as one character." },
    { question: "Should I use all 80 characters?", answer: "Using most of them gives you room for more search words, as long as every word is true and useful. Do not add filler just to reach 80." },
    { question: "Does capitalisation matter on eBay titles?", answer: "Capital letters do not help search, and a title in normal case is easier to read. Avoid ALL CAPS." },
    { question: "Can I use symbols in my title?", answer: "eBay advises avoiding special characters because they use up space and add nothing to search." },
    { question: "Why does eBay say my title is too long when the count is under 80?", answer: "Pasted text can include hidden or zero-width characters that eBay counts. Retype the title or paste it through a plain text editor." },
    { question: "Are titles or item specifics more important?", answer: "Both matter. eBay searches the title and the item specifics, so use the title for the most important words and fill the item specifics completely." },
    { question: "Does the counter change my listing?", answer: "No. It counts characters in your browser. You copy the result and paste it into eBay yourself." },
  ],
  related: ["ebay-html-description-cleaner", "ebay-image-resizer", "ebay-sell-through-rate-calculator"],
  sources: [
    { label: "eBay Community: title exceeding the maximum", url: "https://community.ebay.com/forum/ask-a-mentor-57913/topic/title-exceeding-max-but-it-doesnt-486919/?focus_post=1887208" },
    { label: "eBay Community: character allotment for titles and item specifics", url: "https://community.ebay.com/forum/selling-57920/topic/is-there-some-covert-reason-we-still-have-such-a-lousy-character-allotment-for-listing-titles-143948/" },
    { label: "eBay developer guide: mobile description limit", url: "https://developer.ebay.com/api-docs/user-guides/static/trading-user-guide/mobile.html" },
    { label: "ChannelX: 80 character titles now live (2011)", url: "https://channelx.world/2011/09/80-character-titles-now-live-on-ebay/" },
  ],
};
