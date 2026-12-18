import type { AcademyTopic } from "@/content/growth-guides";

// Cover art is drawn in SVG so every guide has a picture without hosted images.
const palettes: Record<AcademyTopic, { from: string; to: string; accent: string }> = {
  "Start selling": { from: "#0b3ba7", to: "#071a3d", accent: "#16d9e3" },
  Fees: { from: "#146cff", to: "#0b2a6b", accent: "#5cebff" },
  Research: { from: "#0b3ba7", to: "#06142e", accent: "#16d9e3" },
  Suppliers: { from: "#0a5a73", to: "#071a3d", accent: "#7bf0c4" },
  Economics: { from: "#146cff", to: "#071a3d", accent: "#ffd166" },
  Listings: { from: "#2a3fa8", to: "#071a3d", accent: "#5cebff" },
  Operations: { from: "#0b3ba7", to: "#0a1f4a", accent: "#ff9f5a" },
  "Fix a problem": { from: "#7a2a4a", to: "#1a1030", accent: "#ffb4a2" },
};

function Glyph({ topic, accent }: { topic: AcademyTopic; accent: string }) {
  const common = { fill: "none", stroke: accent, strokeWidth: 5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (topic) {
    case "Fees":
      return <g {...common}><circle cx="100" cy="100" r="9" fill={accent} stroke="none" /><circle cx="150" cy="150" r="9" fill={accent} stroke="none" /><path d="M158 92 92 158" /><rect x="60" y="60" width="130" height="130" rx="22" /></g>;
    case "Research":
      return <g {...common}><circle cx="115" cy="115" r="48" /><path d="m150 150 40 40" /><path d="M95 125v-20M115 125V90M135 125v-30" /></g>;
    case "Suppliers":
      return <g {...common}><path d="M60 100 125 62l65 38v78l-65 36-65-36Z" /><path d="m60 100 65 38 65-38M125 138v76" /></g>;
    case "Economics":
      return <g {...common}><path d="M62 190h130" /><path d="M72 170V128M110 170V100M148 170V70M186 170V92" /><path d="m72 108 38-28 38-18 38 14" strokeDasharray="2 12" /></g>;
    case "Listings":
      return <g {...common}><rect x="62" y="56" width="126" height="146" rx="14" /><path d="M86 94h78M86 124h78M86 154h46" /></g>;
    case "Operations":
      return <g {...common}><circle cx="125" cy="125" r="30" /><path d="M125 62v20M125 168v20M62 125h20M168 125h20M81 81l14 14M155 155l14 14M169 81l-14 14M95 155l-14 14" /></g>;
    case "Fix a problem":
      return <g {...common}><path d="M125 62 196 186H54Z" /><path d="M125 108v34" /><circle cx="125" cy="162" r="3" fill={accent} /></g>;
    default:
      return <g {...common}><path d="M52 80h30l22 70h70l18-52H96" /><circle cx="112" cy="176" r="9" /><circle cx="164" cy="176" r="9" /><path d="m130 118 22-24 22 24" /></g>;
  }
}

export function CoverArt({ topic, className = "", title }: { topic: AcademyTopic; className?: string; title?: string }) {
  const palette = palettes[topic] ?? palettes.Research;
  const id = `cv-${topic.replace(/\W/g, "").toLowerCase()}`;
  return (
    <svg className={className} viewBox="0 0 400 225" role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true} preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={palette.from} /><stop offset="1" stopColor={palette.to} /></linearGradient>
        <pattern id={`${id}-g`} width="28" height="28" patternUnits="userSpaceOnUse"><path d="M28 0H0V28" fill="none" stroke="rgba(255,255,255,.07)" /></pattern>
      </defs>
      <rect width="400" height="225" fill={`url(#${id})`} />
      <rect width="400" height="225" fill={`url(#${id}-g)`} />
      <circle cx="318" cy="52" r="92" fill={palette.accent} opacity=".1" />
      <g transform="translate(150 -2) scale(1.05)"><Glyph topic={topic} accent={palette.accent} /></g>
    </svg>
  );
}
