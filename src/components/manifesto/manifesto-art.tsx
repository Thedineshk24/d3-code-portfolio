/* Flat, hand-built SVG props for the DINESH.md opener scene. */

export function MugMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <ellipse cx="30" cy="57" rx="20" ry="3" fill="#000" opacity="0.18" />
      <path d="M46 22c8 0 11 5 11 11s-4 11-12 11" fill="none" stroke="#e9dcc3" strokeWidth="5" strokeLinecap="round" />
      <path d="M12 14h36v34a8 8 0 0 1-8 8H20a8 8 0 0 1-8-8z" fill="#f1e6d1" />
      <path d="M12 14h36v34a8 8 0 0 1-8 8h-6c6 0 9-4 9-10V14z" fill="#e2d2b3" />
      <ellipse cx="30" cy="14" rx="18" ry="4" fill="#d9c7a4" />
      <ellipse cx="30" cy="14" rx="15" ry="2.6" fill="#5a3a26" />
      <text x="29" y="40" textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="12" fontWeight="700" fill="#ec4f24">
        {"{ }"}
      </text>
    </svg>
  );
}

const FROND_ANGLES = [-74, -52, -32, -14, 4, 22, 40, 58, 76];

function Frond({ angle, length, tone }: { angle: number; length: number; tone: number }) {
  const leaflets = [];
  const steps = 10;
  const light = tone % 2 === 0 ? "#78a84a" : "#6a9a3f";
  const dark = tone % 2 === 0 ? "#5c8a35" : "#4f7d2d";
  for (let i = 1; i <= steps; i += 1) {
    const t = i / steps;
    const y = -length * t;
    const bend = Math.sin(t * Math.PI * 0.9) * length * 0.1;
    const size = (1 - t) * 22 + 7;
    leaflets.push(
      <g key={i} transform={`translate(${bend} ${y})`}>
        <ellipse cx={-size * 0.55} cy={size * 0.08} rx={size * 0.6} ry={size * 0.2} transform={`rotate(-22 ${-size * 0.55} ${size * 0.08})`} fill={dark} />
        <ellipse cx={size * 0.55} cy={size * 0.08} rx={size * 0.6} ry={size * 0.2} transform={`rotate(22 ${size * 0.55} ${size * 0.08})`} fill={light} />
      </g>,
    );
  }
  return (
    <g transform={`rotate(${angle})`}>
      <path d={`M0 0 Q ${length * 0.1} ${-length * 0.5} 0 ${-length}`} stroke="#4d7a2f" strokeWidth="2.5" fill="none" />
      {leaflets}
    </g>
  );
}

export function PlantOnStool({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 300 520" aria-hidden="true">
      <ellipse cx="150" cy="508" rx="120" ry="10" fill="#000" opacity="0.12" />
      {/* stool */}
      <path d="M78 330 L120 505 M222 330 L180 505 M100 330 L200 505 M200 330 L100 505" stroke="#c99a5e" strokeWidth="18" strokeLinecap="round" />
      <path d="M100 330 L200 505" stroke="#b5864d" strokeWidth="18" strokeLinecap="round" />
      <rect x="40" y="300" width="220" height="36" rx="8" fill="#e2b779" />
      <rect x="40" y="326" width="220" height="10" rx="4" fill="#c99a5e" />
      {/* pot */}
      <path d="M95 210 h110 l-12 92 a10 10 0 0 1 -10 8 h-66 a10 10 0 0 1 -10 -8z" fill="#f29abd" />
      <path d="M160 210 h45 l-12 92 a10 10 0 0 1 -10 8 h-20 c6 0 9 -4 9 -10z" fill="#e47fa8" />
      <rect x="88" y="198" width="124" height="20" rx="6" fill="#f7b3cf" />
      {/* fern */}
      <g transform="translate(150 205)">
        {FROND_ANGLES.map((a, i) => (
          <Frond key={a} angle={a} length={140 + ((i * 37) % 70)} tone={i} />
        ))}
      </g>
    </svg>
  );
}

export function ArcLamp({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 220 640" aria-hidden="true">
      <ellipse cx="150" cy="628" rx="60" ry="8" fill="#000" opacity="0.15" />
      <path d="M150 620 V120 Q150 60 110 60" stroke="#e8562b" strokeWidth="8" fill="none" strokeLinecap="round" />
      <ellipse cx="150" cy="618" rx="44" ry="10" fill="#e8562b" />
      <ellipse cx="150" cy="614" rx="44" ry="10" fill="#f36d3f" />
      <g transform="translate(108 62) rotate(-35)">
        <path d="M-16 0 L16 0 L44 82 L-44 82 Z" fill="#f05a28" />
        <path d="M4 0 L16 0 L44 82 L18 82 Z" fill="#d9481c" />
        <ellipse cx="0" cy="82" rx="44" ry="9" fill="#ffe7b0" />
        <rect x="-8" y="-12" width="16" height="14" rx="4" fill="#e8562b" />
      </g>
    </svg>
  );
}

export function RubberDuck({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 320 300" aria-hidden="true">
      <ellipse cx="165" cy="285" rx="125" ry="12" fill="#000" opacity="0.14" />
      <path d="M40 190 Q40 110 130 120 L220 125 Q300 130 290 200 Q285 280 170 280 Q50 280 40 190z" fill="#ffd23f" />
      <path d="M175 280 Q285 280 290 200 Q292 170 280 152 Q290 240 175 262z" fill="#f2b81f" />
      <path d="M40 175 Q20 150 32 130 Q48 150 62 158z" fill="#ffd23f" />
      <circle cx="205" cy="92" r="66" fill="#ffd23f" />
      <path d="M250 50 Q290 100 240 150 Q270 100 250 50z" fill="#f2b81f" />
      <path d="M255 96 Q300 92 312 108 Q300 126 258 120z" fill="#f28a1f" />
      <path d="M258 112 Q296 116 308 112 Q296 126 258 120z" fill="#d9701a" />
      <circle cx="222" cy="78" r="9" fill="#201e1f" />
      <circle cx="225" cy="75" r="3" fill="#fff" />
      <path d="M110 180 Q160 150 200 190 Q160 220 110 180z" fill="#f2b81f" />
    </svg>
  );
}
