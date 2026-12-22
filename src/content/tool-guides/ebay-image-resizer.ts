import type { ToolGuide } from "./types";

export const imageResizerGuide: ToolGuide = {
  checked: "22 December 2026",
  shortAnswer: "Resize your photo to at least 1600 pixels on the longest side, save it as JPEG at 80% to 90% quality, and keep the file small enough to upload fast. This tool does it in your browser. Your photo is not uploaded to any server. Choose an image, set the size and quality, and download the result.",
  shotCaption: "The resizer in its starting state. Choose a JPEG, PNG or WebP file and the size and quality controls appear.",
  sections: [
    {
      id: "why",
      title: "Why photo size matters on eBay",
      paragraphs: [
        "Photos sell items. A buyer cannot touch your product, so the pictures are the product. Sharp, bright, correctly sized photos build trust and let buyers zoom to check details. Blurry or tiny photos make buyers leave.",
        "Size also affects speed. A huge file takes longer to upload, slows your workflow and can cause upload errors. A tiny file looks soft on a big screen. The goal is the sweet spot: large enough to look sharp and zoom, small enough to handle easily.",
      ],
    },
    {
      id: "sizes",
      title: "What size should eBay photos be?",
      paragraphs: [
        "Tool providers that follow eBay's seller guidance commonly quote 1600 pixels on the longest side as the recommended size for listing photos, because that size lets buyers zoom in on the item. Treat it as a target and confirm it against eBay's current photo requirements in your listing tool, as the guidance can change.",
        "The same tool providers list other eBay image formats you may need, such as a square store logo around 300 by 300 pixels and a wide store banner around 1600 by 270 pixels. Check the exact size that eBay asks for in your store settings before you export.",
        "Square or near-square photos work well in search grids. If your product is long or tall, leave a little border so nothing is cut off in thumbnails.",
      ],
    },
    {
      id: "how-to-use",
      title: "How to use the resizer",
      paragraphs: [
        "Choose a JPEG, PNG or WebP image from your device. The tool accepts files up to 20 MB. It then shows the original size and fills in a target width and height.",
        "Set the width to 1600 for a standard eBay listing photo. Leave Protect original aspect ratio ticked, so the height changes with the width and the photo is not stretched. Choose JPEG for photographs. Move the quality slider to between 80% and 90%.",
        "Press the resize button, compare the before and after, and download the result. If it looks soft, raise the quality. If it is still too big in file size, lower the quality a little, or reduce the dimensions.",
        "All of this happens in your browser. Your photo stays on your device, and nothing is uploaded or stored by us.",
      ],
    },
    {
      id: "format",
      title: "JPEG, PNG or WebP?",
      paragraphs: [
        "Pick the format by the type of image.",
      ],
      list: [
        "JPEG is the best choice for product photographs. It makes small files and looks fine at high quality. Use it by default.",
        "PNG keeps every pixel and supports transparency. Files are much larger. Use it for logos, graphics and screenshots with sharp edges, not for photos.",
        "WebP is a modern format that makes smaller files at the same quality. It works in the tool, but check that your listing tool or platform accepts it before you rely on it.",
      ],
    },
    {
      id: "quality",
      title: "Choosing the quality setting",
      paragraphs: [
        "Quality is a trade between file size and sharpness. At 100% files are largest and gain little. Below about 70% you start to see blocky artefacts around edges and in gradients.",
        "A good starting point is 82% to 90%. Test with a typical photo: zoom in to the tag, the stitching or the label, which are the details buyers look at. If those stay clear, your setting is fine.",
        "PNG ignores the quality slider because it does not discard detail. If you need smaller PNG files, resize the dimensions instead.",
      ],
    },
    {
      id: "photo-tips",
      title: "Photo tips that matter more than pixels",
      paragraphs: [
        "Resizing cannot fix a poor photo. These habits make a bigger difference.",
      ],
      list: [
        "Use daylight or a soft light. Avoid harsh shadows and flash glare.",
        "Use a plain, clean background. White or light grey makes products stand out.",
        "Show every angle and every flaw. Honest photos reduce returns.",
        "Fill the frame. The item should take up most of the picture.",
        "Keep a consistent style across your listings so your store looks professional.",
        "Do not use photos that belong to someone else, such as supplier pictures you do not have permission to use.",
      ],
    },
    {
      id: "workflow",
      title: "A simple workflow for a batch of listings",
      paragraphs: [
        "Take all the photos for one product in one go. Pick the best five to eight. Resize each to your standard width and export at the same quality. Name the files in a clear order, for example product-1.jpg, product-2.jpg, so the first picture is the main one.",
        "Upload them in that order. The first photo is the one buyers see in search, so choose a clean shot of the whole product. Keep the originals in a separate folder in case you need a larger version later.",
        "If you do this for many products, resizing before upload is faster than waiting for large files to transfer.",
      ],
    },
    {
      id: "mistakes",
      title: "Mistakes to avoid",
      paragraphs: [
        "Do not enlarge small photos. Stretching a 600-pixel picture to 1600 pixels adds no detail, so it looks soft. Start with the largest original you have.",
        "Do not save over your originals. Always export a copy. Do not crop out the product label or the flaws a buyer should see. Do not add heavy watermarks that cover the item, since they put buyers off.",
        "Finally, check the result on a phone. Most buyers browse on mobile, and a photo that looks fine on a desktop can look cramped in a small thumbnail.",
      ],
    },
  ],
  faq: [
    { question: "What size should eBay listing photos be?", answer: "Tool providers quoting eBay's guidance recommend at least 1600 pixels on the longest side so buyers can zoom. Confirm in your eBay listing tool, because requirements can change." },
    { question: "Does this tool upload my photo?", answer: "No. The resizing happens in your browser. Your photo stays on your device." },
    { question: "Which format should I choose?", answer: "JPEG for product photographs. PNG for logos and graphics. WebP if your platform accepts it and you want smaller files." },
    { question: "What quality setting is best?", answer: "Between 80% and 90% works for most photos. Zoom in on small details to check the result." },
    { question: "Why does my resized photo look blurry?", answer: "The original may be too small, so enlarging it adds no detail. Start with a larger original, or raise the quality setting." },
    { question: "Is there a size limit?", answer: "The tool accepts files up to 20 MB and sizes up to 4,000 pixels in either direction." },
    { question: "Can I resize many photos at once?", answer: "The tool resizes one image at a time. For a batch, repeat with the same width and quality so the whole set matches." },
    { question: "Will it keep the aspect ratio?", answer: "Yes, when Protect original aspect ratio is ticked. Untick it only if you want to change the shape on purpose." },
  ],
  related: ["title-length-checker", "ebay-html-description-cleaner", "ebay-sell-through-rate-calculator"],
  sources: [
    { label: "Imagen AI: resize for eBay (1600 px guidance)", url: "https://imagen-ai.com/tools/resize-for-ebay.md" },
    { label: "Imresizer: eBay image sizes", url: "https://imresizer.com/resize-image-for-ebay" },
    { label: "Keywords Everywhere: eBay image resizer", url: "https://keywordseverywhere.com/tools/ebay-image-resizer/" },
  ],
};
