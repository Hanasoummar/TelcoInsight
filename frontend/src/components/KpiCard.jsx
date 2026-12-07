import Icon from "./Icon";

export default function KpiCard({ icon, label, value, note }) {
  return (
    <div className="kpi-card">
      <span className="kpi-icon"><Icon name={icon} size={20} /></span>
      <div className="kpi-body">
        <span className="kpi-label">{label}</span>
        <strong className="kpi-value">{value}</strong>
        {note && <small className="kpi-note">{note}</small>}
      </div>
    </div>
  );
}
