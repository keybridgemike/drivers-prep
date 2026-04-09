import AnimationPlayer from './AnimationPlayer';
import { easeOutCubic, easeOutBack, subProgress, lerp, flash } from './helpers';

const W = 800, H = 450;

// ── Intersection background ──
function Intersection() {
  return (
    <>
      {/* Grass / background */}
      <rect x="0" y="0" width={W} height={H} fill="#1a2a12" />

      {/* Horizontal road */}
      <rect x="0" y={H / 2 - 40} width={W} height="80" fill="#3a3a3a" />
      <line x1="0" y1={H / 2} x2={280} y2={H / 2} stroke="#ffcc00" strokeWidth="2" strokeDasharray="14,10" />
      <line x1="520" y1={H / 2} x2={W} y2={H / 2} stroke="#ffcc00" strokeWidth="2" strokeDasharray="14,10" />

      {/* Vertical road */}
      <rect x={W / 2 - 40} y="0" width="80" height={H} fill="#3a3a3a" />
      <line x1={W / 2} y1="0" x2={W / 2} y2={140} stroke="#ffcc00" strokeWidth="2" strokeDasharray="14,10" />
      <line x1={W / 2} y1={310} x2={W / 2} y2={H} stroke="#ffcc00" strokeWidth="2" strokeDasharray="14,10" />

      {/* Intersection box */}
      <rect x={W / 2 - 40} y={H / 2 - 40} width="80" height="80" fill="#3a3a3a" />

      {/* Crosswalk lines */}
      {[0, 1, 2, 3].map(i => (
        <rect key={`cw-${i}`} x={W / 2 - 42} y={H / 2 - 38 + i * 20} width="4" height="14" fill="#fff" opacity="0.4" />
      ))}
      {[0, 1, 2, 3].map(i => (
        <rect key={`ce-${i}`} x={W / 2 + 38} y={H / 2 - 38 + i * 20} width="4" height="14" fill="#fff" opacity="0.4" />
      ))}

      {/* Stop lines */}
      <rect x={W / 2 - 40} y={H / 2 + 44} width="35" height="3" fill="#fff" opacity="0.6" />
    </>
  );
}

// ── Traffic light ──
function TrafficLightSVG({ x, y, red = false, yellow = false, green = false, redArrow = false, greenArrow = false, yellowArrow = false, scale = 1 }) {
  const hasArrows = redArrow || greenArrow || yellowArrow;
  const lh = hasArrows ? 110 : 80;
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      {/* Pole */}
      <rect x="-2" y={0} width="4" height="40" fill="#555" />
      {/* Housing */}
      <rect x="-14" y={-lh} width="28" height={lh} rx="4" fill="#1a1a1a" stroke="#333" strokeWidth="1" />
      {/* Red */}
      <circle cx="0" cy={-lh + 16} r="8"
        fill={red ? '#ff0000' : '#330000'}
        style={red ? { filter: 'drop-shadow(0 0 8px rgba(255,0,0,0.7))' } : {}} />
      {/* Yellow */}
      <circle cx="0" cy={-lh + 36} r="8"
        fill={yellow ? '#ffcc00' : '#332800'}
        style={yellow ? { filter: 'drop-shadow(0 0 8px rgba(255,200,0,0.7))' } : {}} />
      {/* Green */}
      <circle cx="0" cy={-lh + 56} r="8"
        fill={green ? '#00dd00' : '#003300'}
        style={green ? { filter: 'drop-shadow(0 0 8px rgba(0,220,0,0.7))' } : {}} />
      {/* Arrows */}
      {hasArrows && (
        <>
          <circle cx="0" cy={-lh + 76} r="8" fill={greenArrow ? '#00dd00' : yellowArrow ? '#ffcc00' : redArrow ? '#ff0000' : '#111'} />
          <text x="0" y={-lh + 80} textAnchor="middle" fill="#000" fontSize="10" fontWeight="bold">←</text>
        </>
      )}
    </g>
  );
}

// ── Car (side view, facing right) ──
function Car({ x, y, color = '#4488ff', scale = 1, flip = false, braking = false }) {
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -scale : scale}, ${scale})`}>
      <rect x="-20" y="-9" width="40" height="15" rx="3" fill={color} />
      <rect x="-10" y="-17" width="24" height="10" rx="4" fill={color} opacity="0.85" />
      <circle cx="11" cy="6" r="5" fill="#222" /><circle cx="11" cy="6" r="2.5" fill="#444" />
      <circle cx="-11" cy="6" r="5" fill="#222" /><circle cx="-11" cy="6" r="2.5" fill="#444" />
      <rect x="18" y="-5" width="3" height="4" rx="1" fill="#ffee88" />
      {braking && <rect x="-22" y="-5" width="3" height="4" rx="1" fill="#ff3333" />}
    </g>
  );
}

// ── Pedestrian ──
function Pedestrian({ x, y, opacity = 1 }) {
  return (
    <g transform={`translate(${x},${y})`} opacity={opacity}>
      <circle cx="0" cy="-12" r="4" fill="#ddd" />
      <line x1="0" y1="-8" x2="0" y2="6" stroke="#ddd" strokeWidth="2" strokeLinecap="round" />
      <line x1="0" y1="-2" x2="-6" y2="4" stroke="#ddd" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="0" y1="-2" x2="6" y2="4" stroke="#ddd" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="0" y1="6" x2="-4" y2="14" stroke="#ddd" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="0" y1="6" x2="4" y2="14" stroke="#ddd" strokeWidth="1.5" strokeLinecap="round" />
    </g>
  );
}

function Callout({ x, y, text, opacity = 1, color = '#818cf8', fontSize = 13 }) {
  const w = text.length * 7 + 24;
  return (
    <g opacity={opacity}>
      <rect x={x - w / 2} y={y - 14} width={w} height="28" rx="6" fill="rgba(0,0,0,0.75)" stroke={color} strokeWidth="1.5" />
      <text x={x} y={y + 4} textAnchor="middle" fill="#fff" fontFamily="Inter,sans-serif" fontSize={fontSize} fontWeight="600">{text}</text>
    </g>
  );
}

function NoTurnSign({ x, y, opacity = 1 }) {
  return (
    <g transform={`translate(${x},${y})`} opacity={opacity}>
      <rect x="-18" y="-22" width="36" height="44" rx="3" fill="#fff" stroke="#111" strokeWidth="1.5" />
      <text x="0" y="-5" textAnchor="middle" fill="#cc0000" fontFamily="Arial,sans-serif" fontSize="6" fontWeight="700">NO TURN</text>
      <text x="0" y="4" textAnchor="middle" fill="#cc0000" fontFamily="Arial,sans-serif" fontSize="6" fontWeight="700">ON RED</text>
      <circle cx="0" cy="14" r="6" fill="none" stroke="#cc0000" strokeWidth="1.5" />
      <line x1="-4" y1="18" x2="4" y2="10" stroke="#cc0000" strokeWidth="1.5" />
    </g>
  );
}

function buildFrames() {
  const frames = [];
  const lightX = W / 2 + 45;
  const lightY = H / 2 - 44;

  // Title
  frames.push({
    duration: 3000,
    caption: "You think you know traffic lights. Let's make sure.",
    render: (p) => (
      <>
        <Intersection />
        <TrafficLightSVG x={lightX} y={lightY} />
        <text x={W / 2} y={lerp(-20, 60, easeOutCubic(subProgress(p, 0, 0.3)))} textAnchor="middle"
          fill="#fff" fontFamily="Inter,sans-serif" fontSize="28" fontWeight="800">
          Red, Yellow, Green
        </text>
        <text x={W / 2} y={lerp(500, 90, easeOutCubic(subProgress(p, 0.1, 0.4)))} textAnchor="middle"
          fill="#a0a0c0" fontFamily="Inter,sans-serif" fontSize="14">
          It's Not That Simple
        </text>
      </>
    )
  });

  // Steady Red
  frames.push({
    duration: 6000,
    caption: "Red means STOP. But you CAN turn right on red after a full stop — unless a sign says otherwise.",
    render: (p) => {
      const carX = lerp(750, 440, easeOutCubic(subProgress(p, 0, 0.35)));
      const signOp = easeOutCubic(subProgress(p, 0.6, 0.75));
      const signOp2 = subProgress(p, 0.85, 0.95) > 0 ? 0 : signOp; // sign disappears

      // Right-turn car after stop
      const turnP = subProgress(p, 0.7, 1);
      const turnCarX = turnP > 0 ? lerp(440, 440, easeOutCubic(turnP)) : carX;
      const turnCarY = turnP > 0 ? lerp(H / 2 + 25, H / 2 - 60, easeOutCubic(turnP)) : H / 2 + 25;

      return (
        <>
          <Intersection />
          <TrafficLightSVG x={lightX} y={lightY} red />
          <Callout x={W / 2} y={30} text="STEADY RED" opacity={easeOutCubic(subProgress(p, 0.05, 0.15))} color="#ff4444" />

          {/* Car approaching and stopping */}
          <Car x={turnCarX} y={turnCarY} color="#4488ff" braking={p < 0.7} />

          {/* Stop line */}
          <rect x={W / 2 + 5} y={H / 2 + 44} width="35" height="3" fill="#fff" opacity="0.8" />

          {/* NO TURN ON RED sign appears then disappears */}
          <NoTurnSign x={W / 2 + 80} y={H / 2 - 80} opacity={signOp2} />
        </>
      );
    }
  });

  // Steady Yellow
  frames.push({
    duration: 6000,
    caption: "Yellow means the light is ABOUT to turn red. Stop if you safely can. If you're already committed, keep going.",
    render: (p) => {
      // Split view
      const divider = W / 2;

      // Left scenario: car too close, proceeds
      const leftCarX = lerp(150, 550, easeOutCubic(subProgress(p, 0.15, 0.8)));

      // Right scenario: car far back, stops
      const rightCarX = lerp(750, 560, easeOutCubic(subProgress(p, 0.15, 0.5)));

      return (
        <>
          <Intersection />
          <TrafficLightSVG x={lightX} y={lightY} yellow />

          <Callout x={W / 2} y={30} text="STEADY YELLOW" opacity={easeOutCubic(subProgress(p, 0.05, 0.15))} color="#ffcc00" />

          {/* Close car: goes through */}
          <Car x={leftCarX} y={H / 2 + 25} color="#44cc88" />
          {leftCarX < 450 && (
            <text x={leftCarX} y={H / 2 + 50} textAnchor="middle" fill="#44cc88" fontSize="9" fontFamily="Inter">
              Too close to stop — keep going
            </text>
          )}

          {/* Far car: stops */}
          <Car x={rightCarX} y={H / 2 - 25} color="#ff8844" flip braking={p > 0.4} />
          {p > 0.5 && (
            <text x={Math.min(rightCarX, 560)} y={H / 2 - 45} textAnchor="middle" fill="#ff8844" fontSize="9" fontFamily="Inter"
              opacity={easeOutCubic(subProgress(p, 0.5, 0.6))}>
              Far enough to stop safely ✓
            </text>
          )}
        </>
      );
    }
  });

  // Steady Green + Pedestrian
  frames.push({
    duration: 5500,
    caption: "Green means GO — but only if the intersection is clear. You still yield to pedestrians.",
    render: (p) => {
      const carX = lerp(750, 460, easeOutCubic(subProgress(p, 0, 0.4)));
      // Car waits for pedestrian then goes
      const carX2 = p > 0.7 ? lerp(460, 100, easeOutCubic(subProgress(p, 0.7, 1))) : carX;
      const pedX = lerp(W / 2 - 5, W / 2 - 5, 1);
      const pedY = lerp(H / 2 + 40, H / 2 - 50, easeOutCubic(subProgress(p, 0.1, 0.6)));
      const pedOp = p > 0.65 ? lerp(1, 0, subProgress(p, 0.65, 0.75)) : 1;

      return (
        <>
          <Intersection />
          <TrafficLightSVG x={lightX} y={lightY} green />
          <Callout x={W / 2} y={30} text="STEADY GREEN" opacity={easeOutCubic(subProgress(p, 0.05, 0.15))} color="#44cc88" />

          <Pedestrian x={pedX} y={pedY} opacity={pedOp} />
          <Car x={carX2} y={H / 2 + 25} color="#4488ff" braking={p < 0.7 && p > 0.35} />

          {p > 0.35 && p < 0.7 && (
            <text x={470} y={H / 2 + 55} textAnchor="middle" fill="#ffcc00" fontSize="10" fontFamily="Inter"
              opacity={easeOutCubic(subProgress(p, 0.35, 0.45))}>
              Wait for pedestrian...
            </text>
          )}
        </>
      );
    }
  });

  // Green Arrow
  frames.push({
    duration: 4500,
    caption: "Green arrow = protected turn. Oncoming traffic is stopped. This is your moment.",
    render: (p) => {
      const carStartX = W / 2 + 5;
      const carStartY = H / 2 + 60;
      const turnP = easeOutCubic(subProgress(p, 0.25, 0.75));
      // Car arcs left through intersection
      const angle = turnP * Math.PI / 2;
      const radius = 55;
      const carX = carStartX - Math.sin(angle) * radius;
      const carY = carStartY - radius + Math.cos(angle) * radius;

      return (
        <>
          <Intersection />
          <TrafficLightSVG x={lightX} y={lightY} red greenArrow />
          <Callout x={W / 2} y={30} text="GREEN ARROW (Protected Turn)" opacity={easeOutCubic(subProgress(p, 0.05, 0.15))} color="#44cc88" />

          {/* Oncoming car stopped */}
          <Car x={W / 2 - 25} y={H / 2 - 60} color="#ff8844" scale={0.8} flip braking />
          <text x={W / 2 - 25} y={H / 2 - 80} textAnchor="middle" fill="#ff6644" fontSize="8" fontFamily="Inter"
            opacity={easeOutCubic(subProgress(p, 0.2, 0.35))}>
            Oncoming has RED
          </text>

          {/* Turning car */}
          <Car x={p < 0.25 ? lerp(750, carStartX, easeOutCubic(subProgress(p, 0, 0.25))) : carX}
            y={p < 0.25 ? carStartY : carY}
            color="#44cc88" />
        </>
      );
    }
  });

  // Flashing Red
  frames.push({
    duration: 5000,
    caption: "Flashing red = treat it as a STOP sign. Full stop, then go when clear.",
    render: (p) => {
      const isOn = flash(p, 3);
      const carX = lerp(750, 460, easeOutCubic(subProgress(p, 0.1, 0.45)));
      const carX2 = p > 0.6 ? lerp(460, 100, easeOutCubic(subProgress(p, 0.6, 1))) : carX;

      return (
        <>
          <Intersection />
          <TrafficLightSVG x={lightX} y={lightY} red={!!isOn} />
          <Callout x={W / 2} y={30} text="FLASHING RED = Stop Sign" opacity={easeOutCubic(subProgress(p, 0.05, 0.15))} color="#ff4444" />
          <Car x={carX2} y={H / 2 + 25} color="#4488ff" braking={p < 0.6} />

          {/* Glow effect when flashing */}
          {isOn ? (
            <circle cx={lightX} cy={lightY - 80 + 16} r="20" fill="rgba(255,0,0,0.1)" />
          ) : null}
        </>
      );
    }
  });

  // Flashing Yellow
  frames.push({
    duration: 4500,
    caption: "Flashing yellow = proceed with caution. Slow down, look around, but you don't have to stop.",
    render: (p) => {
      const isOn = flash(p, 3);
      const carX = lerp(750, 100, easeOutCubic(subProgress(p, 0.1, 0.9)));

      return (
        <>
          <Intersection />
          <TrafficLightSVG x={lightX} y={lightY} yellow={!!isOn} />
          <Callout x={W / 2} y={30} text="FLASHING YELLOW = Caution" opacity={easeOutCubic(subProgress(p, 0.05, 0.15))} color="#ffcc00" />

          {/* Car slows but continues */}
          <Car x={carX} y={H / 2 + 25} color="#44cc88" />

          {isOn ? (
            <circle cx={lightX} cy={lightY - 80 + 36} r="20" fill="rgba(255,200,0,0.08)" />
          ) : null}
        </>
      );
    }
  });

  // Dark / Broken Signal
  frames.push({
    duration: 6000,
    caption: "Power's out? Treat it as an ALL-WAY STOP. Everyone stops, then takes turns.",
    render: (p) => {
      // Flicker effect at start
      const flickerP = subProgress(p, 0, 0.15);
      const showLight = flickerP < 0.3 ? flash(flickerP, 8) : 0;

      // Four cars approach from four directions and take turns
      const car1X = lerp(750, 460, easeOutCubic(subProgress(p, 0.15, 0.4)));
      const car2X = lerp(50, 340, easeOutCubic(subProgress(p, 0.2, 0.45)));
      const car3Y = lerp(-20, H / 2 - 60, easeOutCubic(subProgress(p, 0.25, 0.5)));
      const car4Y = lerp(500, H / 2 + 60, easeOutCubic(subProgress(p, 0.3, 0.55)));

      // Cars proceed one at a time
      const go1 = lerp(460, 100, easeOutCubic(subProgress(p, 0.6, 0.8)));
      const go2 = lerp(340, 700, easeOutCubic(subProgress(p, 0.75, 0.95)));

      return (
        <>
          <Intersection />

          {/* Broken traffic light */}
          <TrafficLightSVG x={lightX} y={lightY} red={!!showLight} />
          {!showLight && flickerP >= 0.3 && (
            <>
              <line x1={lightX - 10} y1={lightY - 60} x2={lightX + 10} y2={lightY - 40}
                stroke="#ff4444" strokeWidth="2" opacity="0.5" />
              <line x1={lightX + 10} y1={lightY - 60} x2={lightX - 10} y2={lightY - 40}
                stroke="#ff4444" strokeWidth="2" opacity="0.5" />
            </>
          )}

          <Callout x={W / 2} y={30} text="DARK SIGNAL = All-Way Stop" opacity={easeOutCubic(subProgress(p, 0.2, 0.35))} color="#ff4444" />

          {/* Four cars */}
          <Car x={p > 0.6 ? go1 : car1X} y={H / 2 + 25} color="#4488ff" braking={p < 0.6} />
          <Car x={p > 0.75 ? go2 : car2X} y={H / 2 - 25} color="#ff8844" flip={p <= 0.75} braking={p < 0.75 && p > 0.4} />
        </>
      );
    }
  });

  // Left on Red (Virginia special)
  frames.push({
    duration: 5500,
    caption: "Virginia lets you turn LEFT on red — but ONLY from a one-way street onto another one-way. Stop first!",
    render: (p) => {
      // Show one-way signs
      const signOp = easeOutCubic(subProgress(p, 0.1, 0.25));

      // Car turns left on red
      const turnP = easeOutCubic(subProgress(p, 0.45, 0.8));
      const angle = turnP * Math.PI / 2;
      const radius = 50;
      const startX = W / 2 + 10;
      const startY = H / 2 + 55;
      const carX = startX - Math.sin(angle) * radius;
      const carY = startY - radius + Math.cos(angle) * radius;

      return (
        <>
          <Intersection />
          <TrafficLightSVG x={lightX} y={lightY} red />

          <Callout x={W / 2} y={30} text="LEFT ON RED — Virginia Special" opacity={easeOutCubic(subProgress(p, 0.05, 0.15))} color="#c084fc" />

          {/* One-way signs */}
          <g opacity={signOp}>
            <rect x={W / 2 + 50} y={H / 2 + 50} width="70" height="20" rx="2" fill="#111" stroke="#fff" strokeWidth="1" />
            <text x={W / 2 + 85} y={H / 2 + 64} textAnchor="middle" fill="#fff" fontFamily="Arial Black" fontSize="10">ONE WAY →</text>
          </g>
          <g opacity={signOp}>
            <rect x={W / 2 - 60} y={H / 2 - 70} width="20" height="50" rx="2" fill="#111" stroke="#fff" strokeWidth="1" />
            <text x={W / 2 - 50} y={H / 2 - 40} textAnchor="middle" fill="#fff" fontFamily="Arial Black" fontSize="8"
              transform={`rotate(-90, ${W / 2 - 50}, ${H / 2 - 40})`}>ONE WAY</text>
          </g>

          {/* Car stops then turns left */}
          {p < 0.45 ? (
            <Car x={lerp(750, startX, easeOutCubic(subProgress(p, 0.1, 0.35)))} y={startY} color="#c084fc" braking={p > 0.3} />
          ) : (
            <Car x={carX} y={carY} color="#c084fc" />
          )}

          {p > 0.3 && p < 0.5 && (
            <text x={startX + 40} y={startY - 10} fill="#ffcc00" fontSize="9" fontFamily="Inter"
              opacity={easeOutCubic(subProgress(p, 0.3, 0.4))}>
              Full stop first!
            </text>
          )}
        </>
      );
    }
  });

  // Recap
  frames.push({
    duration: 5000,
    caption: "Every color + shape means something specific. Now you know what to do — even when lights go weird.",
    render: (p) => {
      const items = [
        { label: 'Steady Red = STOP', color: '#ff4444' },
        { label: 'Steady Yellow = CAUTION', color: '#ffcc00' },
        { label: 'Steady Green = GO (if clear)', color: '#44cc88' },
        { label: 'Green Arrow = Protected Turn', color: '#44cc88' },
        { label: 'Flashing Red = Stop Sign', color: '#ff4444' },
        { label: 'Flashing Yellow = Caution', color: '#ffcc00' },
        { label: 'Dark Signal = All-Way Stop', color: '#ff6666' },
        { label: 'Left on Red = One-way to one-way only', color: '#c084fc' },
      ];
      return (
        <>
          <rect x="0" y="0" width={W} height={H} fill="#0a0a14" />
          <text x={W / 2} y={40} textAnchor="middle" fill="#c084fc" fontFamily="Inter,sans-serif" fontSize="20" fontWeight="700"
            opacity={easeOutCubic(subProgress(p, 0, 0.1))}>
            Signal Cheat Sheet
          </text>
          {items.map((item, i) => {
            const sp = easeOutCubic(subProgress(p, 0.05 + i * 0.04, 0.2 + i * 0.04));
            const yPos = 80 + i * 42;
            return (
              <g key={i} opacity={sp} transform={`translate(${lerp(-100, 0, sp)}, 0)`}>
                <rect x={140} y={yPos - 12} width="520" height="32" rx="6"
                  fill="rgba(255,255,255,0.03)" stroke={item.color} strokeWidth="1" opacity="0.6" />
                <circle cx={165} cy={yPos + 4} r="6" fill={item.color} />
                <text x={185} y={yPos + 8} fill="#ddd" fontFamily="Inter,sans-serif" fontSize="13" fontWeight="500">
                  {item.label}
                </text>
              </g>
            );
          })}
        </>
      );
    }
  });

  return frames;
}

export default function TrafficLightsAnim() {
  return (
    <AnimationPlayer
      title={'🚦 "Red, Yellow, Green — It\'s Not That Simple"'}
      frames={buildFrames()}
      width={W}
      height={H}
    />
  );
}
