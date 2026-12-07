import { useEffect, useState } from "react";

export default function Gauge({ probability, threshold, high }) {
  const target = Math.max(0, Math.min(1, probability)) * 100;
  const [shown, setShown] = useState(0);
  useEffect(() => {
    const id = requestAnimationFrame(() => setShown(target));
    return () => cancelAnimationFrame(id);
  }, [target]);

  const point = (r) => [100 - r * Math.cos(Math.PI * threshold), 100 - r * Math.sin(Math.PI * threshold)];
  const [ix, iy] = point(68);
  const [ox, oy] = point(92);
  const [lx, ly] = point(104);
  const arc = "M20 100 A80 80 0 0 1 180 100";
  return (
    <svg viewBox="0 0 200 122" className="gauge" role="img"
      aria-label={`Churn probability ${target.toFixed(2)} percent, threshold ${(threshold * 100).toFixed(0)} percent`}>
      <path d={arc} fill="none" stroke="#e3eaf3" strokeWidth="14" strokeLinecap="round" pathLength="100" />
      <path d={arc} fill="none" stroke={high ? "#dc2626" : "#16a34a"} strokeWidth="14" strokeLinecap="round"
        pathLength="100" strokeDasharray={`${shown} 100`} className="gauge-fill" />
      <line x1={ix} y1={iy} x2={ox} y2={oy} stroke="#0b1f44" strokeWidth="2.5" strokeLinecap="round" />
      <text x={lx} y={ly} textAnchor="middle" className="gauge-label" fill="#0b1f44">{threshold.toFixed(2)}</text>
      <text x="20" y="118" textAnchor="middle" className="gauge-tick">0%</text>
      <text x="180" y="118" textAnchor="middle" className="gauge-tick">100%</text>
    </svg>
  );
}
