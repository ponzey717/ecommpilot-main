/* eslint-disable @next/next/no-img-element */
import type { AcademyTopic } from "@/content/growth-guides";
import { coverPath, coverSlugs } from "@/content/covers";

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

const ink = "#071a3d";

// A listing card: photo area, title bars, price tag. Optional badge text.
function Listing({ x, y, rot = 0, accent, badge, scale = 1 }: { x: number; y: number; rot?: number; accent: string; badge?: string; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${scale})`}>
      <rect width="120" height="150" rx="10" fill="#fff" />
      <rect x="8" y="8" width="104" height="74" rx="6" fill="#dbe8fb" />
      <path d="M8 70 38 40l24 24 18-14 32 30v8a6 6 0 0 1-6 6H14a6 6 0 0 1-6-6Z" fill="#9dbbea" />
      <circle cx="86" cy="28" r="8" fill="#fff" opacity=".9" />
      <rect x="8" y="94" width="92" height="8" rx="4" fill="#c4d3ea" />
      <rect x="8" y="109" width="62" height="8" rx="4" fill="#dbe5f4" />
      <rect x="8" y="126" width="46" height="16" rx="8" fill={accent} />
      <rect x="15" y="132" width="32" height="4" rx="2" fill={ink} opacity=".7" />
      {badge ? <g><rect x="62" y="126" width="50" height="16" rx="8" fill="#0f9f6e" /><text x="87" y="137.5" textAnchor="middle" fontSize="9" fontWeight="800" fill="#fff" fontFamily="Inter, sans-serif">{badge}</text></g> : null}
    </g>
  );
}

function Receipt({ x, y, accent }: { x: number; y: number; accent: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(4)`}>
      <path d="M0 0h110v160l-9-6-9 6-9-6-9 6-9-6-9 6-9-6-9 6-9-6-9 6Z" fill="#fff" />
      {[16, 36, 56].map((yy) => <g key={yy}><rect x="12" y={yy} width="52" height="7" rx="3.5" fill="#c4d3ea" /><rect x="76" y={yy} width="22" height="7" rx="3.5" fill="#dbe5f4" /></g>)}
      <line x1="12" y1="82" x2="98" y2="82" stroke="#c4d3ea" strokeDasharray="4 4" />
      <rect x="12" y="96" width="44" height="9" rx="4.5" fill={ink} opacity=".75" />
      <rect x="12" y="116" width="86" height="26" rx="8" fill={accent} />
      <text x="55" y="134" textAnchor="middle" fontSize="13" fontWeight="800" fill={ink} fontFamily="Manrope, sans-serif">You keep</text>
    </g>
  );
}

function Parcel({ x, y, accent }: { x: number; y: number; accent: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 40 70 12l70 28v86l-70 28L0 126Z" fill="#d9a766" />
      <path d="M0 40 70 68l70-28v86l-70 28Z" fill="#c4904f" />
      <path d="M70 68v86" stroke="#a97538" strokeWidth="2" />
      <path d="m30 26 70 28v22l-26-10V44Z" fill="#f2e3c6" opacity=".9" />
      <rect x="82" y="88" width="46" height="34" rx="4" fill="#fff" transform="rotate(-8 105 105)" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={87 + i * 5.5} y="108" width={i % 2 ? 2 : 3.5} height="10" fill={ink} transform="rotate(-8 105 105)" />)}
      <rect x="88" y="94" width="24" height="5" rx="2.5" fill={accent} transform="rotate(-8 105 105)" />
    </g>
  );
}

function Bars({ x, y, accent }: { x: number; y: number; accent: string }) {
  const h = [40, 70, 55, 95, 120];
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect width="150" height="150" rx="12" fill="#fff" />
      {h.map((v, i) => <rect key={i} x={14 + i * 26} y={134 - v} width="16" height={v} rx="4" fill={i === 4 ? accent : "#b7cdf0"} />)}
      <path d="M20 96 46 80l26 10 26-30 30-14" fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

function Scene({ topic, accent }: { topic: AcademyTopic; accent: string }) {
  switch (topic) {
    case "Fees":
      return <g><Listing x={96} y={44} rot={-8} accent={accent} badge="SOLD" /><Receipt x={232} y={36} accent={accent} /></g>;
    case "Research":
      return <g><Bars x={92} y={40} accent={accent} /><Listing x={260} y={58} rot={6} accent={accent} badge="SOLD" scale={0.85} /><circle cx="300" cy="62" r="26" fill="none" stroke="#fff" strokeWidth="6" /><path d="m319 81 24 24" stroke="#fff" strokeWidth="7" strokeLinecap="round" /></g>;
    case "Suppliers":
      return <g><Parcel x={86} y={28} accent={accent} /><Listing x={262} y={62} rot={5} accent={accent} scale={0.85} /></g>;
    case "Economics":
      return <g><Bars x={104} y={40} accent={accent} /><Receipt x={278} y={48} accent={accent} /></g>;
    case "Listings":
      return <g><Listing x={90} y={50} rot={-6} accent={accent} /><Listing x={230} y={36} rot={5} accent={accent} badge="NEW" /></g>;
    case "Operations":
      return <g><Parcel x={80} y={36} accent={accent} /><path d="M236 150c30-60 60 10 96-40" fill="none" stroke={accent} strokeWidth="4" strokeDasharray="2 10" strokeLinecap="round" /><circle cx="236" cy="150" r="8" fill={accent} /><circle cx="332" cy="110" r="10" fill="#fff" /><path d="m327 110 4 4 7-8" fill="none" stroke="#0f9f6e" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></g>;
    case "Fix a problem":
      return <g><Listing x={120} y={42} rot={-5} accent={accent} /><g transform="translate(236 70)"><path d="M50 0 100 86H0Z" fill={accent} /><rect x="46" y="30" width="8" height="30" rx="4" fill={ink} /><circle cx="50" cy="72" r="5" fill={ink} /></g></g>;
    default:
      return <g><Listing x={108} y={44} rot={-6} accent={accent} /><circle cx="290" cy="112" r="46" fill={accent} /><path d="M290 90v44M268 112h44" stroke={ink} strokeWidth="9" strokeLinecap="round" /></g>;
  }
}

export function CoverArt({ topic, className = "", title, slug }: { topic: AcademyTopic; className?: string; title?: string; slug?: string }) {
  if (slug && coverSlugs.has(slug)) {
    return <img className={className} src={coverPath(slug)} alt={title ?? ""} width={1600} height={900} loading="lazy" style={{ objectFit: "cover" }} />;
  }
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
      <circle cx="330" cy="40" r="110" fill={palette.accent} opacity=".1" />
      <Scene topic={topic} accent={palette.accent} />
    </svg>
  );
}
