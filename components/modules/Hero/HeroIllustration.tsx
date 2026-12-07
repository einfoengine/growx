const BLUE = "#188bf6";
const ROYAL = "#155eef";
const YELLOW = "#ffbc00";
const GREEN = "#37ca37";
const INK = "#03101d";
const SKIN = "#c97b4a";
const HAIR = "#2b1a12";

type Deliverable = {
  label: string;
  color: string;
  x: number;
  y: number;
  delay: string;
  glyph: React.ReactNode;
};

const DELIVERABLES: Deliverable[] = [
  {
    label: "Website",
    color: BLUE,
    x: 650,
    y: 112,
    delay: "0s",
    glyph: (
      <>
        <rect x="18" y="19" width="18" height="15" rx="2.5" fill="none" stroke="#fff" strokeWidth="2.5" />
        <line x1="18" y1="24" x2="36" y2="24" stroke="#fff" strokeWidth="2.5" />
      </>
    ),
  },
  {
    label: "SEO & AEO",
    color: YELLOW,
    x: 735,
    y: 200,
    delay: "-1.3s",
    glyph: (
      <>
        <circle cx="25" cy="25" r="6.5" fill="none" stroke={INK} strokeWidth="2.6" />
        <line x1="30" y1="30" x2="35" y2="35" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      </>
    ),
  },
  {
    label: "Meta Ads",
    color: GREEN,
    x: 665,
    y: 288,
    delay: "-2.6s",
    glyph: (
      <>
        <rect x="18" y="26" width="4" height="9" rx="1" fill="#fff" />
        <rect x="25" y="21" width="4" height="14" rx="1" fill="#fff" />
        <rect x="32" y="16" width="4" height="19" rx="1" fill="#fff" />
      </>
    ),
  },
];

const FOLDERS = [
  { color: GREEN, label: "CLIENT C", y: 442, w: 190, x: 112 },
  { color: YELLOW, label: "CLIENT B", y: 402, w: 176, x: 122 },
  { color: BLUE, label: "CLIENT A", y: 362, w: 186, x: 116 },
];

function Sparkle({ x, y, r, color }: { x: number; y: number; r: number; color: string }) {
  return (
    <path
      d={`M${x} ${y - r} Q${x} ${y} ${x + r} ${y} Q${x} ${y} ${x} ${y + r} Q${x} ${y} ${x - r} ${y} Q${x} ${y} ${x} ${y - r}Z`}
      fill={color}
    />
  );
}

/** Home hero story: the agency owner relaxes while growX ships the work
 *  (website, SEO, ads) from behind the scenes — under the agency's brand. */
export default function HeroIllustration({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 60 1000 500"
      overflow="visible"
      role="img"
      aria-label="A relaxed agency owner behind a laptop branded with their own logo, while finished website, SEO and ad projects float in from the growX team behind the scenes."
      className={className}
      style={{ fontFamily: "var(--font-poppins), sans-serif" }}
    >
      <defs>
        <pattern id="hi-stripes" width="64" height="34" patternUnits="userSpaceOnUse" patternTransform="rotate(-18)">
          <rect width="64" height="34" fill={INK} />
          <path d="M-16 17 Q0 5 16 17 T48 17 T80 17" fill="none" stroke={GREEN} strokeWidth="13" />
        </pattern>
        <radialGradient id="hi-glow">
          <stop offset="0" stopColor={BLUE} stopOpacity="0.35" />
          <stop offset="1" stopColor={BLUE} stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hi-desk" x1="0" x2="1">
          <stop offset="0" stopColor={BLUE} />
          <stop offset="1" stopColor={ROYAL} />
        </linearGradient>
        <filter id="hi-blur" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="38" />
        </filter>
        <filter id="hi-shadow" x="-20%" y="-20%" width="140%" height="160%">
          <feDropShadow dx="0" dy="8" stdDeviation="9" floodColor={INK} floodOpacity="0.18" />
        </filter>
      </defs>

      {/* Atmosphere */}
      <circle cx="880" cy="150" r="120" fill={YELLOW} opacity="0.75" filter="url(#hi-blur)" />
      <circle cx="500" cy="430" r="330" fill="url(#hi-glow)" />
      <path d="M560 560 C610 380 770 300 1000 320 C1150 330 1300 360 1500 340 L1500 560Z" fill="url(#hi-stripes)" />
      <path d="M-500 400 C-250 330 -80 400 0 380 C110 350 230 410 300 560 L-500 560Z" fill="url(#hi-stripes)" />

      {/* Delivery trail: from growX (behind the owner) out to the finished work */}
      <path
        d="M560 205 C600 150 620 135 655 138"
        fill="none"
        stroke={BLUE}
        strokeWidth="3"
        strokeDasharray="2 9"
        strokeLinecap="round"
      />

      {/* Finished deliverables */}
      {DELIVERABLES.map((d) => (
        <g key={d.label} transform={`translate(${d.x} ${d.y})`}>
          <g className="animate-art-float" style={{ animationDelay: d.delay }} filter="url(#hi-shadow)">
            <rect width="196" height="56" rx="16" fill="#fff" stroke={INK} strokeWidth="2.5" />
            <rect x="9" y="9" width="38" height="38" rx="11" fill={d.color} />
            <g transform="translate(1 1)">{d.glyph}</g>
            <text x="58" y="27" fontSize="15" fontWeight="700" fill={INK}>
              {d.label}
            </text>
            <text x="58" y="44" fontSize="11" fontWeight="500" fill="#4b5563">
              Under your brand
            </text>
            <circle cx="176" cy="28" r="10" fill={GREEN} />
            <path d="M171 28 l3.5 3.5 l6.5 -7" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </g>
      ))}

      {/* "growX inside" tag — the team the clients never see */}
      <g transform="translate(818 78)">
        <rect width="128" height="30" rx="15" fill={INK} />
        <text x="16" y="20" fontSize="12" fontWeight="700" fill="#fff">
          grow<tspan fill={GREEN}>X</tspan> inside
        </text>
        <circle cx="110" cy="15" r="5" fill={GREEN} className="animate-art-pulse" />
      </g>

      {/* Speech bubble */}
      <g transform="translate(232 142)" filter="url(#hi-shadow)">
        <path d="M28 0 H186 a28 28 0 0 1 0 56 H120 L176 92 L92 56 H28 a28 28 0 0 1 0 -56Z" fill="#fff" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
        <text x="107" y="34" fontSize="16" fontWeight="700" fill={INK} textAnchor="middle">
          All shipped. My brand.
        </text>
      </g>

      {/* Sparkles where the stress swirl would be */}
      <Sparkle x={460} y={150} r={10} color={YELLOW} />
      <Sparkle x={592} y={168} r={9} color={GREEN} />
      <Sparkle x={566} y={128} r={7} color={BLUE} />

      {/* Owner — arms behind head, relaxed */}
      <path d="M445 360 L398 252 L470 214" fill="none" stroke="#0f4fd1" strokeWidth="44" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M555 360 L602 252 L530 214" fill="none" stroke="#0f4fd1" strokeWidth="44" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="468" cy="222" r="17" fill={SKIN} />
      <circle cx="532" cy="222" r="17" fill={SKIN} />
      <path d="M405 470 C405 382 430 336 500 330 C570 336 595 382 595 470Z" fill={ROYAL} />
      <rect x="486" y="298" width="28" height="40" rx="8" fill="#b4683b" />
      <path d="M478 333 L500 352 L522 333Z" fill="#fff" />
      <circle cx="450" cy="268" r="10" fill={SKIN} />
      <circle cx="550" cy="268" r="10" fill={SKIN} />
      <circle cx="500" cy="262" r="50" fill={SKIN} />
      <g fill={HAIR}>
        <circle cx="462" cy="232" r="21" />
        <circle cx="483" cy="216" r="23" />
        <circle cx="511" cy="213" r="23" />
        <circle cx="537" cy="226" r="21" />
        <circle cx="550" cy="247" r="12" />
        <circle cx="452" cy="250" r="12" />
      </g>
      <g fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round">
        <circle cx="481" cy="267" r="14" fill="#fff" fillOpacity="0.25" />
        <circle cx="519" cy="267" r="14" fill="#fff" fillOpacity="0.25" />
        <line x1="495" y1="266" x2="505" y2="266" />
        <path d="M474 269 q7 -6 14 0" />
        <path d="M512 269 q7 -6 14 0" />
        <path d="M484 290 Q500 304 516 290" />
      </g>

      {/* Laptop — lid faces us, carrying the agency's own brand */}
      <rect x="398" y="352" width="204" height="120" rx="12" fill="#eef3fb" stroke={INK} strokeWidth="3" />
      <circle cx="500" cy="410" r="36" fill={YELLOW} stroke={INK} strokeWidth="2.5" />
      <text x="500" y="406" fontSize="11" fontWeight="800" fill={INK} textAnchor="middle" letterSpacing="1">
        YOUR
      </text>
      <text x="500" y="421" fontSize="11" fontWeight="800" fill={INK} textAnchor="middle" letterSpacing="1">
        BRAND
      </text>
      <path d="M380 470 L620 470 L636 484 L364 484Z" fill="#c9d3e6" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />

      {/* Desk */}
      <rect x="60" y="482" width="880" height="100" rx="18" fill="url(#hi-desk)" />
      <rect x="60" y="482" width="880" height="9" rx="4.5" fill="#fff" opacity="0.3" />

      {/* Client folders — the projects growX is carrying */}
      {FOLDERS.map((f) => (
        <g key={f.label}>
          <rect x={f.x} y={f.y} width={f.w} height="40" rx="8" fill={f.color} stroke={INK} strokeWidth="2.5" />
          <rect x={f.x + 10} y={f.y + 8} width={f.w - 20} height="7" rx="3.5" fill="#fff" opacity="0.85" />
          <text x={f.x + 14} y={f.y + 32} fontSize="10" fontWeight="800" fill={INK} letterSpacing="1.5">
            {f.label}
          </text>
        </g>
      ))}

      {/* Mug */}
      <g transform="translate(722 404)">
        <path d="M48 26 a16 16 0 0 1 0 32" fill="none" stroke={INK} strokeWidth="6" />
        <rect width="54" height="78" rx="10" fill={BLUE} stroke={INK} strokeWidth="2.5" />
        <rect y="30" width="54" height="14" fill={YELLOW} />
        <path d="M16 -10 q-8 -10 0 -20 M34 -10 q-8 -10 0 -20" fill="none" stroke={INK} strokeOpacity="0.35" strokeWidth="3" strokeLinecap="round" />
      </g>
    </svg>
  );
}
