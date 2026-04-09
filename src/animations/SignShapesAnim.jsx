import AnimationPlayer from './AnimationPlayer';
import { easeOutBounce, easeOutBack, easeOutCubic, subProgress, lerp, stagger } from './helpers';

const W = 800, H = 450;

// Sign drawing helpers
function StopSignSVG({ x, y, scale = 1, opacity = 1 }) {
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`} opacity={opacity}>
      <polygon points="0,-42 30,-30 42,0 30,30 0,42 -30,30 -42,0 -30,-30"
        fill="#cc0000" stroke="#fff" strokeWidth="3" />
      <text y="8" textAnchor="middle" fill="#fff" fontFamily="Arial Black,sans-serif" fontSize="22" fontWeight="900">STOP</text>
    </g>
  );
}

function YieldSignSVG({ x, y, scale = 1, opacity = 1 }) {
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`} opacity={opacity}>
      <polygon points="0,-40 38,32 -38,32" fill="#fff" stroke="#cc0000" strokeWidth="4" />
      <text y="18" textAnchor="middle" fill="#cc0000" fontFamily="Arial Black,sans-serif" fontSize="14" fontWeight="900">YIELD</text>
    </g>
  );
}

function DiamondSignSVG({ x, y, scale = 1, opacity = 1, text = '⚠' }) {
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`} opacity={opacity}>
      <rect x="-30" y="-30" width="60" height="60" rx="3" transform="rotate(45)" fill="#ffcc00" stroke="#111" strokeWidth="2" />
      <text y="8" textAnchor="middle" fill="#111" fontFamily="Arial Black,sans-serif" fontSize="24">{text}</text>
    </g>
  );
}

function RectSignSVG({ x, y, scale = 1, opacity = 1 }) {
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`} opacity={opacity}>
      <rect x="-22" y="-32" width="44" height="64" rx="3" fill="#fff" stroke="#111" strokeWidth="2" />
      <text y="-10" textAnchor="middle" fill="#111" fontFamily="Arial,sans-serif" fontSize="8" fontWeight="700">SPEED</text>
      <text y="0" textAnchor="middle" fill="#111" fontFamily="Arial,sans-serif" fontSize="8" fontWeight="700">LIMIT</text>
      <text y="22" textAnchor="middle" fill="#111" fontFamily="Arial Black,sans-serif" fontSize="24" fontWeight="900">35</text>
    </g>
  );
}

function GuideSignSVG({ x, y, scale = 1, opacity = 1 }) {
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`} opacity={opacity}>
      <rect x="-55" y="-20" width="110" height="40" rx="3" fill="#006b3f" stroke="#fff" strokeWidth="2" />
      <text y="-2" x="-10" textAnchor="middle" fill="#fff" fontFamily="Arial,sans-serif" fontSize="12" fontWeight="700">Richmond</text>
      <text y="14" x="-10" textAnchor="middle" fill="#fff" fontFamily="Arial,sans-serif" fontSize="10">42 mi →</text>
    </g>
  );
}

function PentagonSignSVG({ x, y, scale = 1, opacity = 1 }) {
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`} opacity={opacity}>
      <polygon points="0,-36 38,-12 24,32 -24,32 -38,-12" fill="#c8e632" stroke="#111" strokeWidth="2" />
      <text y="-6" textAnchor="middle" fill="#111" fontFamily="Arial,sans-serif" fontSize="10" fontWeight="700">SCHOOL</text>
      <text y="10" textAnchor="middle" fill="#111" fontSize="16">🚶</text>
    </g>
  );
}

function CircleSignSVG({ x, y, scale = 1, opacity = 1 }) {
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`} opacity={opacity}>
      <circle r="34" fill="#ffcc00" stroke="#111" strokeWidth="2" />
      <text y="4" textAnchor="middle" fill="#111" fontFamily="Arial Black,sans-serif" fontSize="24" fontWeight="900">RR</text>
    </g>
  );
}

function CrossbuckSVG({ x, y, scale = 1, opacity = 1 }) {
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`} opacity={opacity}>
      <line x1="-35" y1="-25" x2="35" y2="25" stroke="#fff" strokeWidth="10" />
      <line x1="35" y1="-25" x2="-35" y2="25" stroke="#fff" strokeWidth="10" />
      <line x1="-35" y1="-25" x2="35" y2="25" stroke="#222" strokeWidth="6" />
      <line x1="35" y1="-25" x2="-35" y2="25" stroke="#222" strokeWidth="6" />
    </g>
  );
}

// Little car
function MiniCar({ x, y, color = '#4488ff', scale = 1 }) {
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <rect x="-18" y="-8" width="36" height="14" rx="3" fill={color} />
      <rect x="-8" y="-15" width="20" height="9" rx="4" fill={color} opacity="0.85" />
      <circle cx="10" cy="6" r="4" fill="#222" /><circle cx="10" cy="6" r="2" fill="#444" />
      <circle cx="-10" cy="6" r="4" fill="#222" /><circle cx="-10" cy="6" r="2" fill="#444" />
      <rect x="16" y="-4" width="3" height="3" rx="1" fill="#ffee88" />
    </g>
  );
}

// Road surface
function Road({ y = 340 }) {
  return (
    <>
      <rect x="0" y={y} width={W} height={110} fill="#333" />
      <line x1="0" y1={y + 55} x2={W} y2={y + 55} stroke="#ffcc00" strokeWidth="2" strokeDasharray="20,14" />
      <rect x="0" y={y - 6} width={W} height="6" fill="#666" />
    </>
  );
}

// Text callout box
function Callout({ x, y, text, opacity = 1, color = '#818cf8' }) {
  return (
    <g opacity={opacity}>
      <rect x={x - 100} y={y - 16} width="200" height="32" rx="8" fill="rgba(0,0,0,0.7)" stroke={color} strokeWidth="1.5" />
      <text x={x} y={y + 5} textAnchor="middle" fill="#fff" fontFamily="Inter,sans-serif" fontSize="14" fontWeight="600">{text}</text>
    </g>
  );
}

const signs = [
  { name: 'Octagon', label: '8 sides = STOP', Sign: StopSignSVG },
  { name: 'Triangle', label: 'Upside-down triangle = YIELD', Sign: YieldSignSVG },
  { name: 'Diamond', label: 'Diamond = WARNING', Sign: DiamondSignSVG },
  { name: 'Rectangle', label: 'Tall rectangle = the LAW', Sign: RectSignSVG },
  { name: 'Guide', label: 'Wide rectangle = helpful info', Sign: GuideSignSVG },
  { name: 'Pentagon', label: '5 sides = SCHOOL ZONE', Sign: PentagonSignSVG },
  { name: 'Circle', label: 'Round = RAILROAD ahead', Sign: CircleSignSVG },
  { name: 'Crossbuck', label: 'X = AT the railroad crossing', Sign: CrossbuckSVG },
];

function buildFrames() {
  const frames = [];

  // Frame 0: Title card
  frames.push({
    duration: 3000,
    caption: 'Road signs have specific shapes — and each shape tells you what to do BEFORE you can read the words.',
    render: (p) => {
      const titleY = lerp(-30, 120, easeOutCubic(subProgress(p, 0, 0.3)));
      const subY = lerp(500, 170, easeOutCubic(subProgress(p, 0.15, 0.45)));
      return (
        <>
          <Road />
          <text x={W / 2} y={titleY} textAnchor="middle" fill="#fff" fontFamily="Inter,sans-serif" fontSize="36" fontWeight="800">
            Shape Up
          </text>
          <text x={W / 2} y={subY} textAnchor="middle" fill="#a0a0c0" fontFamily="Inter,sans-serif" fontSize="16">
            What Road Signs Are Telling You
          </text>
          {/* Signs growing from ground */}
          {signs.map((s, i) => {
            const sp = subProgress(p, 0.3 + i * 0.07, 0.5 + i * 0.07);
            const signScale = easeOutBack(sp);
            const sx = 80 + i * 90;
            return <s.Sign key={i} x={sx} y={lerp(390, 290, signScale)} scale={signScale * 0.5} opacity={signScale} />;
          })}
        </>
      );
    }
  });

  // One frame per sign
  signs.forEach((sign, idx) => {
    frames.push({
      duration: 4000,
      caption: sign.label,
      render: (p) => {
        const enterP = easeOutBounce(subProgress(p, 0, 0.3));
        const signScale = lerp(0, 1.2, enterP);
        const signY = lerp(-80, 180, enterP);

        // Car drives in for some signs
        const carX = lerp(-50, idx % 2 === 0 ? 600 : 650, easeOutCubic(subProgress(p, 0.3, 0.8)));

        // Callout appears
        const calloutOp = easeOutCubic(subProgress(p, 0.35, 0.5));

        // Previously shown signs in background
        return (
          <>
            <Road />

            {/* Background signs (small, dimmed) */}
            {signs.slice(0, idx).map((s, i) => (
              <s.Sign key={i} x={60 + i * 85} y={300} scale={0.35} opacity={0.25} />
            ))}

            {/* Current sign — big, centered */}
            <sign.Sign x={W / 2} y={signY} scale={signScale} opacity={Math.min(enterP * 2, 1)} />

            {/* Callout */}
            <Callout x={W / 2} y={280} text={sign.label} opacity={calloutOp} />

            {/* Car */}
            {(idx === 0 || idx === 2 || idx === 5) && (
              <MiniCar x={carX} y={380} />
            )}

            {/* Stop line for stop sign */}
            {idx === 0 && p > 0.5 && (
              <>
                <rect x={520} y={350} width="4" height="40" fill="#fff" opacity={easeOutCubic(subProgress(p, 0.5, 0.6))} />
                <MiniCar x={lerp(750, 490, easeOutCubic(subProgress(p, 0.3, 0.7)))} y={375} />
              </>
            )}

            {/* Train for crossbuck */}
            {idx === 7 && (
              <g opacity={easeOutCubic(subProgress(p, 0.5, 0.7))}>
                <rect x={lerp(900, 200, easeOutCubic(subProgress(p, 0.5, 1)))} y={350} width="200" height="30" rx="4" fill="#555" />
                <rect x={lerp(900, 200, easeOutCubic(subProgress(p, 0.5, 1)))} y={345} width="60" height="35" rx="3" fill="#666" />
                <text x={lerp(900, 260, easeOutCubic(subProgress(p, 0.5, 1)))} y={370} fill="#ffcc00" fontFamily="Inter" fontSize="10" fontWeight="bold">🚂 TRAIN</text>
              </g>
            )}
          </>
        );
      }
    });
  });

  // Final frame: all signs in their slots
  frames.push({
    duration: 5000,
    caption: 'Shape tells you what to do BEFORE you can even read the words. Learn the shapes — you\'ll spot them instantly on the road.',
    render: (p) => {
      return (
        <>
          <Road />
          <text x={W / 2} y={50} textAnchor="middle" fill="#c084fc" fontFamily="Inter,sans-serif" fontSize="18" fontWeight="700"
            opacity={easeOutCubic(subProgress(p, 0, 0.2))}>
            Know Your Shapes
          </text>

          {/* All signs in a row with labels */}
          {signs.map((s, i) => {
            const sp = stagger(subProgress(p, 0.05, 0.6), i, signs.length, 0.4);
            const scale = easeOutBack(sp);
            const sx = 60 + i * 90;
            return (
              <g key={i}>
                {/* Shape silhouette slot */}
                <rect x={sx - 38} y={80} width="76" height="76" rx="8"
                  fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
                <s.Sign x={sx} y={120} scale={scale * 0.7} opacity={scale} />
                <text x={sx} y={178} textAnchor="middle" fill="#aaa" fontFamily="Inter,sans-serif" fontSize="9"
                  opacity={easeOutCubic(subProgress(p, 0.3 + i * 0.05, 0.5 + i * 0.05))}>
                  {s.name}
                </text>
              </g>
            );
          })}

          {/* Cars driving on road */}
          <MiniCar x={lerp(-40, 850, subProgress(p, 0.4, 1))} y={375} color="#44cc88" />
          <MiniCar x={lerp(850, -40, subProgress(p, 0.5, 1))} y={395} color="#ff8844" scale={-1} />
        </>
      );
    }
  });

  return frames;
}

export default function SignShapesAnim() {
  return (
    <AnimationPlayer
      title='🪧 "Shape Up — What Road Signs Are Telling You"'
      frames={buildFrames()}
      width={W}
      height={H}
    />
  );
}
