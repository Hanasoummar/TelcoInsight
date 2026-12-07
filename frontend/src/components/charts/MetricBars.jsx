import { metrics, pct } from "../../config/metrics";

export default function MetricBars() {
  return (
    <ul className="metric-bars">
      {metrics.map((m) => (
        <li key={m.key}>
          <span className="mb-label">{m.label}</span>
          <span className="mb-track" aria-hidden="true">
            <span className="mb-fill" style={{ width: `${m.value}%` }} />
          </span>
          <strong className="mb-value">{pct(m.value)}</strong>
        </li>
      ))}
    </ul>
  );
}
