import AnimationPlayer from './AnimationPlayer';
import { easeOutCubic, easeOutBounce, subProgress, lerp, flash, pulse } from './helpers';

const W = 800, H = 450;

// ── Speedometer ──
function Speedometer({ x, y, speed, maxSpeed = 100, danger = false }) {
  const angle = lerp(-135, 135, speed / maxSpeed);
  const rad = (angle * Math.PI) / 180;
  const needleLen = 80;
  const nx = x + Math.cos(rad - Math.PI / 2) * needleLen;
  const ny = y + Math.sin(rad - Math.PI / 2) * needleLen;

  return (
    <g>
      {/* Dial background */}
      <circle cx={x} cy={y} r="100" fill="#111" stroke="#333" strokeWidth="3" />
      {/* Speed arc */}
      <circle cx={x} cy={y} r="85" fill="none" stroke={danger ? '#ff0000' : '#333'} strokeWidth="8"
        strokeDasharray="267 267" strokeDashoffset="134" opacity={danger ? 0.3 : 0.2} />
      {/* Colored arc up to current speed */}
      <circle cx={x} cy={y} r="85" fill="none"
        stroke={danger ? '#ff0000' : speed > 55 ? '#ffcc00' : '#44cc88'}
        strokeWidth="8"
        strokeDasharray={`${(speed / maxSpeed) * 267} 267`}
        strokeDashoffset="134"
        style={danger ? { filter: 'drop-shadow(0 0 10px rgba(255,0,0,0.5))' } : {}} />

      {/* Tick marks and numbers */}
      {[0, 15, 25, 35, 45, 55, 65, 70, 85, 100].map(s => {
        const a = lerp(-135, 135, s / maxSpeed);
        const r1 = (a * Math.PI) / 180;
        const tx = x + Math.cos(r1 - Math.PI / 2) * 70;
        const ty = y + Math.sin(r1 - Math.PI / 2) * 70;
        const ox = x + Math.cos(r1 - Math.PI / 2) * 80;
        const oy = y + Math.sin(r1 - Math.PI / 2) * 80;
        return (
          <g key={s}>
            <line x1={ox} y1={oy} x2={tx} y2={ty} stroke="#555" strokeWidth="2" />
            <text x={x + Math.cos(r1 - Math.PI / 2) * 60} y={y + Math.sin(r1 - Math.PI / 2) * 60 + 4}
              textAnchor="middle" fill="#888" fontSize="9" fontFamily="Inter">{s}</text>
          </g>
        );
      })}

      {/* Needle */}
      <line x1={x} y1={y} x2={nx} y2={ny}
        stroke={danger ? '#ff0000' : '#ff6644'} strokeWidth="3" strokeLinecap="round"
        style={danger ? { filter: 'drop-shadow(0 0 6px rgba(255,0,0,0.8))' } : {}} />
      <circle cx={x} cy={y} r="8" fill="#333" stroke="#555" strokeWidth="1" />

      {/* Digital readout */}
      <text x={x} y={y + 40} textAnchor="middle" fill={danger ? '#ff0000' : '#fff'}
        fontFamily="monospace" fontSize="28" fontWeight="700">
        {Math.round(speed)}
      </text>
      <text x={x} y={y + 55} textAnchor="middle" fill="#666" fontFamily="Inter" fontSize="10">MPH</text>
    </g>
  );
}

// ── Scenery (scrolling parallax) ──
function Scenery({ type = 'residential', scrollX = 0 }) {
  const bgColor = {
    residential: '#1a2a12',
    school: '#1a2a12',
    rural: '#0f1a0a',
    highway: '#12141a',
    reckless: '#1a0808',
  }[type] || '#1a2a12';

  return (
    <>
      <rect x="0" y="0" width={W} height={H} fill={bgColor} />

      {type === 'residential' && (
        <g>
          {[0, 1, 2, 3, 4].map(i => {
            const bx = ((i * 180 - scrollX * 0.3) % 900 + 900) % 900 - 50;
            return (
              <g key={i}>
                <rect x={bx} y={140} width="50" height={80} rx="2" fill="#1a1a24" />
                <rect x={bx + 10} y={150} width="10" height="12" rx="1" fill="#ffee88" opacity="0.2" />
                <rect x={bx + 30} y={150} width="10" height="12" rx="1" fill="#ffee88" opacity="0.15" />
                <rect x={bx + 10} y={175} width="10" height="14" rx="1" fill="#ffee88" opacity="0.1" />
                {/* Mailbox */}
                <rect x={bx + 60} y={205} width="3" height="16" fill="#666" />
                <rect x={bx + 55} y={200} width="14" height="8" rx="2" fill="#444" />
              </g>
            );
          })}
          {/* Trees */}
          {[0, 1, 2].map(i => {
            const tx = ((i * 280 + 100 - scrollX * 0.2) % 900 + 900) % 900 - 50;
            return (
              <g key={`t${i}`}>
                <rect x={tx} y={190} width="6" height="30" fill="#3a2a1a" />
                <circle cx={tx + 3} cy={185} r="18" fill="#1a3a12" opacity="0.7" />
              </g>
            );
          })}
        </g>
      )}

      {type === 'school' && (
        <g>
          {/* School building */}
          <rect x={((300 - scrollX * 0.2) % W + W) % W} y={130} width="120" height="90" rx="3" fill="#2a2220" />
          <text x={((360 - scrollX * 0.2) % W + W) % W} y={165} textAnchor="middle" fill="#888" fontSize="10" fontFamily="Inter">SCHOOL</text>
          {/* Kids */}
          {[0, 1, 2].map(i => {
            const kx = ((480 + i * 30 - scrollX * 0.25) % W + W) % W;
            return (
              <g key={i}>
                <circle cx={kx} cy={210} r="3" fill="#ffcc88" />
                <line x1={kx} y1={213} x2={kx} y2={220} stroke="#ffcc88" strokeWidth="1.5" />
              </g>
            );
          })}
        </g>
      )}

      {type === 'highway' && (
        <g>
          {[0, 1, 2].map(i => {
            const sx = ((i * 350 - scrollX * 0.15) % 1050 + 1050) % 1050 - 100;
            return (
              <g key={i}>
                <rect x={sx} y={150} width="3" height="70" fill="#555" />
                <rect x={sx - 25} y={145} width="50" height="25" rx="3" fill="#006b3f" stroke="#fff" strokeWidth="0.5" />
                <text x={sx} y={160} textAnchor="middle" fill="#fff" fontSize="7" fontFamily="Inter">EXIT {i + 42}</text>
              </g>
            );
          })}
        </g>
      )}

      {/* Road */}
      <rect x="0" y={H - 120} width={W} height="120" fill="#333" />
      {/* Road lines */}
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => {
        const lx = ((i * 100 - scrollX) % 1000 + 1000) % 1000 - 100;
        return <rect key={i} x={lx} y={H - 62} width="40" height="3" rx="1" fill="#ffcc00" opacity="0.5" />;
      })}
    </>
  );
}

function SpeedSign({ x, y, speed, opacity = 1 }) {
  return (
    <g transform={`translate(${x},${y})`} opacity={opacity}>
      <rect x="-2" y="0" width="4" height="40" fill="#888" />
      <rect x="-18" y="-42" width="36" height="45" rx="3" fill="#fff" stroke="#111" strokeWidth="1.5" />
      <text x="0" y="-25" textAnchor="middle" fill="#111" fontFamily="Arial" fontSize="7" fontWeight="700">SPEED</text>
      <text x="0" y="-17" textAnchor="middle" fill="#111" fontFamily="Arial" fontSize="7" fontWeight="700">LIMIT</text>
      <text x="0" y="0" textAnchor="middle" fill="#111" fontFamily="Arial Black" fontSize="20" fontWeight="900">{speed}</text>
    </g>
  );
}

function SchoolSign({ x, y, opacity = 1, flashing = false }) {
  return (
    <g transform={`translate(${x},${y})`} opacity={opacity}>
      <rect x="-2" y="0" width="4" height="30" fill="#888" />
      <polygon points="0,-50 28,-35 18,8 -18,8 -28,-35" fill="#c8e632" stroke="#111" strokeWidth="1.5" />
      <text x="0" y="-22" textAnchor="middle" fill="#111" fontFamily="Arial" fontSize="8" fontWeight="700">SCHOOL</text>
      <text x="0" y="-10" textAnchor="middle" fill="#111" fontFamily="Arial" fontSize="8" fontWeight="700">ZONE</text>
      {flashing && <circle cx="-20" cy="-20" r="4" fill="#ffcc00" opacity="0.8" />}
      {flashing && <circle cx="20" cy="-20" r="4" fill="#ffcc00" opacity="0.8" />}
    </g>
  );
}

function buildFrames() {
  const frames = [];
  const speedoX = 650, speedoY = 200;

  // Title
  frames.push({
    duration: 3000,
    caption: "Virginia has default speed limits for every type of road — and one of the toughest reckless driving laws in the country.",
    render: (p) => (
      <>
        <Scenery type="residential" scrollX={p * 100} />
        <text x={W / 2} y={lerp(-20, 100, easeOutCubic(subProgress(p, 0, 0.3)))} textAnchor="middle"
          fill="#fff" fontFamily="Inter" fontSize="30" fontWeight="800">
          Speed Check
        </text>
        <text x={W / 2} y={lerp(500, 140, easeOutCubic(subProgress(p, 0.1, 0.4)))} textAnchor="middle"
          fill="#ff6666" fontFamily="Inter" fontSize="15">
          Virginia Doesn't Mess Around
        </text>
        <Speedometer x={speedoX} y={speedoY} speed={lerp(0, 25, easeOutCubic(subProgress(p, 0.4, 0.8)))} />
      </>
    )
  });

  // Residential 25
  frames.push({
    duration: 4000,
    caption: "Residential & business areas: 25 mph unless posted otherwise. Kids, mailboxes, pets — keep it slow.",
    render: (p) => (
      <>
        <Scenery type="residential" scrollX={p * 200} />
        <SpeedSign x={lerp(800, 200, easeOutCubic(subProgress(p, 0.05, 0.3)))} y={250} speed={25} />
        <Speedometer x={speedoX} y={speedoY} speed={25} />
      </>
    )
  });

  // School zone 25
  frames.push({
    duration: 4000,
    caption: "School zones: 25 mph when lights are flashing or children are present. Watch for the pentagon-shaped signs!",
    render: (p) => {
      const fl = flash(p, 3);
      return (
        <>
          <Scenery type="school" scrollX={p * 150} />
          <SchoolSign x={lerp(800, 250, easeOutCubic(subProgress(p, 0.05, 0.3)))} y={250} flashing={!!fl} />
          <Speedometer x={speedoX} y={speedoY} speed={25} />
        </>
      );
    }
  });

  // Unpaved 35
  frames.push({
    duration: 3500,
    caption: "Unpaved/gravel roads: 35 mph. Dust, loose gravel, reduced traction.",
    render: (p) => (
      <>
        <Scenery type="rural" scrollX={p * 250} />
        {/* Dust particles */}
        {[...Array(8)].map((_, i) => (
          <circle key={i} cx={((i * 100 + p * 300) % W)} cy={H - 50 + Math.sin(i * 2 + p * 10) * 15}
            r={2 + i % 3} fill="#aa9977" opacity={0.1 + (i % 3) * 0.05} />
        ))}
        <SpeedSign x={lerp(800, 200, easeOutCubic(subProgress(p, 0.05, 0.3)))} y={250} speed={35} />
        <Speedometer x={speedoX} y={speedoY} speed={35} />
      </>
    )
  });

  // Other roads 55
  frames.push({
    duration: 3500,
    caption: "All other roads: 55 mph unless posted otherwise. This is the default for most Virginia roads.",
    render: (p) => (
      <>
        <Scenery type="rural" scrollX={p * 400} />
        <SpeedSign x={lerp(800, 200, easeOutCubic(subProgress(p, 0.05, 0.3)))} y={250} speed={55} />
        <Speedometer x={speedoX} y={speedoY} speed={55} />
      </>
    )
  });

  // Interstate 55-70
  frames.push({
    duration: 3500,
    caption: "Interstates: 55-70 mph as posted. Always check the signs — it varies by area.",
    render: (p) => (
      <>
        <Scenery type="highway" scrollX={p * 600} />
        <SpeedSign x={lerp(800, 200, easeOutCubic(subProgress(p, 0.05, 0.3)))} y={250} speed={70} />
        <Speedometer x={speedoX} y={speedoY} speed={lerp(55, 70, easeOutCubic(subProgress(p, 0.2, 0.5)))} />
      </>
    )
  });

  // ═══ RECKLESS DRIVING ═══
  frames.push({
    duration: 8000,
    caption: "",  // We'll put text in the SVG for dramatic effect
    render: (p) => {
      const speedUp = subProgress(p, 0, 0.3);
      const currentSpeed = lerp(70, 90, easeOutCubic(speedUp));
      const dangerP = subProgress(p, 0.2, 0.35);
      const textP = subProgress(p, 0.35, 0.5);
      const lawP = subProgress(p, 0.5, 0.65);
      const consequenceP = subProgress(p, 0.65, 0.85);

      // Screen gets redder
      const redOverlay = Math.min(dangerP, 1) * 0.15;
      const shakeX = dangerP > 0 && dangerP < 0.5 ? Math.sin(p * 50) * 2 : 0;

      return (
        <g transform={`translate(${shakeX}, 0)`}>
          <Scenery type="reckless" scrollX={p * 800} />

          {/* Red overlay */}
          <rect x="0" y="0" width={W} height={H} fill={`rgba(255,0,0,${redOverlay})`} />

          {/* Warning flashes */}
          {dangerP > 0 && dangerP < 0.8 && flash(p, 4) && (
            <rect x="0" y="0" width={W} height="4" fill="#ff0000" opacity="0.5" />
          )}

          <Speedometer x={speedoX} y={speedoY} speed={currentSpeed} danger={dangerP > 0} />

          {/* "RECKLESS DRIVING" text */}
          {textP > 0 && (
            <text x={300} y={lerp(-30, 80, easeOutBounce(textP))} textAnchor="middle"
              fill="#ff0000" fontFamily="Inter" fontSize="32" fontWeight="900"
              style={{ filter: 'drop-shadow(0 0 10px rgba(255,0,0,0.5))' }}>
              RECKLESS DRIVING
            </text>
          )}

          {/* Law details */}
          {lawP > 0 && (
            <g opacity={easeOutCubic(lawP)}>
              <rect x={50} y={110} width="500" height="80" rx="8" fill="rgba(0,0,0,0.85)" stroke="#ff0000" strokeWidth="1.5" />
              <text x={300} y={135} textAnchor="middle" fill="#ff6666" fontFamily="Inter" fontSize="14" fontWeight="700">
                20+ mph over the limit
              </text>
              <text x={300} y={155} textAnchor="middle" fill="#ff6666" fontFamily="Inter" fontSize="12">
                OR over 85 mph regardless of the speed limit
              </text>
              <text x={300} y={178} textAnchor="middle" fill="#ff0000" fontFamily="Inter" fontSize="16" fontWeight="800">
                = CLASS 1 MISDEMEANOR (Criminal!)
              </text>
            </g>
          )}

          {/* Consequences */}
          {consequenceP > 0 && (
            <g opacity={easeOutCubic(consequenceP)}>
              {['⚖️  Up to 12 months in jail', '💰  Up to $2,500 fine', '🚫  License suspension', '📋  Criminal record'].map((item, i) => {
                const ip = easeOutCubic(subProgress(consequenceP, i * 0.15, 0.3 + i * 0.15));
                return (
                  <text key={i} x={lerp(-200, 300, ip)} y={220 + i * 28} fill="#ddd" fontFamily="Inter" fontSize="13"
                    fontWeight="500" opacity={ip}>
                    {item}
                  </text>
                );
              })}
            </g>
          )}

          {/* Final message */}
          {p > 0.88 && (
            <text x={W / 2} y={H - 20} textAnchor="middle" fill="#ff8888" fontFamily="Inter" fontSize="12"
              opacity={easeOutCubic(subProgress(p, 0.88, 0.95))}>
              Virginia's reckless driving law is one of the strictest in the country.
            </text>
          )}
        </g>
      );
    }
  });

  // Settle back
  frames.push({
    duration: 4000,
    caption: "Know the limits. Residential: 25. School: 25. Unpaved: 35. Other roads: 55. Interstates: as posted. And NEVER 20+ over or 85+.",
    render: (p) => {
      const limits = [
        { zone: 'Residential / Business', speed: '25 mph', color: '#44cc88' },
        { zone: 'School Zone', speed: '25 mph', color: '#c8e632' },
        { zone: 'Unpaved Roads', speed: '35 mph', color: '#ffcc00' },
        { zone: 'Other Roads', speed: '55 mph', color: '#ff8844' },
        { zone: 'Interstates', speed: '55-70 mph', color: '#818cf8' },
        { zone: 'Reckless = 20+ over or 85+', speed: 'CRIMINAL', color: '#ff0000' },
      ];

      return (
        <>
          <rect x="0" y="0" width={W} height={H} fill="#0a0a14" />
          <text x={W / 2} y={40} textAnchor="middle" fill="#c084fc" fontFamily="Inter" fontSize="20" fontWeight="700"
            opacity={easeOutCubic(subProgress(p, 0, 0.1))}>
            Virginia Speed Limits
          </text>
          {limits.map((item, i) => {
            const ip = easeOutCubic(subProgress(p, 0.05 + i * 0.05, 0.2 + i * 0.05));
            return (
              <g key={i} opacity={ip} transform={`translate(${lerp(-150, 0, ip)}, 0)`}>
                <rect x={140} y={65 + i * 52} width="520" height="40" rx="8"
                  fill="rgba(255,255,255,0.03)" stroke={item.color} strokeWidth="1" />
                <text x={180} y={90 + i * 52} fill={item.color} fontFamily="Inter" fontSize="14" fontWeight="700">
                  {item.zone}
                </text>
                <text x={620} y={90 + i * 52} textAnchor="end" fill="#fff" fontFamily="monospace" fontSize="16" fontWeight="700">
                  {item.speed}
                </text>
              </g>
            );
          })}
          <Speedometer x={speedoX + 20} y={speedoY + 80} speed={lerp(90, 35, easeOutCubic(subProgress(p, 0, 0.5)))} />
        </>
      );
    }
  });

  return frames;
}

export default function SpeedLimitsAnim() {
  return (
    <AnimationPlayer
      title={'⚡ "Speed Check — Virginia Doesn\'t Mess Around"'}
      frames={buildFrames()}
      width={W}
      height={H}
    />
  );
}
