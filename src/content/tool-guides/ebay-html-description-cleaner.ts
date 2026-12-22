import type { ToolGuide } from "./types";

export const htmlCleanerGuide: ToolGuide = {
  checked: "22 December 2026",
  shortAnswer: "Paste your listing description and the cleaner removes scripts, embeds, forms, event handlers and styling, and keeps simple text, link, list and table markup. You get cleaned HTML and a safe preview. Everything runs in your browser, so nothing is uploaded.",
  shotCaption: "The cleaner with an example that contains a script, a style and an event handler.",
  sections: [
    {
      id: "why",
      title: "Why listing descriptions get messy",
      paragraphs: [
        "Most listing descriptions start clean and end up full of junk. Sellers on the eBay Community describe descriptions that, after several edits, fill with hundreds of redundant coding blocks such as empty font tags. Text copied from a word processor brings in even more. Old listing templates add scripts and styles that eBay no longer allows.",
        "Messy HTML is not just ugly. Bloated code is slow, it can break on mobile, and extreme nesting can make a description disappear in some browsers. A volunteer in the eBay Community notes that excessive tag nesting can cause descriptions to disappear in browsers that do not support nesting more than about 160 to 180 elements deep.",
        "A clean description loads fast, looks the same everywhere and is easier to edit later.",
      ],
    },
    {
      id: "what-it-removes",
      title: "What the cleaner removes",
      paragraphs: [
        "The tool uses a conservative allowlist. That means it keeps a short list of safe tags and removes everything else.",
      ],
      list: [
        "Scripts and anything that runs code. eBay does not allow active content in listings, and scripts are also a security risk.",
        "Embeds and frames, such as iframes, objects and similar tags.",
        "Forms and inputs. These are not allowed in descriptions.",
        "Event handlers, such as onclick, which run code when a buyer clicks or hovers.",
        "Inline styles and style blocks. They add weight and can clash with eBay's own layout.",
        "Anything that is not on the allowlist, including unknown or malformed tags.",
      ],
      after: [
        "It keeps common text, link, list and table markup: paragraphs, headings, bold and italic, lists, simple tables and links. That is enough for a clear product description.",
      ],
    },
    {
      id: "how-to-use",
      title: "How to use it",
      paragraphs: [
        "Copy the HTML of your description. In eBay's listing tool, switch the description editor to its HTML view to copy the code. Paste it into the left box. You can paste up to 100,000 characters.",
        "Press Clean and sanitize. The right side shows the cleaned HTML and a preview in a sandboxed frame, so nothing in it can run. Read the preview and compare it with your original. If it looks right, copy the cleaned HTML.",
        "Then paste it back into eBay, in the HTML view, and save. If your description looks plainer than before, that is expected: the cleaner removes styling. Add formatting back using eBay's own editor.",
      ],
    },
    {
      id: "example",
      title: "Before and after",
      paragraphs: [
        "Here is a small illustration. The input has a coloured wrapper, a script and a click handler on a paragraph.",
        "Before: a div with an inline red colour, a script tag containing an alert, and a paragraph with an onclick attribute holding the text \"Brand new in box. Ships in 1 business day.\"",
        "After: just a paragraph with the text \"Brand new in box. Ships in 1 business day.\" The wrapper style, the script and the handler are gone. The useful text remains.",
        "The tool also shows how many characters were removed. Large reductions are common in descriptions copied from word processors or old templates.",
      ],
    },
    {
      id: "word",
      title: "Do not paste from Word",
      paragraphs: [
        "Word processors add a large amount of hidden formatting. Sellers who have fought with eBay descriptions advise writing in a plain text editor such as Notepad on Windows or TextEdit in plain text mode on Mac, then adding formatting with eBay's editor.",
        "A simple routine from the community: copy the text from your description, paste it into a plain text editor, clear the description in HTML view, return to the standard view and paste the plain text back. Then add line breaks and formatting where you need them.",
        "If you do need to edit the code, use this cleaner first, so you start from a tidy base.",
      ],
    },
    {
      id: "mobile",
      title: "Mobile buyers and description length",
      paragraphs: [
        "Most eBay buyers use phones. eBay's developer guide describes a mobile-friendly summary in the description with an 800-character limit between its tags, and says that text after that limit is ignored. If you build mobile summaries by hand, keep the key points within that limit.",
        "In general, shorter and simpler is better for phones. Lead with what the buyer needs: what the item is, its condition, what is included, and delivery. Put long policy text lower down.",
        "Avoid fixed widths and tiny fonts, which are hard to read on small screens. This is another reason to drop inline styles.",
      ],
    },
    {
      id: "links",
      title: "Links, images and policy",
      paragraphs: [
        "Links in descriptions must follow eBay's links policy. Do not link to other sales channels or to pages that ask buyers to pay or contact you off eBay. The cleaner keeps normal links, but it does not check where they point, so review them yourself.",
        "Images in descriptions should load over HTTPS. If you use external image links, make sure they are your own images on a reliable host. The image resizer on this site helps you prepare photos at a sensible size.",
        "Never include contact details that invite buyers to leave eBay. Descriptions with such details can be removed by eBay.",
      ],
    },
    {
      id: "good-description",
      title: "What a good description contains",
      paragraphs: [
        "A clean description is only useful if it says the right things.",
      ],
      list: [
        "What the item is, in plain words, with brand, model and key features.",
        "Condition, with honest notes on any flaw.",
        "What is included in the box.",
        "Size, weight or measurements.",
        "Delivery time and any restrictions.",
        "A short note on returns, matching your return policy.",
      ],
      after: [
        "Use short paragraphs and bullet lists. Buyers scan; they do not read walls of text.",
      ],
    },
    {
      id: "limits",
      title: "What the cleaner cannot do",
      paragraphs: [
        "It does not check your text for policy problems, spelling, or accuracy. It does not fix a bad layout, and it does not convert a template into a new design. It also does not connect to your eBay account or change your listings. You copy the result and paste it yourself.",
        "Always read the preview before you publish, and keep your original in a safe place in case you need it.",
      ],
    },
  ],
  faq: [
    { question: "What does the eBay HTML cleaner remove?", answer: "Scripts, embeds, forms, event handlers, styles and any tag that is not on its allowlist. It keeps simple text, link, list and table markup." },
    { question: "Is it safe to paste my description here?", answer: "Yes. The cleaning runs in your browser, and the preview is shown in a sandboxed frame. Nothing is uploaded or stored." },
    { question: "Why does my description look plainer after cleaning?", answer: "Inline styling is removed. Add formatting back with eBay's own editor." },
    { question: "Does eBay allow scripts in listings?", answer: "No. eBay does not allow active content in listing descriptions. The cleaner removes it." },
    { question: "How do I clean junk HTML that eBay adds?", answer: "Copy your text into a plain text editor, clear the description in HTML view, and paste the plain text back. Or clean the HTML with this tool." },
    { question: "Is there a size limit?", answer: "You can paste up to 100,000 characters." },
    { question: "Does it fix mobile display?", answer: "It helps by removing fixed styling, but you should also keep descriptions short and simple for phones." },
    { question: "Will it change my live listing?", answer: "No. You copy the cleaned HTML and paste it into eBay yourself." },
  ],
  related: ["title-length-checker", "ebay-image-resizer", "ebay-sell-through-rate-calculator"],
  sources: [
    { label: "eBay Community: cleaning up eBay-generated HTML (nesting depth)", url: "https://community.ebay.com/t5/Ask-a-Mentor/Cleaning-up-eBay-Generated-HTML-Garbage-in-Listings/m-p/32573688/highlight/true" },
    { label: "eBay Community: how to remove active content with the new listing tool", url: "https://community.ebay.com/t5/Selling/How-to-REMOVE-ACTIVE-CONTENT-with-New-Listing-Tool/m-p/33307046" },
    { label: "eBay developer guide: mobile description limit", url: "https://developer.ebay.com/api-docs/user-guides/static/trading-user-guide/mobile.html" },
    { label: "eBay links policy", url: "https://www.ebay.com/help/policies/listing-policies/links-policy?id=4248" },
  ],
};
