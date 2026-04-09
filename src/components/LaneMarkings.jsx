import './LaneMarkings.css';

export function LaneMarkingDiagram() {
  return (
    <div className="lane-diagram-wrapper">
      <div className="scene-title">🛣️ Lane Markings Explained</div>

      <svg viewBox="0 0 400 320" className="lane-diagram-svg">
        {/* Background / grass */}
        <rect x="0" y="0" width="400" height="320" fill="#1a2a12" rx="8" />

        {/* ═══ SECTION 1: Yellow lines (opposite traffic) ═══ */}
        <text x="200" y="20" textAnchor="middle" fill="#ffcc00" fontSize="11" fontWeight="bold">
          YELLOW = Opposite Directions
        </text>

        {/* Double yellow (no passing) */}
        <rect x="20" y="30" width="110" height="60" fill="#444" rx="3" />
        <line x1="75" y1="30" x2="75" y2="90" stroke="#ffcc00" strokeWidth="2" />
        <line x1="79" y1="30" x2="79" y2="90" stroke="#ffcc00" strokeWidth="2" />
        <text x="42" y="55" fill="#aaa" fontSize="7">← CARS</text>
        <text x="88" y="55" fill="#aaa" fontSize="7">CARS →</text>
        <text x="75" y="106" textAnchor="middle" fill="#ccc" fontSize="9" fontWeight="bold">
          Double Yellow
        </text>
        <text x="75" y="118" textAnchor="middle" fill="#ff6666" fontSize="8">
          NO PASSING
        </text>

        {/* Broken yellow (can pass) */}
        <rect x="145" y="30" width="110" height="60" fill="#444" rx="3" />
        <line x1="200" y1="30" x2="200" y2="90" stroke="#ffcc00" strokeWidth="2" strokeDasharray="8,6" />
        <text x="162" y="55" fill="#aaa" fontSize="7">← CARS</text>
        <text x="212" y="55" fill="#aaa" fontSize="7">CARS →</text>
        <text x="200" y="106" textAnchor="middle" fill="#ccc" fontSize="9" fontWeight="bold">
          Broken Yellow
        </text>
        <text x="200" y="118" textAnchor="middle" fill="#44cc88" fontSize="8">
          MAY PASS
        </text>

        {/* Solid + broken */}
        <rect x="270" y="30" width="110" height="60" fill="#444" rx="3" />
        <line x1="323" y1="30" x2="323" y2="90" stroke="#ffcc00" strokeWidth="2" />
        <line x1="327" y1="30" x2="327" y2="90" stroke="#ffcc00" strokeWidth="2" strokeDasharray="8,6" />
        <text x="290" y="50" fill="#ff6666" fontSize="7">CAN'T</text>
        <text x="290" y="60" fill="#ff6666" fontSize="7">PASS</text>
        <text x="350" y="50" fill="#44cc88" fontSize="7">CAN</text>
        <text x="350" y="60" fill="#44cc88" fontSize="7">PASS</text>
        <text x="325" y="106" textAnchor="middle" fill="#ccc" fontSize="9" fontWeight="bold">
          Solid + Broken
        </text>
        <text x="325" y="118" textAnchor="middle" fill="#818cf8" fontSize="8">
          Broken side can pass
        </text>

        {/* ═══ SECTION 2: White lines (same direction) ═══ */}
        <text x="200" y="148" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="bold">
          WHITE = Same Direction
        </text>

        {/* Broken white */}
        <rect x="60" y="158" width="120" height="60" fill="#444" rx="3" />
        <line x1="100" y1="158" x2="100" y2="218" stroke="#fff" strokeWidth="2" strokeDasharray="8,6" />
        <line x1="140" y1="158" x2="140" y2="218" stroke="#fff" strokeWidth="2" strokeDasharray="8,6" />
        {/* Cars going same direction */}
        <text x="75" y="193" fill="#aaa" fontSize="7">→</text>
        <text x="115" y="193" fill="#aaa" fontSize="7">→</text>
        <text x="155" y="193" fill="#aaa" fontSize="7">→</text>
        <text x="120" y="234" textAnchor="middle" fill="#ccc" fontSize="9" fontWeight="bold">
          Broken White
        </text>
        <text x="120" y="246" textAnchor="middle" fill="#44cc88" fontSize="8">
          Lane changes OK
        </text>

        {/* Solid white */}
        <rect x="220" y="158" width="120" height="60" fill="#444" rx="3" />
        <line x1="260" y1="158" x2="260" y2="218" stroke="#fff" strokeWidth="2" />
        <line x1="300" y1="158" x2="300" y2="218" stroke="#fff" strokeWidth="2" />
        <text x="235" y="193" fill="#aaa" fontSize="7">→</text>
        <text x="275" y="193" fill="#aaa" fontSize="7">→</text>
        <text x="315" y="193" fill="#aaa" fontSize="7">→</text>
        <text x="280" y="234" textAnchor="middle" fill="#ccc" fontSize="9" fontWeight="bold">
          Solid White
        </text>
        <text x="280" y="246" textAnchor="middle" fill="#ff6666" fontSize="8">
          Stay in your lane!
        </text>

        {/* ═══ SECTION 3: Turn lane ═══ */}
        <text x="200" y="274" textAnchor="middle" fill="#ffcc00" fontSize="11" fontWeight="bold">
          Center Turn Lane
        </text>
        <rect x="60" y="282" width="280" height="30" fill="#444" rx="3" />
        {/* Outer solid yellow */}
        <line x1="148" y1="282" x2="148" y2="312" stroke="#ffcc00" strokeWidth="2" />
        <line x1="252" y1="282" x2="252" y2="312" stroke="#ffcc00" strokeWidth="2" />
        {/* Inner broken yellow */}
        <line x1="152" y1="282" x2="152" y2="312" stroke="#ffcc00" strokeWidth="2" strokeDasharray="6,4" />
        <line x1="248" y1="282" x2="248" y2="312" stroke="#ffcc00" strokeWidth="2" strokeDasharray="6,4" />
        {/* Turn arrows */}
        <text x="200" y="302" textAnchor="middle" fill="#ffcc00" fontSize="12">
          ⟵ LEFT TURNS ONLY ⟶
        </text>
        <text x="105" y="300" fill="#aaa" fontSize="7">→ traffic</text>
        <text x="270" y="300" fill="#aaa" fontSize="7">traffic ←</text>
      </svg>
    </div>
  );
}
