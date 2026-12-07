export default function ConfusionMatrix({ data }) {
  const { tn, fp, fn, tp } = data;
  const total = tn + fp + fn + tp;
  const cell = (n, label, tone) => (
    <div className={`cm-cell ${tone}`}>
      <strong>{n.toLocaleString()}</strong>
      <span>{label}</span>
      <small>{total ? ((n / total) * 100).toFixed(1) : "0.0"}% of test set</small>
    </div>
  );
  return (
    <div className="cm" role="group" aria-label="Confusion matrix">
      <span className="cm-axis cm-top">Predicted: no churn</span>
      <span className="cm-axis cm-top">Predicted: churn</span>
      <span className="cm-axis cm-side">Actual: no churn</span>
      {cell(tn, "True negatives", "good")}
      {cell(fp, "False positives", "bad")}
      <span className="cm-axis cm-side">Actual: churn</span>
      {cell(fn, "False negatives", "bad")}
      {cell(tp, "True positives", "good")}
    </div>
  );
}
