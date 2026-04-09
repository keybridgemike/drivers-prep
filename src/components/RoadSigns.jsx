import './RoadSigns.css';

// ─── STOP SIGN ──────────────────────────────────────────────
export function StopSign({ size = 120 }) {
  return (
    <svg className="road-sign" viewBox="0 0 120 120" width={size} height={size}>
      <polygon
        points="60,5 100,22 115,60 100,98 60,115 20,98 5,60 20,22"
        fill="#cc0000" stroke="#fff" strokeWidth="4"
      />
      <text x="60" y="67" textAnchor="middle" fill="#fff"
        fontFamily="Arial Black, sans-serif" fontSize="28" fontWeight="900">
        STOP
      </text>
    </svg>
  );
}

// ─── YIELD SIGN ─────────────────────────────────────────────
export function YieldSign({ size = 120 }) {
  return (
    <svg className="road-sign" viewBox="0 0 120 120" width={size} height={size}>
      <polygon points="60,10 110,110 10,110" fill="#fff" stroke="#cc0000" strokeWidth="6" />
      <polygon points="60,30 95,100 25,100" fill="#fff" stroke="#cc0000" strokeWidth="3" />
      <text x="60" y="88" textAnchor="middle" fill="#cc0000"
        fontFamily="Arial Black, sans-serif" fontSize="18" fontWeight="900">
        YIELD
      </text>
    </svg>
  );
}

// ─── WARNING / DIAMOND SIGN ─────────────────────────────────
export function WarningSign({ size = 120, text = '!' }) {
  return (
    <svg className="road-sign" viewBox="0 0 120 120" width={size} height={size}>
      <rect x="16" y="16" width="88" height="88" rx="4"
        transform="rotate(45 60 60)" fill="#ffcc00" stroke="#111" strokeWidth="3" />
      <text x="60" y="70" textAnchor="middle" fill="#111"
        fontFamily="Arial Black, sans-serif" fontSize="32" fontWeight="900">
        {text}
      </text>
    </svg>
  );
}

// ─── CURVE WARNING ──────────────────────────────────────────
export function CurveSign({ size = 120 }) {
  return (
    <svg className="road-sign" viewBox="0 0 120 120" width={size} height={size}>
      <rect x="16" y="16" width="88" height="88" rx="4"
        transform="rotate(45 60 60)" fill="#ffcc00" stroke="#111" strokeWidth="3" />
      <path d="M40,85 Q40,45 70,45 L75,45" fill="none" stroke="#111" strokeWidth="6" strokeLinecap="round" />
      <polygon points="70,35 85,45 70,55" fill="#111" />
    </svg>
  );
}

// ─── SPEED LIMIT SIGN ───────────────────────────────────────
export function SpeedLimitSign({ speed = 25, size = 100 }) {
  return (
    <svg className="road-sign" viewBox="0 0 80 110" width={size * 0.73} height={size}>
      <rect x="2" y="2" width="76" height="106" rx="4" fill="#fff" stroke="#111" strokeWidth="3" />
      <text x="40" y="28" textAnchor="middle" fill="#111"
        fontFamily="Arial, sans-serif" fontSize="11" fontWeight="700">
        SPEED
      </text>
      <text x="40" y="42" textAnchor="middle" fill="#111"
        fontFamily="Arial, sans-serif" fontSize="11" fontWeight="700">
        LIMIT
      </text>
      <text x="40" y="82" textAnchor="middle" fill="#111"
        fontFamily="Arial Black, sans-serif" fontSize="38" fontWeight="900">
        {speed}
      </text>
    </svg>
  );
}

// ─── SCHOOL ZONE SIGN (PENTAGON) ────────────────────────────
export function SchoolZoneSign({ size = 120 }) {
  return (
    <svg className="road-sign" viewBox="0 0 120 130" width={size} height={size * 1.08}>
      <polygon points="60,5 115,40 100,125 20,125 5,40"
        fill="#c8e632" stroke="#111" strokeWidth="3" />
      <text x="60" y="55" textAnchor="middle" fill="#111"
        fontFamily="Arial, sans-serif" fontSize="14" fontWeight="700">
        SCHOOL
      </text>
      {/* Pedestrian figures */}
      <g transform="translate(32, 58) scale(0.7)">
        {/* Adult figure */}
        <circle cx="25" cy="8" r="6" fill="#111" />
        <line x1="25" y1="14" x2="25" y2="38" stroke="#111" strokeWidth="3" strokeLinecap="round" />
        <line x1="25" y1="22" x2="14" y2="32" stroke="#111" strokeWidth="3" strokeLinecap="round" />
        <line x1="25" y1="22" x2="36" y2="32" stroke="#111" strokeWidth="3" strokeLinecap="round" />
        <line x1="25" y1="38" x2="15" y2="52" stroke="#111" strokeWidth="3" strokeLinecap="round" />
        <line x1="25" y1="38" x2="35" y2="52" stroke="#111" strokeWidth="3" strokeLinecap="round" />
        {/* Child figure */}
        <circle cx="55" cy="16" r="5" fill="#111" />
        <line x1="55" y1="21" x2="55" y2="38" stroke="#111" strokeWidth="3" strokeLinecap="round" />
        <line x1="55" y1="27" x2="46" y2="35" stroke="#111" strokeWidth="3" strokeLinecap="round" />
        <line x1="55" y1="27" x2="38" y2="30" stroke="#111" strokeWidth="3" strokeLinecap="round" />
        <line x1="55" y1="38" x2="47" y2="52" stroke="#111" strokeWidth="3" strokeLinecap="round" />
        <line x1="55" y1="38" x2="63" y2="52" stroke="#111" strokeWidth="3" strokeLinecap="round" />
      </g>
    </svg>
  );
}

// ─── RAILROAD CROSSING (ROUND) ──────────────────────────────
export function RailroadSign({ size = 120 }) {
  return (
    <svg className="road-sign" viewBox="0 0 120 120" width={size} height={size}>
      <circle cx="60" cy="60" r="55" fill="#ffcc00" stroke="#111" strokeWidth="3" />
      <text x="60" y="50" textAnchor="middle" fill="#111"
        fontFamily="Arial Black, sans-serif" fontSize="36" fontWeight="900">
        RR
      </text>
      <line x1="20" y1="72" x2="100" y2="72" stroke="#111" strokeWidth="4" />
      <text x="15" y="68" fill="#111" fontFamily="Arial Black" fontSize="24">X</text>
      <text x="92" y="68" fill="#111" fontFamily="Arial Black" fontSize="24">X</text>
    </svg>
  );
}

// ─── CROSSBUCK ──────────────────────────────────────────────
export function CrossbuckSign({ size = 120 }) {
  return (
    <svg className="road-sign" viewBox="0 0 140 100" width={size * 1.17} height={size * 0.83}>
      <line x1="10" y1="10" x2="130" y2="90" stroke="#fff" strokeWidth="14" />
      <line x1="130" y1="10" x2="10" y2="90" stroke="#fff" strokeWidth="14" />
      <line x1="10" y1="10" x2="130" y2="90" stroke="#111" strokeWidth="10" />
      <line x1="130" y1="10" x2="10" y2="90" stroke="#111" strokeWidth="10" />
      <text x="70" y="38" textAnchor="middle" fill="#fff"
        fontFamily="Arial, sans-serif" fontSize="11" fontWeight="700">
        RAIL
      </text>
      <text x="70" y="72" textAnchor="middle" fill="#fff"
        fontFamily="Arial, sans-serif" fontSize="11" fontWeight="700">
        ROAD
      </text>
    </svg>
  );
}

// ─── DO NOT ENTER ───────────────────────────────────────────
export function DoNotEnterSign({ size = 120 }) {
  return (
    <svg className="road-sign" viewBox="0 0 120 120" width={size} height={size}>
      <rect x="4" y="20" width="112" height="80" rx="6" fill="#cc0000" stroke="#fff" strokeWidth="4" />
      <rect x="14" y="44" width="92" height="32" rx="2" fill="#fff" />
      <text x="60" y="66" textAnchor="middle" fill="#cc0000"
        fontFamily="Arial Black, sans-serif" fontSize="14" fontWeight="900">
        DO NOT
      </text>
      <text x="60" y="110" textAnchor="middle" fill="#cc0000"
        fontFamily="Arial Black, sans-serif" fontSize="14" fontWeight="900">
        ENTER
      </text>
    </svg>
  );
}

// ─── WRONG WAY ──────────────────────────────────────────────
export function WrongWaySign({ size = 120 }) {
  return (
    <svg className="road-sign" viewBox="0 0 120 80" width={size} height={size * 0.67}>
      <rect x="3" y="3" width="114" height="74" rx="5" fill="#cc0000" stroke="#fff" strokeWidth="4" />
      <text x="60" y="50" textAnchor="middle" fill="#fff"
        fontFamily="Arial Black, sans-serif" fontSize="22" fontWeight="900">
        WRONG
      </text>
      <text x="60" y="70" textAnchor="middle" fill="#fff"
        fontFamily="Arial Black, sans-serif" fontSize="16" fontWeight="900">
        WAY
      </text>
    </svg>
  );
}

// ─── ONE WAY ────────────────────────────────────────────────
export function OneWaySign({ size = 120 }) {
  return (
    <svg className="road-sign" viewBox="0 0 160 50" width={size * 1.33} height={size * 0.42}>
      <rect x="2" y="2" width="156" height="46" rx="3" fill="#111" stroke="#fff" strokeWidth="3" />
      <text x="60" y="33" textAnchor="middle" fill="#fff"
        fontFamily="Arial Black, sans-serif" fontSize="20" fontWeight="900">
        ONE WAY
      </text>
      <polygon points="130,25 145,12 145,38" fill="#fff" />
    </svg>
  );
}

// ─── CONSTRUCTION SIGN ──────────────────────────────────────
export function ConstructionSign({ size = 120, text = 'ROAD WORK' }) {
  return (
    <svg className="road-sign" viewBox="0 0 120 120" width={size} height={size}>
      <rect x="16" y="16" width="88" height="88" rx="4"
        transform="rotate(45 60 60)" fill="#ff8c00" stroke="#111" strokeWidth="3" />
      <text x="60" y="57" textAnchor="middle" fill="#111"
        fontFamily="Arial, sans-serif" fontSize="13" fontWeight="700">
        ROAD
      </text>
      <text x="60" y="73" textAnchor="middle" fill="#111"
        fontFamily="Arial, sans-serif" fontSize="13" fontWeight="700">
        WORK
      </text>
    </svg>
  );
}

// ─── GUIDE SIGN (GREEN) ─────────────────────────────────────
export function GuideSign({ size = 120 }) {
  return (
    <svg className="road-sign" viewBox="0 0 180 60" width={size * 1.5} height={size * 0.5}>
      <rect x="2" y="2" width="176" height="56" rx="4" fill="#006b3f" stroke="#fff" strokeWidth="3" />
      <text x="90" y="26" textAnchor="middle" fill="#fff"
        fontFamily="Arial, sans-serif" fontSize="14" fontWeight="700">
        Richmond
      </text>
      <text x="160" y="26" textAnchor="end" fill="#fff"
        fontFamily="Arial, sans-serif" fontSize="13" fontWeight="700">
        42
      </text>
      <text x="90" y="48" textAnchor="middle" fill="#fff"
        fontFamily="Arial, sans-serif" fontSize="14" fontWeight="700">
        Charlottesville
      </text>
      <text x="160" y="48" textAnchor="end" fill="#fff"
        fontFamily="Arial, sans-serif" fontSize="13" fontWeight="700">
        78
      </text>
    </svg>
  );
}

// ─── SERVICE SIGN (BLUE) ────────────────────────────────────
export function ServiceSign({ size = 100 }) {
  return (
    <svg className="road-sign" viewBox="0 0 100 100" width={size} height={size}>
      <rect x="2" y="2" width="96" height="96" rx="6" fill="#003da5" stroke="#fff" strokeWidth="3" />
      <text x="50" y="35" textAnchor="middle" fill="#fff" fontFamily="Arial" fontSize="28">⛽</text>
      <text x="50" y="60" textAnchor="middle" fill="#fff"
        fontFamily="Arial, sans-serif" fontSize="12" fontWeight="700">
        GAS
      </text>
      <text x="50" y="80" textAnchor="middle" fill="#fff"
        fontFamily="Arial, sans-serif" fontSize="10" fontWeight="500">
        NEXT EXIT
      </text>
    </svg>
  );
}

// ─── RECREATION SIGN (BROWN) ────────────────────────────────
export function RecreationSign({ size = 100 }) {
  return (
    <svg className="road-sign" viewBox="0 0 120 80" width={size * 1.2} height={size * 0.8}>
      <rect x="2" y="2" width="116" height="76" rx="4" fill="#593d29" stroke="#fff" strokeWidth="3" />
      <text x="60" y="35" textAnchor="middle" fill="#fff" fontFamily="Arial" fontSize="22">🏕️</text>
      <text x="60" y="58" textAnchor="middle" fill="#fff"
        fontFamily="Arial, sans-serif" fontSize="12" fontWeight="700">
        STATE PARK
      </text>
      <text x="60" y="72" textAnchor="middle" fill="#fff"
        fontFamily="Arial, sans-serif" fontSize="10">
        2 MILES
      </text>
    </svg>
  );
}

// ─── NO U-TURN ──────────────────────────────────────────────
export function NoUTurnSign({ size = 110 }) {
  return (
    <svg className="road-sign" viewBox="0 0 110 110" width={size} height={size}>
      <circle cx="55" cy="55" r="50" fill="#fff" stroke="#cc0000" strokeWidth="5" />
      <path d="M42,75 L42,45 Q42,30 55,30 Q68,30 68,45 L68,55" fill="none" stroke="#111" strokeWidth="5" strokeLinecap="round" />
      <polygon points="60,48 68,60 76,48" fill="#111" />
      <line x1="20" y1="90" x2="90" y2="20" stroke="#cc0000" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

// ─── PEDESTRIAN CROSSING SIGN ───────────────────────────────
export function PedestrianSign({ size = 120 }) {
  return (
    <svg className="road-sign" viewBox="0 0 120 120" width={size} height={size}>
      <rect x="16" y="16" width="88" height="88" rx="4"
        transform="rotate(45 60 60)" fill="#c8e632" stroke="#111" strokeWidth="3" />
      <g transform="translate(40, 25) scale(0.9)">
        <circle cx="22" cy="8" r="6" fill="#111" />
        <line x1="22" y1="14" x2="22" y2="42" stroke="#111" strokeWidth="4" strokeLinecap="round" />
        <line x1="22" y1="24" x2="10" y2="36" stroke="#111" strokeWidth="3" strokeLinecap="round" />
        <line x1="22" y1="24" x2="34" y2="18" stroke="#111" strokeWidth="3" strokeLinecap="round" />
        <line x1="22" y1="42" x2="10" y2="58" stroke="#111" strokeWidth="3" strokeLinecap="round" />
        <line x1="22" y1="42" x2="34" y2="58" stroke="#111" strokeWidth="3" strokeLinecap="round" />
      </g>
      {/* Crosswalk lines */}
      <line x1="38" y1="98" x2="82" y2="98" stroke="#111" strokeWidth="3" />
      <line x1="40" y1="93" x2="80" y2="93" stroke="#111" strokeWidth="2" strokeDasharray="4,4" />
    </svg>
  );
}

// ─── MERGE SIGN ─────────────────────────────────────────────
export function MergeSign({ size = 120 }) {
  return (
    <svg className="road-sign" viewBox="0 0 120 120" width={size} height={size}>
      <rect x="16" y="16" width="88" height="88" rx="4"
        transform="rotate(45 60 60)" fill="#ffcc00" stroke="#111" strokeWidth="3" />
      <line x1="60" y1="35" x2="60" y2="90" stroke="#111" strokeWidth="5" strokeLinecap="round" />
      <line x1="82" y1="45" x2="60" y2="65" stroke="#111" strokeWidth="5" strokeLinecap="round" />
      <polygon points="56,35 60,25 64,35" fill="#111" />
    </svg>
  );
}

// ─── Fire Hydrant Parking Illustration ──────────────────────
export function FireHydrant({ size = 80 }) {
  return (
    <svg className="road-sign" viewBox="0 0 60 80" width={size * 0.75} height={size}>
      <rect x="20" y="20" width="20" height="50" rx="3" fill="#cc0000" />
      <rect x="14" y="30" width="32" height="8" rx="2" fill="#cc0000" />
      <rect x="8" y="32" width="8" height="4" rx="1" fill="#cc0000" />
      <rect x="44" y="32" width="8" height="4" rx="1" fill="#cc0000" />
      <circle cx="30" cy="25" r="8" fill="#cc0000" stroke="#aa0000" strokeWidth="1" />
      <rect x="26" y="14" width="8" height="6" rx="2" fill="#cc0000" />
      <rect x="14" y="68" width="32" height="6" rx="2" fill="#888" />
    </svg>
  );
}
