import { useState, useEffect } from 'react';
import './TrafficSignals.css';

// ─── STANDARD TRAFFIC LIGHT ─────────────────────────────────
// activeLight: 'red' | 'yellow' | 'green' | 'cycle' (auto-cycles)
export function TrafficLight({ activeLight = 'cycle', size = 140 }) {
  const [current, setCurrent] = useState(activeLight === 'cycle' ? 'green' : activeLight);

  useEffect(() => {
    if (activeLight !== 'cycle') {
      setCurrent(activeLight);
      return;
    }
    const sequence = [
      { light: 'green', duration: 3000 },
      { light: 'yellow', duration: 1500 },
      { light: 'red', duration: 3000 },
    ];
    let idx = 0;
    let timer;
    const advance = () => {
      setCurrent(sequence[idx].light);
      timer = setTimeout(() => {
        idx = (idx + 1) % sequence.length;
        advance();
      }, sequence[idx].duration);
    };
    advance();
    return () => clearTimeout(timer);
  }, [activeLight]);

  const w = size * 0.43;
  const h = size;
  const r = w * 0.3;
  const cx = w / 2;

  return (
    <div className="traffic-signal-wrapper">
      <svg viewBox={`0 0 ${w} ${h}`} width={w} height={h} className="traffic-signal">
        {/* Housing */}
        <rect x="0" y="0" width={w} height={h} rx={w * 0.12} fill="#1a1a1a" stroke="#333" strokeWidth="2" />

        {/* Visors */}
        <path d={`M${cx - r - 6},${h * 0.17 - 3} L${cx - r - 14},${h * 0.17 - 10} L${cx - r - 14},${h * 0.17 + r * 2 + 4}`}
          fill="#222" stroke="#333" strokeWidth="1" />

        {/* Red */}
        <circle cx={cx} cy={h * 0.22} r={r}
          className={`signal-light red ${current === 'red' ? 'on' : 'off'}`} />

        {/* Yellow */}
        <circle cx={cx} cy={h * 0.5} r={r}
          className={`signal-light yellow ${current === 'yellow' ? 'on' : 'off'}`} />

        {/* Green */}
        <circle cx={cx} cy={h * 0.78} r={r}
          className={`signal-light green ${current === 'green' ? 'on' : 'off'}`} />
      </svg>
      <div className="signal-pole" style={{ width: 6, height: size * 0.3 }} />
    </div>
  );
}

// ─── FLASHING RED LIGHT ─────────────────────────────────────
export function FlashingRedLight({ size = 100 }) {
  const [on, setOn] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => setOn(v => !v), 700);
    return () => clearInterval(timer);
  }, []);

  const w = size * 0.5;

  return (
    <div className="traffic-signal-wrapper">
      <svg viewBox="0 0 50 60" width={w} height={w * 1.2} className="traffic-signal">
        <rect x="5" y="0" width="40" height="55" rx="8" fill="#1a1a1a" stroke="#333" strokeWidth="2" />
        <circle cx="25" cy="28" r="14"
          className={`signal-light red ${on ? 'on flashing' : 'off'}`} />
      </svg>
      <div className="signal-label">Flashing Red</div>
    </div>
  );
}

// ─── FLASHING YELLOW LIGHT ──────────────────────────────────
export function FlashingYellowLight({ size = 100 }) {
  const [on, setOn] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => setOn(v => !v), 700);
    return () => clearInterval(timer);
  }, []);

  const w = size * 0.5;

  return (
    <div className="traffic-signal-wrapper">
      <svg viewBox="0 0 50 60" width={w} height={w * 1.2} className="traffic-signal">
        <rect x="5" y="0" width="40" height="55" rx="8" fill="#1a1a1a" stroke="#333" strokeWidth="2" />
        <circle cx="25" cy="28" r="14"
          className={`signal-light yellow ${on ? 'on flashing' : 'off'}`} />
      </svg>
      <div className="signal-label">Flashing Yellow</div>
    </div>
  );
}

// ─── ARROW SIGNALS ──────────────────────────────────────────
export function ArrowSignal({ color = 'green', direction = 'left', size = 120 }) {
  const w = size * 0.43;
  const h = size * 0.5;

  const arrowPath = direction === 'left'
    ? 'M32,20 L18,20 L18,14 L6,22 L18,30 L18,24 L32,24 Z'
    : 'M12,20 L26,20 L26,14 L38,22 L26,30 L26,24 L12,24 Z';

  const colors = {
    green: { on: '#00ff00', glow: 'rgba(0,255,0,0.5)' },
    yellow: { on: '#ffcc00', glow: 'rgba(255,204,0,0.5)' },
    red: { on: '#ff0000', glow: 'rgba(255,0,0,0.5)' },
  };

  return (
    <div className="traffic-signal-wrapper">
      <svg viewBox="0 0 44 44" width={w} height={w} className="traffic-signal">
        <rect x="0" y="0" width="44" height="44" rx="8" fill="#1a1a1a" stroke="#333" strokeWidth="2" />
        <circle cx="22" cy="22" r="16" fill="#111" />
        <path d={arrowPath} fill={colors[color].on}
          style={{ filter: `drop-shadow(0 0 6px ${colors[color].glow})` }} />
      </svg>
      <div className="signal-label">{color.charAt(0).toUpperCase() + color.slice(1)} Arrow ({direction})</div>
    </div>
  );
}

// ─── DARK/BROKEN SIGNAL ─────────────────────────────────────
export function DarkSignal({ size = 120 }) {
  const w = size * 0.43;
  const h = size;

  return (
    <div className="traffic-signal-wrapper">
      <svg viewBox={`0 0 ${w} ${h}`} width={w} height={h} className="traffic-signal dark-signal">
        <rect x="0" y="0" width={w} height={h} rx={w * 0.12} fill="#1a1a1a" stroke="#333" strokeWidth="2" />
        <circle cx={w / 2} cy={h * 0.22} r={w * 0.3} fill="#222" stroke="#333" strokeWidth="1" />
        <circle cx={w / 2} cy={h * 0.5} r={w * 0.3} fill="#222" stroke="#333" strokeWidth="1" />
        <circle cx={w / 2} cy={h * 0.78} r={w * 0.3} fill="#222" stroke="#333" strokeWidth="1" />
        {/* X overlay */}
        <line x1={w * 0.2} y1={h * 0.3} x2={w * 0.8} y2={h * 0.7}
          stroke="#ff4444" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
        <line x1={w * 0.8} y1={h * 0.3} x2={w * 0.2} y2={h * 0.7}
          stroke="#ff4444" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
      </svg>
      <div className="signal-label">Broken Signal<br />(Treat as 4-way stop)</div>
    </div>
  );
}

// ─── SIGNAL SHOWCASE (displays all signal types in a row) ───
export function SignalShowcase() {
  return (
    <div className="signal-showcase">
      <div className="signal-group">
        <TrafficLight activeLight="red" size={100} />
        <div className="signal-label">Steady Red<br />STOP</div>
      </div>
      <div className="signal-group">
        <TrafficLight activeLight="yellow" size={100} />
        <div className="signal-label">Steady Yellow<br />CAUTION</div>
      </div>
      <div className="signal-group">
        <TrafficLight activeLight="green" size={100} />
        <div className="signal-label">Steady Green<br />GO</div>
      </div>
    </div>
  );
}

// ─── FULL CYCLING DEMO ──────────────────────────────────────
export function CyclingDemo() {
  return (
    <div className="cycling-demo">
      <div className="cycling-demo-label">Watch the cycle:</div>
      <TrafficLight activeLight="cycle" size={160} />
    </div>
  );
}
