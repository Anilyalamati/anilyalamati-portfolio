import { cn } from '../../lib/cn';

const IVORY = '#eeebda';
const CHAMPAGNE = '#e8d2b5';
const MUTED = '#a5a79b';
const BURGUNDY = '#590907';

function EasyTripPattern() {
  return (
    <svg viewBox="0 0 400 260" className="h-full w-full" aria-hidden="true">
      <g stroke={IVORY} strokeOpacity="0.35" fill="none">
        <circle cx="130" cy="130" r="40" />
        <circle cx="130" cy="130" r="75" />
        <circle cx="130" cy="130" r="110" />
      </g>
      <path
        d="M 20 220 C 120 170, 180 90, 320 50"
        stroke={IVORY}
        strokeOpacity="0.5"
        strokeDasharray="2 8"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="130" cy="130" r="5" fill={IVORY} />
      <circle cx="320" cy="50" r="5" fill={IVORY} />
      <circle cx="20" cy="220" r="3.5" fill={IVORY} fillOpacity="0.7" />
    </svg>
  );
}

function DeepDetectPattern() {
  return (
    <svg viewBox="0 0 400 260" className="h-full w-full" aria-hidden="true">
      <g stroke={IVORY} strokeOpacity="0.12">
        {Array.from({ length: 7 }).map((_, i) => (
          <line key={`h${i}`} x1="0" y1={30 * (i + 1)} x2="400" y2={30 * (i + 1)} />
        ))}
        {Array.from({ length: 10 }).map((_, i) => (
          <line key={`v${i}`} x1={40 * (i + 1)} y1="0" x2={40 * (i + 1)} y2="260" />
        ))}
      </g>
      <g stroke={IVORY} strokeWidth="2" fill="none">
        <path d="M 130 90 L 130 70 L 150 70" />
        <path d="M 270 90 L 270 70 L 250 70" />
        <path d="M 130 190 L 130 210 L 150 210" />
        <path d="M 270 190 L 270 210 L 250 210" />
      </g>
      <rect x="130" y="90" width="140" height="100" stroke={IVORY} strokeOpacity="0.3" fill="none" />
      <line x1="130" y1="140" x2="270" y2="140" stroke={IVORY} strokeOpacity="0.6" strokeDasharray="1 6" />
    </svg>
  );
}

function RecommenderPattern() {
  const nodes = [
    [80, 60], [200, 40], [320, 80], [60, 170], [180, 190], [300, 160], [220, 110],
  ];
  return (
    <svg viewBox="0 0 400 260" className="h-full w-full" aria-hidden="true">
      <g stroke={IVORY} strokeOpacity="0.25">
        <line x1={nodes[0][0]} y1={nodes[0][1]} x2={nodes[6][0]} y2={nodes[6][1]} />
        <line x1={nodes[1][0]} y1={nodes[1][1]} x2={nodes[6][0]} y2={nodes[6][1]} />
        <line x1={nodes[2][0]} y1={nodes[2][1]} x2={nodes[6][0]} y2={nodes[6][1]} />
        <line x1={nodes[3][0]} y1={nodes[3][1]} x2={nodes[4][0]} y2={nodes[4][1]} />
        <line x1={nodes[4][0]} y1={nodes[4][1]} x2={nodes[6][0]} y2={nodes[6][1]} />
        <line x1={nodes[5][0]} y1={nodes[5][1]} x2={nodes[6][0]} y2={nodes[6][1]} />
      </g>
      {nodes.map(([x, y], i) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={i === 6 ? 7 : 4} fill={IVORY} fillOpacity={i === 6 ? 0.95 : 0.6} />
      ))}
    </svg>
  );
}

function DevOpsPattern() {
  const stages = 4;
  return (
    <svg viewBox="0 0 400 260" className="h-full w-full" aria-hidden="true">
      <line x1="40" y1="130" x2="360" y2="130" stroke={IVORY} strokeOpacity="0.25" />
      {Array.from({ length: stages }).map((_, i) => {
        const x = 70 + i * 90;
        return (
          <g key={x}>
            <rect
              x={x - 28}
              y={100}
              width="56"
              height="60"
              rx="8"
              stroke={IVORY}
              strokeOpacity={0.5}
              fill={i % 2 === 0 ? 'transparent' : IVORY}
              fillOpacity={i % 2 === 0 ? 0 : 0.06}
            />
            {i < stages - 1 && (
              <path
                d={`M ${x + 30} 130 L ${x + 58} 130`}
                stroke={IVORY}
                strokeOpacity="0.5"
                markerEnd="url(#arrow)"
              />
            )}
          </g>
        );
      })}
      <defs>
        <marker id="arrow" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 z" fill={IVORY} fillOpacity="0.5" />
        </marker>
      </defs>
    </svg>
  );
}

function ExperimentsPattern() {
  const points = [
    [60, 200], [100, 160], [140, 180], [180, 110], [210, 150], [250, 90],
    [280, 130], [310, 70], [330, 120], [90, 90], [160, 60],
  ];
  return (
    <svg viewBox="0 0 400 260" className="h-full w-full" aria-hidden="true">
      <g stroke={IVORY} strokeOpacity="0.2">
        <line x1="40" y1="20" x2="40" y2="220" />
        <line x1="40" y1="220" x2="370" y2="220" />
      </g>
      {points.map(([x, y], i) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="4" fill={IVORY} fillOpacity={0.3 + (i % 3) * 0.2} />
      ))}
      <path
        d="M 50 200 C 150 150, 220 100, 340 60"
        stroke={IVORY}
        strokeOpacity="0.45"
        strokeDasharray="1 6"
        fill="none"
      />
    </svg>
  );
}

function GodavariPattern() {
  return (
    <svg viewBox="0 0 400 260" className="h-full w-full" aria-hidden="true">
      <path
        d="M 0 185 C 90 155, 160 215, 250 175 C 315 145, 360 165, 400 150"
        stroke={CHAMPAGNE}
        strokeOpacity="0.28"
        strokeWidth="2"
        fill="none"
      />
      <path
        d="M 0 205 C 95 175, 165 230, 255 192 C 320 164, 362 182, 400 168"
        stroke={MUTED}
        strokeOpacity="0.22"
        fill="none"
      />
      <g stroke={CHAMPAGNE} strokeOpacity="0.32" fill="none">
        <circle cx="200" cy="118" r="30" />
        <circle cx="200" cy="118" r="60" strokeDasharray="3 6" />
        <circle cx="200" cy="118" r="92" strokeOpacity="0.18" />
      </g>
      <circle cx="200" cy="118" r="14" fill={BURGUNDY} fillOpacity="0.85" stroke={CHAMPAGNE} strokeWidth="1.5" />
      <circle cx="200" cy="118" r="4" fill={IVORY} />
      <g stroke={IVORY} strokeOpacity="0.35">
        <line x1="200" y1="118" x2="112" y2="74" strokeDasharray="2 5" />
        <line x1="200" y1="118" x2="292" y2="80" strokeDasharray="2 5" />
        <line x1="200" y1="118" x2="286" y2="162" strokeDasharray="2 5" />
      </g>
      <circle cx="112" cy="74" r="4.5" fill={CHAMPAGNE} />
      <circle cx="292" cy="80" r="4.5" fill={CHAMPAGNE} />
      <circle cx="286" cy="162" r="4.5" fill={IVORY} fillOpacity="0.8" />
    </svg>
  );
}

function QuizPattern() {
  return (
    <svg viewBox="0 0 400 260" className="h-full w-full" aria-hidden="true">
      <rect x="64" y="42" width="272" height="176" rx="14" stroke={IVORY} strokeOpacity="0.24" fill={IVORY} fillOpacity="0.03" />
      <line x1="88" y1="74" x2="220" y2="74" stroke={CHAMPAGNE} strokeOpacity="0.65" strokeWidth="3" strokeLinecap="round" />
      <line x1="88" y1="90" x2="176" y2="90" stroke={MUTED} strokeOpacity="0.4" strokeWidth="2" strokeLinecap="round" />
      {[0, 1, 2].map((row) => {
        const y = 114 + row * 30;
        const selected = row === 1;
        return (
          <g key={row}>
            <rect
              x="88"
              y={y}
              width="148"
              height="20"
              rx="6"
              stroke={selected ? CHAMPAGNE : IVORY}
              strokeOpacity={selected ? 0.75 : 0.22}
              fill={selected ? CHAMPAGNE : 'transparent'}
              fillOpacity={selected ? 0.14 : 0}
            />
            <circle cx="101" cy={y + 10} r="3.5" fill={selected ? CHAMPAGNE : IVORY} fillOpacity={selected ? 0.95 : 0.35} />
          </g>
        );
      })}
      <circle cx="288" cy="138" r="28" stroke={IVORY} strokeOpacity="0.18" strokeWidth="4" fill="none" />
      <circle
        cx="288"
        cy="138"
        r="28"
        stroke={CHAMPAGNE}
        strokeOpacity="0.85"
        strokeWidth="4"
        strokeDasharray="132 44"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="288" cy="138" r="5" fill={IVORY} />
    </svg>
  );
}

function StudentPattern() {
  return (
    <svg viewBox="0 0 400 260" className="h-full w-full" aria-hidden="true">
      <rect x="54" y="44" width="292" height="172" rx="12" stroke={IVORY} strokeOpacity="0.22" fill={IVORY} fillOpacity="0.02" />
      <rect x="74" y="64" width="84" height="36" rx="8" stroke={CHAMPAGNE} strokeOpacity="0.45" fill={CHAMPAGNE} fillOpacity="0.08" />
      <rect x="172" y="64" width="84" height="36" rx="8" stroke={IVORY} strokeOpacity="0.2" fill="none" />
      <rect x="270" y="64" width="56" height="36" rx="8" stroke={IVORY} strokeOpacity="0.2" fill="none" />
      {[0, 1, 2].map((row) => {
        const y = 118 + row * 28;
        return (
          <g key={row}>
            <line x1="74" y1={y} x2="326" y2={y} stroke={IVORY} strokeOpacity="0.14" />
            <circle cx="88" cy={y + 14} r="5" fill={row === 0 ? CHAMPAGNE : MUTED} fillOpacity="0.7" />
            <line x1="106" y1={y + 14} x2="216" y2={y + 14} stroke={IVORY} strokeOpacity="0.42" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="256" y1={y + 14} x2="314" y2={y + 14} stroke={CHAMPAGNE} strokeOpacity="0.45" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        );
      })}
    </svg>
  );
}

const PATTERNS: Record<string, React.ComponentType> = {
  easytrip: EasyTripPattern,
  godavari: GodavariPattern,
  deepdetect: DeepDetectPattern,
  quiz: QuizPattern,
  student: StudentPattern,
  recommender: RecommenderPattern,
  devops: DevOpsPattern,
  experiments: ExperimentsPattern,
};

interface ProjectPreviewProps {
  seed: string;
  image?: string;
  title: string;
  className?: string;
}

export function ProjectPreview({ seed, image, title, className }: ProjectPreviewProps) {
  const Pattern = PATTERNS[seed] ?? RecommenderPattern;

  return (
    <div
      className={cn(
        'relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-xl border border-ivory/10 bg-indigo-900/60',
        className,
      )}
    >
      {image ? (
        <img src={image} alt={`${title} preview`} className="h-full w-full object-cover" loading="lazy" />
      ) : (
        <>
          <div className="grain absolute inset-0 opacity-60" aria-hidden="true" />
          <Pattern />
        </>
      )}
    </div>
  );
}
