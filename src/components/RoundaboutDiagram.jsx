import { useState, useEffect } from 'react';
import './RoundaboutDiagram.css';

export function RoundaboutDiagram() {
  const [angle, setAngle] = useState(180);

  useEffect(() => {
    const timer = setInterval(() => {
      setAngle(a => (a - 1.5) % 360);
    }, 50);
    return () => clearInterval(timer);
  }, []);

  // Car position on circle
  const r = 65;
  const cx = 150, cy = 150;
  const rad = (angle * Math.PI) / 180;
  const carX = cx + r * Math.cos(rad);
  const carY = cy + r * Math.sin(rad);
  const carRotation = angle - 90;

  return (
    <div className="roundabout-wrapper">
      <div className="scene-title">🔄 Roundabout — Counter-Clockwise Flow</div>
      <svg viewBox="0 0 300 300" className="roundabout-svg">
        {/* Outer circle (road) */}
        <circle cx={cx} cy={cy} r="100" fill="#444" stroke="#555" strokeWidth="2" />
        {/* Inner island */}
        <circle cx={cx} cy={cy} r="40" fill="#2d5a1e" stroke="#4a8a3a" strokeWidth="2" />
        {/* Center decoration */}
        <circle cx={cx} cy={cy} r="15" fill="#3a7a2e" />

        {/* Direction arrows on road */}
        {[0, 90, 180, 270].map(a => {
          const ar = ((a - 45) * Math.PI) / 180;
          const ax = cx + 70 * Math.cos(ar);
          const ay = cy + 70 * Math.sin(ar);
          return (
            <text key={a} x={ax} y={ay} textAnchor="middle" dominantBaseline="central"
              fill="#888" fontSize="16" transform={`rotate(${a}, ${ax}, ${ay})`}>
              ↑
            </text>
          );
        })}

        {/* Entry roads */}
        <rect x={cx - 15} y="0" width="30" height="50" fill="#444" />
        <rect x={cx - 15} y="250" width="30" height="50" fill="#444" />
        <rect x="0" y={cy - 15} width="50" height="30" fill="#444" />
        <rect x="250" y={cy - 15} width="50" height="30" fill="#444" />

        {/* Yield triangles at entries */}
        <polygon points="135,55 150,45 165,55" fill="#ffcc00" stroke="#111" strokeWidth="1" />
        <polygon points="135,245 150,255 165,245" fill="#ffcc00" stroke="#111" strokeWidth="1" />
        <polygon points="55,135 45,150 55,165" fill="#ffcc00" stroke="#111" strokeWidth="1" />
        <polygon points="245,135 255,150 245,165" fill="#ffcc00" stroke="#111" strokeWidth="1" />

        {/* YIELD text */}
        <text x={cx} y="38" textAnchor="middle" fill="#ffcc00" fontSize="8" fontWeight="bold">YIELD</text>
        <text x={cx} y="268" textAnchor="middle" fill="#ffcc00" fontSize="8" fontWeight="bold">YIELD</text>
        <text x="36" y={cy + 3} textAnchor="middle" fill="#ffcc00" fontSize="8" fontWeight="bold">YIELD</text>
        <text x="264" y={cy + 3} textAnchor="middle" fill="#ffcc00" fontSize="8" fontWeight="bold">YIELD</text>

        {/* Animated car */}
        <g transform={`translate(${carX}, ${carY}) rotate(${carRotation})`}>
          <rect x="-10" y="-6" width="20" height="12" rx="3" fill="#4488ff" />
          <rect x="-5" y="-9" width="12" height="5" rx="2" fill="#4488ff" opacity="0.8" />
          {/* Eyes */}
          <circle cx="2" cy="-10" r="2" fill="#fff" />
          <circle cx="7" cy="-10" r="2" fill="#fff" />
          <circle cx="2.5" cy="-10" r="1" fill="#111" />
          <circle cx="7.5" cy="-10" r="1" fill="#111" />
        </g>

        {/* Counter-clockwise label */}
        <text x={cx} y={cy + 3} textAnchor="middle" fill="#6a9a5a" fontSize="8" fontWeight="bold">
          ↺
        </text>
      </svg>
      <p className="roundabout-caption">
        Yield to traffic from the <strong>left</strong> when entering. Keep moving counter-clockwise. Signal right to exit!
      </p>
    </div>
  );
}
