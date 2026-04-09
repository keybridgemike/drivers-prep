import { useState } from 'react';
import './ParkingAnimations.css';

// ─── Cute little car SVG ────────────────────────────────────
function Car({ x, y, rotation = 0, color = '#4488ff', flip = false, wheelTurn = 0 }) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotation}) ${flip ? 'scale(-1,1)' : ''}`}>
      {/* Body */}
      <rect x="-30" y="-12" width="60" height="20" rx="4" fill={color} />
      {/* Cabin */}
      <rect x="-14" y="-24" width="32" height="14" rx="6" fill={color} opacity="0.85" />
      {/* Windows */}
      <rect x="-10" y="-22" width="12" height="10" rx="3" fill="#88ccff" opacity="0.7" />
      <rect x="6" y="-22" width="12" height="10" rx="3" fill="#88ccff" opacity="0.7" />
      {/* Headlights */}
      <rect x="26" y="-8" width="5" height="5" rx="1" fill="#ffee88" />
      <rect x="26" y="2" width="5" height="5" rx="1" fill="#ff4444" opacity="0.8" />
      {/* Front wheel */}
      <g transform={`translate(18, 8) rotate(${wheelTurn})`}>
        <circle r="7" fill="#222" />
        <circle r="3" fill="#555" />
      </g>
      {/* Rear wheel */}
      <g transform="translate(-18, 8)">
        <circle r="7" fill="#222" />
        <circle r="3" fill="#555" />
      </g>
      {/* Bumper */}
      <rect x="-32" y="-4" width="4" height="12" rx="2" fill="#888" />
    </g>
  );
}

// ─── Animated eyes for the car (makes it look alive!) ───────
function CarWithEyes({ x, y, rotation = 0, color = '#4488ff', flip = false, wheelTurn = 0, mood = 'happy', label }) {
  const eyeY = -28;
  return (
    <g>
      <Car x={x} y={y} rotation={rotation} color={color} flip={flip} wheelTurn={wheelTurn} />
      {/* Eyes on windshield */}
      <g transform={`translate(${x}, ${y}) rotate(${rotation}) ${flip ? 'scale(-1,1)' : ''}`}>
        <circle cx="-3" cy={eyeY} r="3.5" fill="#fff" />
        <circle cx="10" cy={eyeY} r="3.5" fill="#fff" />
        {mood === 'happy' && <>
          <circle cx="-2" cy={eyeY} r="1.8" fill="#111" />
          <circle cx="11" cy={eyeY} r="1.8" fill="#111" />
        </>}
        {mood === 'worried' && <>
          <circle cx="-2" cy={eyeY + 1} r="1.8" fill="#111" />
          <circle cx="11" cy={eyeY + 1} r="1.8" fill="#111" />
          <line x1="-7" y1={eyeY - 5} x2="1" y2={eyeY - 3} stroke="#111" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="15" y1={eyeY - 5} x2="7" y2={eyeY - 3} stroke="#111" strokeWidth="1.5" strokeLinecap="round" />
        </>}
        {mood === 'scared' && <>
          <circle cx="-2" cy={eyeY} r="2.5" fill="#111" />
          <circle cx="11" cy={eyeY} r="2.5" fill="#111" />
          <circle cx="-2" cy={eyeY} r="1" fill="#fff" />
          <circle cx="11" cy={eyeY} r="1" fill="#fff" />
        </>}
        {mood === 'smug' && <>
          <circle cx="-1" cy={eyeY} r="1.8" fill="#111" />
          <circle cx="12" cy={eyeY} r="1.8" fill="#111" />
          <line x1="-6" y1={eyeY - 2} x2="2" y2={eyeY - 4} stroke="#111" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="16" y1={eyeY - 2} x2="8" y2={eyeY - 4} stroke="#111" strokeWidth="1.5" strokeLinecap="round" />
        </>}
      </g>
      {label && (
        <text x={x} y={y + 28} textAnchor="middle" fill="#aaa" fontSize="10" fontFamily="Inter, sans-serif">
          {label}
        </text>
      )}
    </g>
  );
}

// ─── SCENE: FIRE HYDRANT PARKING ────────────────────────────
export function HydrantScene() {
  const [showTicket, setShowTicket] = useState(false);

  return (
    <div className="parking-scene" onClick={() => setShowTicket(!showTicket)}>
      <div className="scene-title">🚒 Don't Park Within 15 ft of a Hydrant!</div>
      <div className="scene-hint">(click to see what happens)</div>
      <svg viewBox="0 0 400 160" className="scene-svg">
        {/* Road */}
        <rect x="0" y="90" width="400" height="50" fill="#333" />
        <line x1="0" y1="115" x2="400" y2="115" stroke="#ffcc00" strokeWidth="2" strokeDasharray="12,8" />

        {/* Curb */}
        <rect x="0" y="85" width="400" height="8" fill="#888" rx="1" />

        {/* Fire hydrant */}
        <g transform="translate(200, 45)">
          <rect x="-6" y="10" width="12" height="30" rx="2" fill="#cc0000" />
          <rect x="-10" y="18" width="20" height="5" rx="1" fill="#cc0000" />
          <rect x="-14" y="19" width="5" height="3" rx="1" fill="#cc0000" />
          <rect x="9" y="19" width="5" height="3" rx="1" fill="#cc0000" />
          <circle cx="0" cy="12" r="5" fill="#cc0000" stroke="#990000" strokeWidth="1" />
          <rect x="-3" y="5" width="6" height="4" rx="1" fill="#cc0000" />
        </g>

        {/* 15 ft markers */}
        <line x1="152" y1="80" x2="152" y2="50" stroke="#ff6666" strokeWidth="1" strokeDasharray="3,3" />
        <line x1="248" y1="80" x2="248" y2="50" stroke="#ff6666" strokeWidth="1" strokeDasharray="3,3" />
        <text x="176" y="48" fill="#ff6666" fontSize="9" fontFamily="Inter">← 15 ft →</text>
        <text x="200" y="58" textAnchor="middle" fill="#ff6666" fontSize="8">NO PARKING</text>

        {/* Good car (parked properly) */}
        <CarWithEyes x={100} y={105} color="#44cc88" mood="happy" label="I'm legal! 😊" />

        {/* Bad car (too close!) */}
        {!showTicket && (
          <CarWithEyes x={230} y={105} color="#ff6644" mood="smug" label="This spot looks great..." />
        )}
        {showTicket && (
          <>
            <CarWithEyes x={230} y={105} color="#ff6644" mood="scared" />
            {/* Ticket on windshield */}
            <g transform="translate(225, 68)">
              <rect x="-8" y="-6" width="16" height="12" rx="1" fill="#fff" stroke="#111" strokeWidth="0.5" />
              <text x="0" y="2" textAnchor="middle" fill="#cc0000" fontSize="5" fontWeight="bold">TICKET</text>
              <text x="0" y="7" textAnchor="middle" fill="#111" fontSize="3">$200</text>
            </g>
            <text x={230} y={136} textAnchor="middle" fill="#ff4444" fontSize="10" fontWeight="bold" fontFamily="Inter">
              NOOOO!! 😱
            </text>
          </>
        )}
      </svg>
    </div>
  );
}

// ─── SCENE: HILL PARKING (UPHILL WITH CURB) ─────────────────
export function HillParkingUphill() {
  const [correct, setCorrect] = useState(null);

  return (
    <div className="parking-scene">
      <div className="scene-title">⛰️ Parked UPHILL with a curb — which way do you turn wheels?</div>
      <svg viewBox="0 0 400 180" className="scene-svg">
        {/* Hill (angled road) */}
        <polygon points="0,160 400,100 400,180 0,180" fill="#333" />
        {/* Curb */}
        <line x1="0" y1="155" x2="400" y2="95" stroke="#aaa" strokeWidth="5" />

        {/* Uphill arrow */}
        <text x="350" y="88" fill="#888" fontSize="14" fontFamily="Inter">⬆ UPHILL</text>

        {correct === null && (
          <>
            <CarWithEyes x={200} y={127} rotation={-8.5} color="#6688ff" mood="worried" label="Which way??" />
          </>
        )}
        {correct === true && (
          <>
            <CarWithEyes x={200} y={127} rotation={-8.5} color="#44cc88" mood="happy" wheelTurn={-30} />
            <text x={200} y={170} textAnchor="middle" fill="#44cc88" fontSize="11" fontWeight="bold" fontFamily="Inter">
              Wheels LEFT (away from curb) — curb catches the car! ✅
            </text>
          </>
        )}
        {correct === false && (
          <>
            <CarWithEyes x={200} y={127} rotation={-8.5} color="#ff6644" mood="scared" wheelTurn={30} />
            <text x={200} y={170} textAnchor="middle" fill="#ff4444" fontSize="11" fontWeight="bold" fontFamily="Inter">
              Wrong way! Car would roll into traffic! 😬
            </text>
          </>
        )}
      </svg>
      {correct === null && (
        <div className="scene-buttons">
          <button className="scene-btn correct-btn" onClick={() => setCorrect(true)}>⬅ Turn LEFT (away from curb)</button>
          <button className="scene-btn wrong-btn" onClick={() => setCorrect(false)}>Turn RIGHT (toward curb) ➡</button>
        </div>
      )}
      {correct !== null && (
        <button className="scene-btn reset-btn" onClick={() => setCorrect(null)}>Try Again</button>
      )}
    </div>
  );
}

// ─── SCENE: HILL PARKING (DOWNHILL WITH CURB) ───────────────
export function HillParkingDownhill() {
  const [correct, setCorrect] = useState(null);

  return (
    <div className="parking-scene">
      <div className="scene-title">⛰️ Parked DOWNHILL with a curb — which way?</div>
      <svg viewBox="0 0 400 180" className="scene-svg">
        <polygon points="0,100 400,160 400,180 0,180" fill="#333" />
        <line x1="0" y1="95" x2="400" y2="155" stroke="#aaa" strokeWidth="5" />

        <text x="340" y="168" fill="#888" fontSize="14" fontFamily="Inter">⬇ DOWNHILL</text>

        {correct === null && (
          <CarWithEyes x={200} y={127} rotation={8.5} color="#6688ff" mood="worried" label="Which way??" />
        )}
        {correct === true && (
          <>
            <CarWithEyes x={200} y={127} rotation={8.5} color="#44cc88" mood="happy" wheelTurn={30} />
            <text x={200} y={175} textAnchor="middle" fill="#44cc88" fontSize="11" fontWeight="bold" fontFamily="Inter">
              Wheels RIGHT (toward curb) — curb catches the car! ✅
            </text>
          </>
        )}
        {correct === false && (
          <>
            <CarWithEyes x={200} y={127} rotation={8.5} color="#ff6644" mood="scared" wheelTurn={-30} />
            <text x={200} y={175} textAnchor="middle" fill="#ff4444" fontSize="11" fontWeight="bold" fontFamily="Inter">
              Wrong! Car would roll into traffic! 😬
            </text>
          </>
        )}
      </svg>
      {correct === null && (
        <div className="scene-buttons">
          <button className="scene-btn wrong-btn" onClick={() => setCorrect(false)}>⬅ Turn LEFT (away from curb)</button>
          <button className="scene-btn correct-btn" onClick={() => setCorrect(true)}>Turn RIGHT (toward curb) ➡</button>
        </div>
      )}
      {correct !== null && (
        <button className="scene-btn reset-btn" onClick={() => setCorrect(null)}>Try Again</button>
      )}
    </div>
  );
}

// ─── SCENE: NO CURB PARKING ─────────────────────────────────
export function NoCurbParking() {
  const [correct, setCorrect] = useState(null);

  return (
    <div className="parking-scene">
      <div className="scene-title">🏔️ On a hill with NO curb — where do wheels go?</div>
      <svg viewBox="0 0 400 180" className="scene-svg">
        <polygon points="0,160 400,100 400,180 0,180" fill="#333" />
        {/* Grassy shoulder */}
        <polygon points="0,155 400,95 400,90 0,150" fill="#2d5a1e" />
        {/* No curb label */}
        <text x="60" y="148" fill="#6b8f5e" fontSize="10" fontFamily="Inter">grass shoulder (no curb)</text>

        {correct === null && (
          <CarWithEyes x={200} y={127} rotation={-8.5} color="#6688ff" mood="worried" label="No curb... 🤔" />
        )}
        {correct === true && (
          <>
            <CarWithEyes x={200} y={127} rotation={-8.5} color="#44cc88" mood="happy" wheelTurn={30} />
            <text x={200} y={172} textAnchor="middle" fill="#44cc88" fontSize="11" fontWeight="bold" fontFamily="Inter">
              Wheels RIGHT (toward shoulder) — rolls off road, not into traffic! ✅
            </text>
          </>
        )}
        {correct === false && (
          <>
            <CarWithEyes x={200} y={127} rotation={-8.5} color="#ff6644" mood="scared" wheelTurn={-30} />
            <text x={200} y={172} textAnchor="middle" fill="#ff4444" fontSize="11" fontWeight="bold" fontFamily="Inter">
              No curb to catch you! Car rolls into traffic! 😱
            </text>
          </>
        )}
      </svg>
      {correct === null && (
        <div className="scene-buttons">
          <button className="scene-btn wrong-btn" onClick={() => setCorrect(false)}>⬅ Turn LEFT</button>
          <button className="scene-btn correct-btn" onClick={() => setCorrect(true)}>Turn RIGHT (toward shoulder) ➡</button>
        </div>
      )}
      {correct !== null && (
        <button className="scene-btn reset-btn" onClick={() => setCorrect(null)}>Try Again</button>
      )}
    </div>
  );
}

// ─── SCENE: DOUBLE PARKING ──────────────────────────────────
export function DoubleParkingScene() {
  const [angry, setAngry] = useState(false);

  return (
    <div className="parking-scene" onClick={() => setAngry(!angry)}>
      <div className="scene-title">🚫 Double Parking — Always Illegal!</div>
      <div className="scene-hint">(click to see the chaos)</div>
      <svg viewBox="0 0 400 160" className="scene-svg">
        <rect x="0" y="80" width="400" height="60" fill="#333" />
        <line x1="0" y1="110" x2="400" y2="110" stroke="#ffcc00" strokeWidth="2" strokeDasharray="12,8" />
        <rect x="0" y="75" width="400" height="8" fill="#888" rx="1" />

        {/* Legally parked car */}
        <CarWithEyes x={120} y={95} color="#44cc88" mood={angry ? 'scared' : 'happy'} />

        {/* Double-parked car blocking them */}
        <CarWithEyes x={120} y={120} color="#ff6644" mood="smug" />

        {angry && (
          <>
            {/* Honking cars behind */}
            <CarWithEyes x={260} y={120} color="#ffaa33" mood="scared" />
            <text x={300} y={108} fill="#ff4444" fontSize="14" fontWeight="bold">HONK! 🔊</text>
            <text x={260} y={150} textAnchor="middle" fill="#ffaa33" fontSize="9" fontFamily="Inter">
              I can't get around!!
            </text>

            <text x={120} y={150} textAnchor="middle" fill="#44cc88" fontSize="9" fontFamily="Inter">
              I'M TRAPPED! 😤
            </text>

            <text x={120} y={70} textAnchor="middle" fill="#ff6644" fontSize="9" fontFamily="Inter">
              "Just 5 minutes!" 🙄
            </text>
          </>
        )}
      </svg>
    </div>
  );
}

// ─── SCENE: HANDICAPPED SPOT ────────────────────────────────
export function HandicappedScene() {
  const [busted, setBusted] = useState(false);

  return (
    <div className="parking-scene" onClick={() => setBusted(!busted)}>
      <div className="scene-title">♿ Handicapped Spaces — Up to $500 Fine!</div>
      <div className="scene-hint">(click to see consequences)</div>
      <svg viewBox="0 0 400 160" className="scene-svg">
        <rect x="0" y="80" width="400" height="60" fill="#333" />
        <rect x="0" y="75" width="400" height="8" fill="#888" rx="1" />

        {/* Parking spot with blue lines */}
        <rect x="140" y="78" width="80" height="4" fill="#003da5" />
        <rect x="140" y="78" width="2" height="62" fill="#003da5" />
        <rect x="218" y="78" width="2" height="62" fill="#003da5" />

        {/* Handicapped symbol on ground */}
        <circle cx="180" cy={100} r="12" fill="#003da5" />
        <text x="180" y="105" textAnchor="middle" fill="#fff" fontSize="16">♿</text>

        {/* Sign post */}
        <rect x="146" y="30" width="3" height="50" fill="#888" />
        <rect x="136" y="25" width="24" height="22" rx="2" fill="#003da5" stroke="#fff" strokeWidth="1" />
        <text x="148" y="40" fill="#fff" fontSize="12">♿</text>

        {!busted && (
          <CarWithEyes x={180} y={105} color="#ff6644" mood="smug" label="Nobody will notice..." />
        )}
        {busted && (
          <>
            <CarWithEyes x={180} y={105} color="#ff6644" mood="scared" />
            {/* Police car */}
            <g className="police-flash">
              <CarWithEyes x={310} y={105} color="#111" mood="smug" />
              <rect x="295" y={68} width="10" height="6" rx="2" fill="#ff0000" className="police-red" />
              <rect x="310" y={68} width="10" height="6" rx="2" fill="#0044ff" className="police-blue" />
            </g>
            <text x={180} y={140} textAnchor="middle" fill="#ff4444" fontSize="12" fontWeight="bold" fontFamily="Inter">
              $500 FINE! 💸
            </text>
            <text x={310} y={140} textAnchor="middle" fill="#8888ff" fontSize="9" fontFamily="Inter">
              Gotcha! 👮
            </text>
          </>
        )}
      </svg>
    </div>
  );
}
