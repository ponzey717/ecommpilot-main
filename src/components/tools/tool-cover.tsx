import { getTool } from "@/config/tools";

// Featured image for a tool: a real screenshot of the working calculator in a browser frame.
// Files live in public/images/tools/<slug>-featured.png (1200x630).
export const toolImagePath = (slug: string) => `/images/tools/${slug}-featured.png`;
export const toolScreenshotPath = (slug: string) => `/images/tools/${slug}-screenshot.png`;

export function ToolCover({ slug, className = "" }: { slug: string; className?: string }) {
  const tool = getTool(slug);
  if (!tool) return null;
  return (
    <div className={`tool-cover ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="tool-cover-art" src={toolImagePath(slug)} width={1200} height={630} loading="lazy" decoding="async" alt={`${tool.title}: screenshot of the free calculator with a worked example`} />
    </div>
  );
}
