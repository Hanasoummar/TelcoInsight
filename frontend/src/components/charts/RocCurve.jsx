
const S = 300, P = 36;
const x = (v) => P + v * (S - P - 12);
const y = (v) => S - P - v * (S - P - 12);

export default function RocCurve({ data, auc }) {
  const pts = data.fpr.map((f, i) => `${x(f).toFixed(1)},${y(data.tpr[i]).toFixed(1)}`);
  const line = `M${pts.join(" L")}`;
  const area = `${line} L${x(data.fpr[data.fpr.length - 1])},${y(0)} L${x(data.fpr[0])},${y(0)} Z`;
  const ticks = [0, 0.25, 0.5, 0.75, 1];
  return (
    <svg viewBox={`0 0 ${S} ${S}`} className="roc" role="img"
      aria-label={`ROC curve with AUC ${auc.toFixed(2)} percent`}>
      {ticks.map((t) => (
        <g key={t}>
          <line x1={x(0)} x2={x(1)} y1={y(t)} y2={y(t)} className="roc-grid" />
          <line x1={x(t)} x2={x(t)} y1={y(0)} y2={y(1)} className="roc-grid" />
          <text x={x(0) - 6} y={y(t) + 3} textAnchor="end" className="roc-tick">{t}</text>
          <text x={x(t)} y={y(0) + 14} textAnchor="middle" className="roc-tick">{t}</text>
        </g>
      ))}
      <line x1={x(0)} y1={y(0)} x2={x(1)} y2={y(1)} className="roc-diag" />
      <path d={area} className="roc-area" />
      <path d={line} className="roc-line" />
      <text x={x(0.5)} y={S - 4} textAnchor="middle" className="roc-axis">False positive rate</text>
      <text transform={`translate(10 ${y(0.5)}) rotate(-90)`} textAnchor="middle" className="roc-axis">True positive rate</text>
    </svg>
  );
}
