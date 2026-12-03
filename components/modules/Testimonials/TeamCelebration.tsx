import { useId } from "react";

const BLUE = "#188bf6";
const ROYAL = "#155eef";
const YELLOW = "#ffbc00";
const GREEN = "#37ca37";
const INK = "#03101d";

type Pose = "up" | "trophy" | "fiveRight" | "fiveLeft";

type Person = {
  x: number;
  y: number;
  scale?: number;
  shirt: string;
  skin: string;
  hair: string;
  pose: Pose;
};

/** Arm paths (shoulder → elbow → hand) and hand positions per pose, drawn
 *  around a head centred on (0, 0). */
const ARMS: Record<Pose, { paths: string[]; hands: [number, number][] }> = {
  up: {
    paths: ["M-30 62 L-58 12 L-64 -38", "M30 62 L58 12 L64 -38"],
    hands: [[-64, -46], [64, -46]],
  },
  trophy: {
    paths: ["M-30 62 L-42 10 L-16 -48", "M30 62 L42 10 L16 -48"],
    hands: [[-13, -54], [13, -54]],
  },
  fiveRight: {
    paths: ["M-30 62 L-62 58 L-56 18", "M30 62 L64 22 L80 -28"],
    hands: [[-56, 10], [82, -36]],
  },
  fiveLeft: {
    paths: ["M30 62 L62 58 L56 18", "M-30 62 L-64 22 L-80 -28"],
    hands: [[56, 10], [-82, -36]],
  },
};

function Trophy() {
  return (
    <g transform="translate(0 -60)">
      <path d="M-26 -62 h-9 a10 10 0 0 0 10 18 M26 -62 h9 a10 10 0 0 1 -10 18" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <path d="M-26 -70 H26 V-56 C26 -36 14 -26 0 -24 C-14 -26 -26 -36 -26 -56 Z" fill={YELLOW} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <rect x="-5" y="-25" width="10" height="15" fill={YELLOW} stroke={INK} strokeWidth="3" />
      <rect x="-20" y="-11" width="40" height="11" rx="3" fill={ROYAL} stroke={INK} strokeWidth="3" />
      <text x="0" y="-41" textAnchor="middle" fontSize="20" fontWeight="800" fill={BLUE}>
        X
      </text>
    </g>
  );
}

function Cheerer({ x, y, scale = 1, shirt, skin, hair, pose }: Person) {
  const arms = ARMS[pose];
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {arms.paths.map((d) => (
        <path key={d} d={d} fill="none" stroke={shirt} strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" />
      ))}
      {arms.hands.map(([hx, hy]) => (
        <circle key={`${hx}-${hy}`} cx={hx} cy={hy} r="11" fill={skin} />
      ))}
      <path d="M-44 170 C-44 92 -26 56 0 52 C26 56 44 92 44 170 Z" fill={shirt} />
      <rect x="-11" y="24" width="22" height="32" rx="7" fill={skin} />
      <circle cx="0" cy="0" r="34" fill={skin} />
      <g fill={hair}>
        <circle cx="-22" cy="-20" r="15" />
        <circle cx="-4" cy="-30" r="17" />
        <circle cx="17" cy="-25" r="16" />
        <circle cx="30" cy="-8" r="9" />
        <circle cx="-31" cy="-4" r="9" />
      </g>
      <g fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round">
        <path d="M-17 2 q6 -7 12 0" />
        <path d="M5 2 q6 -7 12 0" />
      </g>
      <path d="M-12 13 Q0 31 12 13 Z" fill={INK} />
      {pose === "trophy" && <Trophy />}
    </g>
  );
}

function Hill({ id, d }: { id: string; d: string }) {
  return <path d={d} fill={`url(#${id})`} />;
}

function Stripes({ id }: { id: string }) {
  return (
    <pattern id={id} width="64" height="34" patternUnits="userSpaceOnUse" patternTransform="rotate(-18)">
      <rect width="64" height="34" fill={INK} />
      <path d="M-16 17 Q0 5 16 17 T48 17 T80 17" fill="none" stroke={GREEN} strokeWidth="13" />
    </pattern>
  );
}

/** Left flank: the trophy lift. */
function TrophyGroup({ className }: { className: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 300 400" aria-hidden="true" className={className} style={{ fontFamily: "var(--font-poppins), sans-serif" }}>
      <defs>
        <Stripes id={id} />
      </defs>
      <Cheerer x={205} y={210} scale={0.85} shirt={GREEN} skin="#f1c27d" hair="#6b3e1f" pose="up" />
      <Cheerer x={105} y={185} shirt={ROYAL} skin="#c97b4a" hair="#2b1a12" pose="trophy" />
      <Hill id={id} d="M6 400 C6 318 70 282 150 282 C232 282 294 318 294 400 Z" />
    </svg>
  );
}

/** Right flank: the high-five, with the client's verdict. */
function HighFiveGroup({ className }: { className: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 300 400" aria-hidden="true" className={className} style={{ fontFamily: "var(--font-poppins), sans-serif" }}>
      <defs>
        <Stripes id={id} />
      </defs>
      <g transform="translate(40 18)">
        <path d="M22 0 H200 a22 22 0 0 1 0 44 H120 L104 66 L92 44 H22 a22 22 0 0 1 0 -44Z" fill="#fff" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
        <text x="111" y="28" textAnchor="middle" fontSize="15" fontWeight="700" fill={INK}>
          Client loved it!
        </text>
      </g>
      <g stroke={YELLOW} strokeWidth="4" strokeLinecap="round">
        <line x1="166" y1="128" x2="166" y2="112" />
        <line x1="150" y1="134" x2="140" y2="122" />
        <line x1="182" y1="134" x2="192" y2="122" />
      </g>
      <Cheerer x={86} y={200} shirt={YELLOW} skin="#8d5524" hair="#1c120c" pose="fiveRight" />
      <Cheerer x={247} y={196} shirt={BLUE} skin="#e0ac69" hair="#3b2416" pose="fiveLeft" />
      <Hill id={id} d="M6 400 C6 322 72 286 154 286 C236 286 294 324 294 400 Z" />
    </svg>
  );
}

/** Deterministic confetti field (no randomness, so server and client agree). */
const CONFETTI = Array.from({ length: 64 }, (_, i) => {
  const x = (i * 263 + 71) % 1440;
  const y = (i * 157 + 37) % 760;
  return {
    x,
    y,
    r: (i * 47) % 180,
    color: [BLUE, YELLOW, GREEN][i % 3],
    kind: i % 4,
  };
});

function Confetti({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 1440 760" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className={className}>
      {CONFETTI.map((c, i) => (
        <g key={i} transform={`translate(${c.x} ${c.y}) rotate(${c.r})`} className={i % 5 === 0 ? "animate-art-float" : undefined}>
          {c.kind === 0 && <rect x="-7" y="-3" width="14" height="6" rx="2" fill={c.color} />}
          {c.kind === 1 && <circle r="4.5" fill={c.color} />}
          {c.kind === 2 && <path d="M-10 0 q5 -7 10 0 t10 0" fill="none" stroke={c.color} strokeWidth="3.5" strokeLinecap="round" />}
          {c.kind === 3 && <path d="M0 -7 L6 5 H-6 Z" fill={c.color} />}
        </g>
      ))}
    </svg>
  );
}

/** "Team glory" backdrop for the testimonials: a spotlight, confetti, and the
 *  growX team celebrating either side of the quotes (wide screens only). */
export default function TeamCelebration() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-ghl-yellow/20 blur-[120px] dark:bg-brand/25" />
      <Confetti className="absolute inset-0 h-full w-full opacity-80 mask-[radial-gradient(ellipse_36%_58%_at_50%_62%,transparent_70%,#000_100%)]" />
      <TrophyGroup className="absolute top-1/2 left-[max(1rem,calc(50%-720px))] hidden w-[min(13vw,260px)] -translate-y-[38%] xl:block" />
      <HighFiveGroup className="absolute top-1/2 right-[max(1rem,calc(50%-720px))] hidden w-[min(13vw,260px)] -translate-y-[38%] xl:block" />
    </div>
  );
}
