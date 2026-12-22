export type GuideSection = {
  id: string;
  title: string;
  paragraphs: string[];
  list?: string[];
  table?: { caption?: string; headers: readonly string[]; rows: readonly (readonly string[])[] };
  after?: string[];
};
export type ToolGuide = {
  checked: string;
  shortAnswer: string;
  shotCaption: string;
  sections: GuideSection[];
  faq: { question: string; answer: string }[];
  related: string[];
  sources: { label: string; url: string }[];
};
