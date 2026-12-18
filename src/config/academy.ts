import type { AcademyTopic } from "@/content/growth-guides";

// Display order and plain-language labels for Academy topics.
export const academyTopics: readonly { topic: AcademyTopic; label: string; blurb: string }[] = [
  { topic: "Start selling", label: "Start selling", blurb: "Set up and list your first items" },
  { topic: "Fees", label: "Fees and profit", blurb: "What eBay charges and what you keep" },
  { topic: "Research", label: "Find products", blurb: "Check demand with sold evidence" },
  { topic: "Suppliers", label: "Suppliers", blurb: "Check who you buy from" },
  { topic: "Listings", label: "Listings", blurb: "Titles, photos and item details" },
  { topic: "Operations", label: "Run your store", blurb: "Orders, returns and tracking" },
  { topic: "Fix a problem", label: "Fix a problem", blurb: "Common seller errors and what to do" },
];

export function topicLabel(topic: AcademyTopic): string {
  return academyTopics.find((item) => item.topic === topic)?.label ?? topic;
}
