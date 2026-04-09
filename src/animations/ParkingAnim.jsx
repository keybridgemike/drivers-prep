import AnimationPlayer from './AnimationPlayer';
import { easeOutCubic, easeOutBounce, easeOutBack, easeOutElastic, subProgress, lerp, flash } from './helpers';

const W = 800, H = 450;

// ── Animated car with eyes and expressions ──
function FunCar({ x, y, color = '#4488ff', scale = 1, flip = false, mood = 'happy', wheelTurn = 0, bounce = 0 }) {
  const f = flip ? -1 : 1;
  const by = Math.sin(bounce * Math.PI * 2) * 3;
  return (
    <g transform={`translate(${x},${y + by}) scale(${f * scale},${scale})`}>
      {/* Body */}
      <rect x="-24" y="-10" width="48" height="17" rx="4" fill={color} />
      {/* Cabin */}
      <rect x="-10" y="-22" width="26" height="14" rx="5" fill={color} opacity="0.88" />
      {/* Windows */}
      <rect x="-6" y="-20" width="9" height="9" rx="2" fill="#88ccff" opacity="0.5" />
      <rect x="6" y="-20" width="9" height="9" rx="2" fill="#88ccff" opacity="0.5" />

      {/* Wheels */}
      <g transform={`translate(14, 7) rotate(${wheelTurn})`}>
        <circle r="5.5" fill="#222" /><circle r="2.5" fill="#555" />
      </g>
      <g transform={`translate(-14, 7) rotate(${wheelTurn})`}>
        <circle r="5.5" fill="#222" /><circle r="2.5" fill="#555" />
      </g>

      {/* Headlights / taillights */}
      <rect x="22" y="-6" width="3" height="4" rx="1" fill="#ffee88" />
      <rect x="-26" y="-5" width="3" height="3" rx="1" fill="#ff4444" opacity="0.7" />

      {/* Eyes */}
      <g>
        <circle cx="1" cy="-25" r="3.5" fill="#fff" />
        <circle cx="11" cy="-25" r="3.5" fill="#fff" />
        {mood === 'happy' && <>
          <circle cx="1.5" cy="-25" r="2" fill="#111" />
          <circle cx="11.5" cy="-25" r="2" fill="#111" />
          {/* Smile */}
          <path d="M-1,-18 Q6,-14 13,-18" fill="none" stroke="#111" strokeWidth="1" />
        </>}
        {mood === 'smug' && <>
          <circle cx="2" cy="-25" r="2" fill="#111" />
          <circle cx="12" cy="-25" r="2" fill="#111" />
          <line x1="-2" y1="-28" x2="4" y2="-27" stroke="#111" strokeWidth="1.2" />
          <line x1="15" y1="-28" x2="9" y2="-27" stroke="#111" strokeWidth="1.2" />
        </>}
        {mood === 'worried' && <>
          <circle cx="1" cy="-24" r="2" fill="#111" />
          <circle cx="11" cy="-24" r="2" fill="#111" />
          <line x1="-2" y1="-29" x2="4" y2="-27" stroke="#111" strokeWidth="1.2" />
          <line x1="15" y1="-29" x2="9" y2="-27" stroke="#111" strokeWidth="1.2" />
          <path d="M1,-18 Q6,-20 12,-18" fill="none" stroke="#111" strokeWidth="1" />
        </>}
        {mood === 'scared' && <>
          <circle cx="1" cy="-25" r="3" fill="#fff" />
          <circle cx="11" cy="-25" r="3" fill="#fff" />
          <circle cx="1" cy="-25" r="2" fill="#111" />
          <circle cx="11" cy="-25" r="2" fill="#111" />
          <circle cx="1" cy="-25" r="0.8" fill="#fff" />
          <circle cx="11" cy="-25" r="0.8" fill="#fff" />
          <ellipse cx="6" cy="-16" rx="4" ry="3" fill="#111" opacity="0.5" />
        </>}
        {mood === 'deflated' && <>
          <line x1="-1" y1="-25" x2="4" y2="-25" stroke="#111" strokeWidth="1.5" />
          <line x1="8" y1="-25" x2="14" y2="-25" stroke="#111" strokeWidth="1.5" />
        </>}
      </g>
    </g>
  );
}

// ── Backgrounds & props ──
function StreetScene({ y = 320 }) {
  return (
    <>
      {/* Sky gradient */}
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0f1524" />
          <stop offset="100%" stopColor="#1a2438" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width={W} height={y - 10} fill="url(#sky)" />

      {/* Buildings silhouette */}
      <rect x="20" y={y - 120} width="60" height="120" rx="2" fill="#151520" />
      <rect x="90" y={y - 80} width="50" height="80" rx="2" fill="#12121a" />
      <rect x="150" y={y - 150} width="70" height="150" rx="2" fill="#151520" />
      {[30, 50, 95, 115, 160, 180, 200, 165, 185, 205].map((bx, i) => (
        <rect key={i} x={bx} y={y - 140 + (i % 3) * 30 + 10} width="8" height="10" rx="1" fill="#ffee88" opacity="0.15" />
      ))}

      <rect x={W - 180} y={y - 100} width="55" height="100" rx="2" fill="#151520" />
      <rect x={W - 120} y={y - 140} width="70" height="140" rx="2" fill="#12121a" />
      <rect x={W - 45} y={y - 90} width="45" height="90" rx="2" fill="#151520" />

      {/* Road */}
      <rect x="0" y={y} width={W} height="130" fill="#333" />
      <line x1="0" y1={y + 45} x2={W} y2={y + 45} stroke="#ffcc00" strokeWidth="2" strokeDasharray="18,12" />

      {/* Sidewalk / curb */}
      <rect x="0" y={y - 8} width={W} height="8" fill="#666" rx="1" />
    </>
  );
}

function FireHydrantSVG({ x, y }) {
  return (
    <g transform={`translate(${x},${y})`}>
      <rect x="-5" y="-25" width="10" height="28" rx="2" fill="#cc0000" />
      <rect x="-8" y="-18" width="16" height="5" rx="1" fill="#cc0000" />
      <rect x="-12" y="-17" width="5" height="3" rx="1" fill="#cc0000" />
      <rect x="7" y="-17" width="5" height="3" rx="1" fill="#cc0000" />
      <circle cx="0" cy="-25" r="5" fill="#cc0000" stroke="#990000" strokeWidth="0.5" />
      <rect x="-3" y="-32" width="6" height="5" rx="1.5" fill="#cc0000" />
      <rect x="-10" y="2" width="20" height="4" rx="1" fill="#888" />
    </g>
  );
}

function FireTruckSVG({ x, y, opacity = 1 }) {
  return (
    <g transform={`translate(${x},${y})`} opacity={opacity}>
      <rect x="-40" y="-18" width="80" height="24" rx="3" fill="#cc0000" />
      <rect x="-48" y="-24" width="30" height="24" rx="3" fill="#cc0000" />
      <rect x="-44" y="-22" width="12" height="10" rx="2" fill="#88ccff" opacity="0.5" />
      {/* Lights */}
      <rect x="-35" y="-28" width="8" height="4" rx="1" fill="#ff0000" />
      <rect x="-25" y="-28" width="8" height="4" rx="1" fill="#fff" />
      <circle cx="28" cy="6" r="6" fill="#222" /><circle cx="28" cy="6" r="3" fill="#444" />
      <circle cx="-28" cy="6" r="6" fill="#222" /><circle cx="-28" cy="6" r="3" fill="#444" />
      <text x="10" y="-4" textAnchor="middle" fill="#fff" fontSize="8" fontWeight="bold" fontFamily="Arial">FIRE</text>
    </g>
  );
}

function HoseThruWindow({ x, y, carX, opacity = 1 }) {
  return (
    <g opacity={opacity}>
      <line x1={x} y1={y} x2={carX - 5} y2={y - 30} stroke="#ffcc00" strokeWidth="6" strokeLinecap="round" />
      <line x1={carX + 15} y1={y - 30} x2={carX + 60} y2={y - 45} stroke="#ffcc00" strokeWidth="6" strokeLinecap="round" />
    </g>
  );
}

function PoliceCar({ x, y, opacity = 1, p = 0 }) {
  const redOn = flash(p, 5);
  return (
    <g transform={`translate(${x},${y})`} opacity={opacity}>
      <rect x="-22" y="-9" width="44" height="15" rx="3" fill="#111" />
      <rect x="-8" y="-18" width="22" height="11" rx="4" fill="#222" />
      <circle cx="12" cy="6" r="5" fill="#222" /><circle cx="12" cy="6" r="2.5" fill="#444" />
      <circle cx="-12" cy="6" r="5" fill="#222" /><circle cx="-12" cy="6" r="2.5" fill="#444" />
      <rect x="-6" y="-22" width="8" height="4" rx="1" fill={redOn ? '#ff0000' : '#440000'} />
      <rect x="4" y="-22" width="8" height="4" rx="1" fill={redOn ? '#0044ff' : '#000044'} />
    </g>
  );
}

function Ticket({ x, y, opacity = 1 }) {
  return (
    <g transform={`translate(${x},${y})`} opacity={opacity}>
      <rect x="-16" y="-12" width="32" height="24" rx="2" fill="#fff" stroke="#111" strokeWidth="0.5" />
      <text x="0" y="0" textAnchor="middle" fill="#cc0000" fontSize="8" fontWeight="bold" fontFamily="Arial">TICKET</text>
      <text x="0" y="9" textAnchor="middle" fill="#111" fontSize="6">$200</text>
    </g>
  );
}

function HandicapSign({ x, y }) {
  return (
    <g transform={`translate(${x},${y})`}>
      <rect x="-1.5" y="-50" width="3" height="50" fill="#888" />
      <rect x="-12" y="-60" width="24" height="22" rx="2" fill="#003da5" stroke="#fff" strokeWidth="1" />
      <text x="0" y="-45" textAnchor="middle" fill="#fff" fontSize="14">♿</text>
    </g>
  );
}

// ── Hill helpers ──
function HillScene({ angle = 8, hasClurb = true, label = '' }) {
  const rad = (angle * Math.PI) / 180;
  return (
    <>
      <defs>
        <linearGradient id="hillsky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0f1524" />
          <stop offset="100%" stopColor="#1a2438" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width={W} height={H} fill="url(#hillsky)" />
      <g transform={`rotate(${-angle}, ${W / 2}, ${H / 2 + 50})`}>
        {!hasClurb && <rect x="-100" y={290} width={W + 200} height="15" fill="#2d5a1e" rx="1" />}
        <rect x="-100" y={hasClurb ? 298 : 303} width={W + 200} height="150" fill="#333" />
        {hasClurb && <rect x="-100" y={295} width={W + 200} height="5" fill="#888" />}
        <line x1="-100" y1={328} x2={W + 200} y2={328} stroke="#ffcc00" strokeWidth="2" strokeDasharray="16,10" />
      </g>
      {label && (
        <text x={650} y={100} fill="#888" fontFamily="Inter" fontSize="14" fontWeight="600">{label}</text>
      )}
    </>
  );
}

function buildFrames() {
  const frames = [];
  const roadY = 320;

  // ═══ TITLE ═══
  frames.push({
    duration: 3500,
    caption: "Our hero just wants to park. How hard can it be?",
    render: (p) => {
      return (
        <>
          <StreetScene y={roadY} />
          <text x={W / 2} y={lerp(-20, 120, easeOutCubic(subProgress(p, 0, 0.3)))} textAnchor="middle"
            fill="#fff" fontFamily="Inter,sans-serif" fontSize="32" fontWeight="800">
            Where NOT to Park
          </text>
          <text x={W / 2} y={lerp(500, 160, easeOutCubic(subProgress(p, 0.1, 0.4)))} textAnchor="middle"
            fill="#ff8888" fontFamily="Inter,sans-serif" fontSize="16" fontStyle="italic">
            A Tragedy in Five Acts
          </text>
          <FunCar x={lerp(-60, W / 2, easeOutCubic(subProgress(p, 0.3, 0.7)))} y={roadY + 25}
            color="#4488ff" mood="happy" bounce={p} />
        </>
      );
    }
  });

  // ═══ ACT 1: FIRE HYDRANT ═══
  frames.push({
    duration: 3000,
    caption: "Act 1: The Hydrant",
    render: (p) => {
      return (
        <>
          <StreetScene y={roadY} />
          <text x={W / 2} y={lerp(-20, 80, easeOutBounce(subProgress(p, 0, 0.3)))} textAnchor="middle"
            fill="#ff8888" fontFamily="Inter,sans-serif" fontSize="24" fontWeight="800">
            Act 1 — The Hydrant
          </text>
          <FireHydrantSVG x={400} y={roadY - 5} />
          <FunCar x={lerp(800, 400, easeOutCubic(subProgress(p, 0.2, 0.7)))} y={roadY + 25}
            color="#4488ff" mood="happy" bounce={p * 0.5} />
        </>
      );
    }
  });

  frames.push({
    duration: 3500,
    caption: '"This spot looks perfect!" Parks right next to the hydrant. Goes into the store...',
    render: (p) => {
      return (
        <>
          <StreetScene y={roadY} />
          <FireHydrantSVG x={400} y={roadY - 5} />
          <FunCar x={400} y={roadY + 25} color="#4488ff" mood="smug" />

          {/* Person walking away */}
          {p > 0.4 && (
            <g opacity={easeOutCubic(subProgress(p, 0.4, 0.6))} transform={`translate(${lerp(400, 300, subProgress(p, 0.4, 1))}, ${roadY - 15})`}>
              <circle r="4" fill="#4488ff" cy="-10" />
              <line x1="0" y1="-6" x2="0" y2="6" stroke="#4488ff" strokeWidth="2" />
              <line x1="0" y1="6" x2="-3" y2="14" stroke="#4488ff" strokeWidth="1.5" />
              <line x1="0" y1="6" x2="3" y2="14" stroke="#4488ff" strokeWidth="1.5" />
            </g>
          )}

          {/* 15 ft markers */}
          {p > 0.2 && (
            <g opacity={easeOutCubic(subProgress(p, 0.2, 0.4))}>
              <line x1="350" y1={roadY - 30} x2="350" y2={roadY - 5} stroke="#ff6666" strokeWidth="1" strokeDasharray="3,3" />
              <line x1="450" y1={roadY - 30} x2="450" y2={roadY - 5} stroke="#ff6666" strokeWidth="1" strokeDasharray="3,3" />
              <text x="400" y={roadY - 35} textAnchor="middle" fill="#ff6666" fontSize="10" fontFamily="Inter" fontWeight="600">
                ← 15 ft → NO PARKING
              </text>
            </g>
          )}
        </>
      );
    }
  });

  frames.push({
    duration: 5500,
    caption: "Fire truck arrives. Firefighters need the hydrant. The hose goes THROUGH the car windows. (This actually happens!)",
    render: (p) => {
      const truckX = lerp(900, 500, easeOutCubic(subProgress(p, 0, 0.35)));
      const hoseOp = easeOutCubic(subProgress(p, 0.45, 0.6));
      const scaredP = subProgress(p, 0.5, 0.6);

      return (
        <>
          <StreetScene y={roadY} />
          <FireHydrantSVG x={400} y={roadY - 5} />

          {/* Fire across the street */}
          <g opacity={easeOutCubic(subProgress(p, 0.05, 0.2))}>
            <text x={250} y={roadY - 100} fontSize="28">🔥</text>
            <text x={280} y={roadY - 120} fontSize="20">🔥</text>
            <text x={240} y={roadY - 130} fontSize="24">🔥</text>
          </g>

          <FunCar x={400} y={roadY + 25} color="#4488ff" mood={scaredP > 0 ? 'scared' : 'smug'} />
          <FireTruckSVG x={truckX} y={roadY + 70} opacity={easeOutCubic(subProgress(p, 0, 0.4))} />

          {/* Hose through windows */}
          <HoseThruWindow x={400} y={roadY} carX={380} opacity={hoseOp} />

          {p > 0.6 && (
            <g opacity={easeOutCubic(subProgress(p, 0.6, 0.75))}>
              <rect x={320} y={roadY - 75} width="160" height="36" rx="8" fill="rgba(0,0,0,0.8)" stroke="#ff4444" strokeWidth="1.5" />
              <text x={400} y={roadY - 57} textAnchor="middle" fill="#ff4444" fontFamily="Inter" fontSize="14" fontWeight="700">
                15 ft from a hydrant!
              </text>
            </g>
          )}
        </>
      );
    }
  });

  // ═══ ACT 2: THE INTERSECTION ═══
  frames.push({
    duration: 5000,
    caption: "Act 2: Parks at the corner. Another car can't see around it — near collision! 20 feet from an intersection.",
    render: (p) => {
      const carX = lerp(800, 440, easeOutCubic(subProgress(p, 0, 0.25)));
      const turningCarY = lerp(-30, roadY + 25, easeOutCubic(subProgress(p, 0.35, 0.6)));

      return (
        <>
          <StreetScene y={roadY} />
          {/* Intersection */}
          <rect x={W / 2 - 40} y={roadY - 8} width="80" height={138} fill="#3a3a3a" />

          <text x={W / 2} y={60} textAnchor="middle" fill="#ff8888" fontFamily="Inter" fontSize="20" fontWeight="700"
            opacity={easeOutCubic(subProgress(p, 0, 0.15))}>
            Act 2 — The Intersection
          </text>

          <FunCar x={carX} y={roadY + 25} color="#4488ff" mood={p > 0.55 ? 'scared' : 'smug'} />

          {/* Car trying to turn — can't see */}
          {p > 0.35 && (
            <>
              <FunCar x={W / 2} y={turningCarY} color="#ff8844" mood="scared" flip />
              {p > 0.55 && (
                <text x={W / 2 + 60} y={turningCarY - 15} fill="#ff4444" fontSize="11" fontFamily="Inter" fontWeight="bold"
                  opacity={easeOutCubic(subProgress(p, 0.55, 0.65))}>
                  CAN'T SEE!
                </text>
              )}
            </>
          )}

          {p > 0.7 && (
            <g opacity={easeOutCubic(subProgress(p, 0.7, 0.85))}>
              <rect x={300} y={roadY - 70} width="200" height="36" rx="8" fill="rgba(0,0,0,0.8)" stroke="#ff4444" strokeWidth="1.5" />
              <text x={400} y={roadY - 52} textAnchor="middle" fill="#ff4444" fontFamily="Inter" fontSize="14" fontWeight="700">
                20 ft from an intersection!
              </text>
            </g>
          )}
        </>
      );
    }
  });

  // ═══ ACT 3: RAILROAD ═══
  frames.push({
    duration: 5500,
    caption: "Act 3: Parks near railroad tracks. Relaxing music... then — TRAIN! 50 feet from railroad tracks.",
    render: (p) => {
      // Train tracks
      const trackX = 350;

      // Car parks, chilling
      const trainP = subProgress(p, 0.4, 0.7);
      const trainX = lerp(-200, 900, easeOutCubic(trainP));

      return (
        <>
          <StreetScene y={roadY} />
          {/* Railroad tracks */}
          <rect x={trackX - 3} y={roadY - 8} width="6" height="130" fill="#888" />
          <rect x={trackX + 10} y={roadY - 8} width="6" height="130" fill="#888" />
          {[0, 1, 2, 3, 4, 5].map(i => (
            <rect key={i} x={trackX - 8} y={roadY + 10 + i * 20} width="26" height="4" fill="#654321" />
          ))}

          <text x={W / 2} y={60} textAnchor="middle" fill="#ff8888" fontFamily="Inter" fontSize="20" fontWeight="700"
            opacity={easeOutCubic(subProgress(p, 0, 0.1))}>
            Act 3 — The Railroad
          </text>

          {/* Musical notes when chilling */}
          {p < 0.4 && (
            <g opacity={0.5}>
              <text x={420} y={roadY - 30} fontSize="16" fill="#88ccff">♪</text>
              <text x={440} y={roadY - 45} fontSize="14" fill="#88ccff">♫</text>
            </g>
          )}

          <FunCar x={380} y={roadY + 25} color="#4488ff"
            mood={trainP > 0 && trainP < 0.5 ? 'scared' : trainP >= 0.5 ? 'scared' : 'happy'} />

          {/* TRAIN */}
          {trainP > 0 && (
            <g>
              <rect x={trainX - 100} y={roadY - 15} width="250" height="30" rx="3" fill="#555" />
              <rect x={trainX - 110} y={roadY - 22} width="50" height="35" rx="3" fill="#666" />
              <text x={trainX - 85} y={roadY + 5} fill="#ffcc00" fontSize="12" fontWeight="bold">🚂</text>
              <rect x={trainX + 50} y={roadY - 10} width="60" height="24" rx="2" fill="#555" />
              <rect x={trainX + 120} y={roadY - 10} width="60" height="24" rx="2" fill="#555" />
            </g>
          )}

          {/* HORN text */}
          {trainP > 0 && trainP < 0.4 && (
            <text x={trainX - 70} y={roadY - 35} fill="#ffcc00" fontSize="20" fontWeight="bold" fontFamily="Inter"
              opacity={flash(p, 6)}>
              HOOOOONK!!! 🔊
            </text>
          )}

          {p > 0.75 && (
            <g opacity={easeOutCubic(subProgress(p, 0.75, 0.9))}>
              <rect x={300} y={roadY - 70} width="200" height="36" rx="8" fill="rgba(0,0,0,0.8)" stroke="#ff4444" strokeWidth="1.5" />
              <text x={400} y={roadY - 52} textAnchor="middle" fill="#ff4444" fontFamily="Inter" fontSize="14" fontWeight="700">
                50 ft from railroad tracks!
              </text>
            </g>
          )}
        </>
      );
    }
  });

  // ═══ ACT 4: THE HILLS ═══
  frames.push({
    duration: 3000,
    caption: "Act 4: Hill Parking — This is the teaching moment. Which way do you turn your wheels?",
    render: (p) => (
      <>
        <HillScene angle={8} label="⬆ UPHILL" />
        <text x={W / 2} y={lerp(-20, 100, easeOutBounce(subProgress(p, 0, 0.3)))} textAnchor="middle"
          fill="#ff8888" fontFamily="Inter" fontSize="24" fontWeight="800">
          Act 4 — The Hills
        </text>
        <FunCar x={W / 2} y={280} color="#4488ff" mood="worried" />
        <text x={W / 2} y={250} textAnchor="middle" fill="#aaa" fontFamily="Inter" fontSize="13"
          opacity={easeOutCubic(subProgress(p, 0.4, 0.6))}>
          Which way do the wheels go? 🤔
        </text>
      </>
    )
  });

  // Downhill with curb
  frames.push({
    duration: 5000,
    caption: "DOWNHILL + curb: Turn wheels TOWARD the curb (right). The curb catches the car if it rolls!",
    render: (p) => {
      const correctP = subProgress(p, 0.1, 0.5);
      const wrongP = subProgress(p, 0.55, 0.95);

      return (
        <>
          <HillScene angle={8} hasClurb label="⬇ DOWNHILL" />

          {/* Correct: wheels right */}
          {wrongP === 0 && (
            <>
              <FunCar x={W / 2 - 100} y={292} color="#44cc88" mood="happy" wheelTurn={25} />
              <g opacity={easeOutCubic(correctP)}>
                <text x={W / 2 - 100} y={255} textAnchor="middle" fill="#44cc88" fontFamily="Inter" fontSize="12" fontWeight="bold">
                  Wheels RIGHT → curb catches it ✓
                </text>
                {/* Arrow showing wheel direction */}
                <path d={`M${W / 2 - 80},${285} L${W / 2 - 65},${280}`} stroke="#44cc88" strokeWidth="2" markerEnd="url(#arrowhead)" />
              </g>
            </>
          )}

          {/* Wrong: wheels left — car rolls */}
          {wrongP > 0 && (
            <>
              <FunCar x={lerp(W / 2 + 100, W / 2 + 250, easeOutCubic(wrongP))}
                y={lerp(292, 310, wrongP)}
                color="#ff6644" mood="scared" wheelTurn={-25} />
              <text x={W / 2 + 100} y={255} textAnchor="middle" fill="#ff4444" fontFamily="Inter" fontSize="12" fontWeight="bold"
                opacity={easeOutCubic(subProgress(wrongP, 0, 0.3))}>
                Wrong way → rolls into traffic! 😱
              </text>
            </>
          )}

          <g opacity={easeOutCubic(subProgress(p, 0.85, 1))}>
            <rect x={250} y={150} width="300" height="36" rx="8" fill="rgba(0,0,0,0.85)" stroke="#44cc88" strokeWidth="1.5" />
            <text x={400} y={172} textAnchor="middle" fill="#44cc88" fontFamily="Inter" fontSize="14" fontWeight="700">
              Downhill = wheels Down (toward curb)
            </text>
          </g>
        </>
      );
    }
  });

  // Uphill with curb
  frames.push({
    duration: 5000,
    caption: "UPHILL + curb: Turn wheels AWAY from the curb (left). If it rolls back, the curb catches it!",
    render: (p) => {
      const correctP = subProgress(p, 0.1, 0.5);
      const wrongP = subProgress(p, 0.55, 0.95);

      return (
        <>
          <HillScene angle={-8} hasClurb label="⬆ UPHILL" />

          {wrongP === 0 && (
            <>
              <FunCar x={W / 2 - 100} y={292} color="#44cc88" mood="happy" wheelTurn={-25} />
              <g opacity={easeOutCubic(correctP)}>
                <text x={W / 2 - 100} y={255} textAnchor="middle" fill="#44cc88" fontFamily="Inter" fontSize="12" fontWeight="bold">
                  Wheels LEFT (away from curb) → curb catches it ✓
                </text>
              </g>
            </>
          )}

          {wrongP > 0 && (
            <>
              <FunCar x={lerp(W / 2 + 100, W / 2 - 50, easeOutCubic(wrongP))}
                y={lerp(292, 310, wrongP)}
                color="#ff6644" mood="scared" wheelTurn={25} flip />
              <text x={W / 2 + 100} y={255} textAnchor="middle" fill="#ff4444" fontFamily="Inter" fontSize="12" fontWeight="bold"
                opacity={easeOutCubic(subProgress(wrongP, 0, 0.3))}>
                Wrong! Rolls into traffic! 😬
              </text>
            </>
          )}

          <g opacity={easeOutCubic(subProgress(p, 0.85, 1))}>
            <rect x={250} y={150} width="300" height="36" rx="8" fill="rgba(0,0,0,0.85)" stroke="#44cc88" strokeWidth="1.5" />
            <text x={400} y={172} textAnchor="middle" fill="#44cc88" fontFamily="Inter" fontSize="14" fontWeight="700">
              Uphill = wheels Up (away from curb)
            </text>
          </g>
        </>
      );
    }
  });

  // No curb
  frames.push({
    duration: 4500,
    caption: "NO CURB (any hill): Always turn wheels RIGHT toward the shoulder. Car rolls off the road, not into traffic.",
    render: (p) => {
      const wrongP = subProgress(p, 0.5, 0.9);

      return (
        <>
          <HillScene angle={8} hasClurb={false} label="NO CURB" />

          {wrongP === 0 && (
            <>
              <FunCar x={W / 2} y={290} color="#44cc88" mood="happy" wheelTurn={25} />
              <text x={W / 2} y={255} textAnchor="middle" fill="#44cc88" fontFamily="Inter" fontSize="12" fontWeight="bold"
                opacity={easeOutCubic(subProgress(p, 0.15, 0.35))}>
                Wheels RIGHT → rolls off road into shoulder ✓
              </text>
            </>
          )}

          {wrongP > 0 && (
            <>
              <FunCar x={lerp(W / 2, W / 2 + 200, easeOutCubic(wrongP))}
                y={lerp(290, 320, wrongP)}
                color="#ff6644" mood="scared" wheelTurn={-25} />
              <text x={W / 2} y={255} textAnchor="middle" fill="#ff4444" fontFamily="Inter" fontSize="12" fontWeight="bold">
                Wrong = rolls into traffic! 😱
              </text>
            </>
          )}

          <g opacity={easeOutCubic(subProgress(p, 0.85, 1))}>
            <rect x={220} y={150} width="360" height="36" rx="8" fill="rgba(0,0,0,0.85)" stroke="#ffcc00" strokeWidth="1.5" />
            <text x={400} y={172} textAnchor="middle" fill="#ffcc00" fontFamily="Inter" fontSize="14" fontWeight="700">
              No curb? Always Right (toward shoulder)
            </text>
          </g>
        </>
      );
    }
  });

  // ═══ ACT 5: HANDICAPPED SPOT ═══
  frames.push({
    duration: 6000,
    caption: "Act 5: Zooms into a handicapped spot. No placard. Police arrive. $500 fine. Car literally deflates. Just don't.",
    render: (p) => {
      const carX = lerp(800, 350, easeOutCubic(subProgress(p, 0, 0.2)));
      const strutP = subProgress(p, 0.2, 0.35);
      const policeP = subProgress(p, 0.4, 0.6);
      const fineP = subProgress(p, 0.6, 0.75);
      const deflateP = subProgress(p, 0.75, 0.9);

      const carScale = deflateP > 0 ? lerp(1, 0.5, easeOutCubic(deflateP)) : 1;
      const carY = deflateP > 0 ? lerp(roadY + 25, roadY + 35, deflateP) : roadY + 25;

      return (
        <>
          <StreetScene y={roadY} />

          <text x={W / 2} y={60} textAnchor="middle" fill="#ff8888" fontFamily="Inter" fontSize="20" fontWeight="700"
            opacity={easeOutCubic(subProgress(p, 0, 0.1))}>
            Act 5 — The Handicapped Spot
          </text>

          {/* Handicap marking on ground */}
          <rect x={310} y={roadY} width="80" height="4" fill="#003da5" />
          <circle cx={350} cy={roadY + 30} r="14" fill="#003da5" />
          <text x={350} y={roadY + 35} textAnchor="middle" fill="#fff" fontSize="16">♿</text>
          <HandicapSign x={315} y={roadY - 5} />

          {/* Car */}
          <FunCar x={carX} y={carY}
            color="#4488ff"
            mood={policeP > 0 ? (deflateP > 0 ? 'deflated' : 'scared') : (strutP > 0 ? 'smug' : 'happy')}
            scale={carScale}
            bounce={strutP > 0 && policeP === 0 ? strutP * 2 : 0}
          />

          {/* Strut text */}
          {strutP > 0 && policeP === 0 && (
            <text x={carX} y={roadY - 10} textAnchor="middle" fill="#4488ff" fontSize="10" fontFamily="Inter"
              opacity={easeOutCubic(strutP)}>
              "Nobody will notice..." 😎
            </text>
          )}

          {/* Police car */}
          <PoliceCar x={lerp(900, 550, easeOutCubic(policeP))} y={roadY + 70}
            opacity={policeP > 0 ? 1 : 0} p={p} />

          {/* $500 FINE */}
          {fineP > 0 && (
            <g opacity={easeOutBounce(fineP)}>
              <rect x={280} y={roadY - 100} width="240" height="60" rx="12" fill="rgba(0,0,0,0.9)" stroke="#ff4444" strokeWidth="2" />
              <text x={400} y={roadY - 72} textAnchor="middle" fill="#ff4444" fontFamily="Inter" fontSize="28" fontWeight="800">
                $500 FINE! 💸
              </text>
            </g>
          )}

          {deflateP > 0 && (
            <text x={carX} y={roadY} textAnchor="middle" fill="#888" fontSize="11" fontFamily="Inter"
              opacity={easeOutCubic(deflateP)}>
              *sad deflating noises*
            </text>
          )}
        </>
      );
    }
  });

  // ═══ EPILOGUE ═══
  frames.push({
    duration: 6000,
    caption: "Finally parked legally. Hydrant: 15 ft. Intersection: 20 ft. Railroad: 50 ft. Uphill: wheels away. Downhill: wheels toward. No curb: wheels right.",
    render: (p) => {
      const rules = [
        { icon: '🚒', text: '15 ft from fire hydrant', color: '#ff4444' },
        { icon: '🔀', text: '20 ft from intersection', color: '#ff8844' },
        { icon: '🚂', text: '50 ft from railroad tracks', color: '#ffcc00' },
        { icon: '⬇', text: 'Downhill: wheels toward curb', color: '#44cc88' },
        { icon: '⬆', text: 'Uphill: wheels away from curb', color: '#44cc88' },
        { icon: '🏔', text: 'No curb: wheels right', color: '#44cc88' },
        { icon: '♿', text: 'Handicapped: up to $500 fine', color: '#818cf8' },
      ];

      return (
        <>
          <StreetScene y={roadY} />

          {/* Car parked legally, looking nervous */}
          <FunCar x={200} y={roadY + 25} color="#4488ff"
            mood={p > 0.3 ? 'happy' : 'worried'} />

          {p < 0.25 && (
            <text x={200} y={roadY - 10} textAnchor="middle" fill="#aaa" fontSize="11" fontFamily="Inter"
              opacity={easeOutCubic(subProgress(p, 0.05, 0.15))}>
              "Is this... OK?" 😰
            </text>
          )}
          {p > 0.25 && p < 0.4 && (
            <text x={200} y={roadY - 10} textAnchor="middle" fill="#44cc88" fontSize="12" fontFamily="Inter" fontWeight="bold"
              opacity={easeOutCubic(subProgress(p, 0.25, 0.35))}>
              Yes. You finally did it. ✅
            </text>
          )}

          {/* Recap rules */}
          {rules.map((rule, i) => {
            const rp = easeOutCubic(subProgress(p, 0.3 + i * 0.05, 0.45 + i * 0.05));
            return (
              <g key={i} opacity={rp} transform={`translate(${lerp(W + 50, 0, rp)}, 0)`}>
                <rect x={420} y={85 + i * 34} width="340" height="28" rx="6"
                  fill="rgba(0,0,0,0.6)" stroke={rule.color} strokeWidth="1" />
                <text x={440} y={103 + i * 34} fill="#fff" fontSize="14">{rule.icon}</text>
                <text x={460} y={104 + i * 34} fill="#ddd" fontFamily="Inter" fontSize="12" fontWeight="500">{rule.text}</text>
              </g>
            );
          })}
        </>
      );
    }
  });

  return frames;
}

export default function ParkingAnim() {
  return (
    <AnimationPlayer
      title='🅿️ "Where NOT to Park — A Tragedy in Five Acts"'
      frames={buildFrames()}
      width={W}
      height={H}
    />
  );
}
