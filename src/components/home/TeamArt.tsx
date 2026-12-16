import type { CSSProperties, ReactNode } from "react";
import { Icon } from "@/components/ui/icons";
import type { Craft } from "@/content/team";

/*
 * Hover art for a team card: hand-drawn doodles + the tools of each craft.
 * Laid out in a 4:5 frame around the head; the cutout portrait sits on top.
 * `.d-draw` strokes draw in, `.d-pop` stickers pop in with a motion blur.
 */

const iv = (i: number, extra?: CSSProperties) => ({ "--i": i, ...extra }) as CSSProperties;

/* ── tool marks (simplified, drawn for this site) ── */
const FigmaMark = () => (
  <svg viewBox="0 0 38 57" className="h-7 w-auto">
    <path fill="#1abcfe" d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z" />
    <path fill="#0acf83" d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z" />
    <path fill="#ff7262" d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" />
    <path fill="#f24e1e" d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" />
    <path fill="#a259ff" d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" />
  </svg>
);
const ReactMark = () => (
  <svg viewBox="-12 -12 24 24" className="size-8 text-[#149eca]" fill="none" stroke="currentColor" strokeWidth="1.1">
    <circle r="2.1" fill="currentColor" stroke="none" />
    <ellipse rx="11" ry="4.2" />
    <ellipse rx="11" ry="4.2" transform="rotate(60)" />
    <ellipse rx="11" ry="4.2" transform="rotate(120)" />
  </svg>
);
const Badge = ({ children, className }: { children: ReactNode; className: string }) => (
  <span dir="ltr" className={`flex items-center justify-center rounded-lg px-1.5 py-1 font-mono text-[0.62rem] font-bold leading-none ${className}`}>
    {children}
  </span>
);
const Chip = ({ children }: { children: ReactNode }) => (
  <span dir="ltr" className="whitespace-nowrap rounded-full bg-paper px-2 py-1 font-mono text-[0.58rem] font-bold leading-none text-ink-800 shadow-[0_0_0_1px_var(--hair),0_4px_10px_-6px_rgb(25_22_22/0.3)]">
    {children}
  </span>
);
const Glyph = ({ name }: { name: string }) => (
  <span className="duo-brand flex size-8 items-center justify-center rounded-xl bg-paper text-ink-900 shadow-[0_0_0_1px_var(--hair),0_4px_10px_-6px_rgb(25_22_22/0.3)]">
    <Icon name={name} className="size-4" />
  </span>
);

type Sticker = { x: number; y: number; r?: number; node: ReactNode };

const STICKERS: Record<Craft, Sticker[]> = {
  design: [
    { x: 15, y: 14, r: -10, node: <FigmaMark /> },
    { x: 84, y: 12, r: 8, node: <Chip>UI / UX</Chip> },
    { x: 86, y: 33, r: -6, node: <Glyph name="paint" /> },
    { x: 12, y: 40, r: 6, node: <Chip>Aa · 24</Chip> },
  ],
  frontend: [
    { x: 15, y: 14, r: -8, node: <ReactMark /> },
    { x: 85, y: 12, r: 6, node: <Badge className="size-7 bg-[#3178c6] text-white">TS</Badge> },
    { x: 87, y: 34, r: -8, node: <Chip>{"</>"}</Chip> },
    { x: 12, y: 40, r: 8, node: <Badge className="size-7 rounded-full bg-ink-950 text-white">N</Badge> },
  ],
  backend: [
    { x: 17, y: 13, r: -8, node: <Badge className="bg-[#ff2d20] px-2 py-1.5 text-white">Laravel</Badge> },
    { x: 84, y: 12, r: 8, node: <Badge className="rounded-full bg-[#777bb4] px-2 py-1.5 text-white">php</Badge> },
    { x: 87, y: 34, r: -6, node: <Glyph name="data" /> },
    { x: 13, y: 40, r: 6, node: <Chip>$ artisan</Chip> },
  ],
  pm: [
    { x: 16, y: 13, r: -8, node: <Glyph name="checklist" /> },
    { x: 84, y: 12, r: 8, node: <Chip>Sprint 12</Chip> },
    { x: 87, y: 34, r: -6, node: <Glyph name="calendar" /> },
    { x: 13, y: 40, r: 6, node: <Chip>Agile</Chip> },
  ],
  lead: [
    { x: 16, y: 13, r: -8, node: <Glyph name="target" /> },
    { x: 84, y: 12, r: 8, node: <Chip>Vision 2030</Chip> },
    { x: 87, y: 34, r: -6, node: <Glyph name="bulb" /> },
    { x: 13, y: 40, r: 6, node: <Glyph name="rocket" /> },
  ],
};

/* craft-specific doodle in the free corner */
const DOODLE: Record<Craft, ReactNode> = {
  // pen-tool bezier with anchors and handles
  design: (
    <g>
      <path className="d-draw" style={iv(2)} pathLength={1} d="M138 92 C150 62 178 70 182 46" />
      <path className="d-draw" style={iv(3)} pathLength={1} d="M126 104 L150 80 M170 58 L192 36" strokeWidth="1" />
      <rect className="d-pop" style={iv(4)} x="135" y="89" width="6" height="6" fill="#fff" />
      <rect className="d-pop" style={iv(5)} x="179" y="43" width="6" height="6" fill="#fff" />
    </g>
  ),
  // curly braces
  frontend: (
    <g>
      <path className="d-draw" style={iv(2)} pathLength={1} d="M150 60 c-8 0 -8 4 -8 10 s0 10 -6 10 c6 0 6 4 6 10 s0 10 8 10" />
      <path className="d-draw" style={iv(3)} pathLength={1} d="M172 60 c8 0 8 4 8 10 s0 10 6 10 c-6 0 -6 4 -6 10 s0 10 -8 10" />
    </g>
  ),
  // database cylinder
  backend: (
    <g>
      <ellipse className="d-draw" style={iv(2)} pathLength={1} cx="164" cy="64" rx="16" ry="6" />
      <path className="d-draw" style={iv(3)} pathLength={1} d="M148 64 v26 c0 8 32 8 32 0 v-26 M148 77 c0 8 32 8 32 0" />
    </g>
  ),
  // gantt bars
  pm: (
    <g strokeWidth="5">
      <path className="d-draw" style={iv(2)} pathLength={1} d="M140 62 h26" />
      <path className="d-draw" style={iv(3)} pathLength={1} d="M152 76 h30" stroke="var(--color-ink-900)" />
      <path className="d-draw" style={iv(4)} pathLength={1} d="M146 90 h20" />
    </g>
  ),
  // rising chart arrow
  lead: (
    <g>
      <path className="d-draw" style={iv(2)} pathLength={1} d="M138 100 l14 -14 l10 8 l24 -28" />
      <path className="d-draw" style={iv(3)} pathLength={1} d="M174 64 l13 -2 l-1 13" />
    </g>
  ),
};

export function TeamArt({ craft }: { craft: Craft }) {
  return (
    <div className="tm-art pointer-events-none absolute inset-0" aria-hidden>
      <svg viewBox="0 0 200 250" className="absolute inset-0 size-full overflow-visible" fill="none" stroke="var(--color-brand-500)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        {/* scribbled halo around the head */}
        <path className="d-draw" style={iv(0)} pathLength={1} d="M152 74 C152 36 126 20 100 20 C66 20 46 44 47 78 C48 112 72 134 101 135 C133 136 155 110 152 78 C151 62 143 50 130 41" />
        {/* sparkle */}
        <path className="d-draw" style={iv(1)} pathLength={1} d="M40 104 v14 M33 111 h14" />
        <path className="d-draw" style={iv(1)} pathLength={1} d="M100 8 q2 7 9 9 q-7 2 -9 9 q-2 -7 -9 -9 q7 -2 9 -9z" strokeWidth="1.2" />
        {DOODLE[craft]}
      </svg>
      {STICKERS[craft].map((s, i) => (
        <div key={i} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${s.x}%`, top: `${s.y}%` }}>
          <div className="d-pop" style={iv(i + 2, { "--r": `${s.r ?? 0}deg` } as CSSProperties)}>
            {s.node}
          </div>
        </div>
      ))}
    </div>
  );
}
