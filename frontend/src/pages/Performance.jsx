import Icon from "../components/Icon";
import MetricBars from "../components/charts/MetricBars";
import ConfusionMatrix from "../components/charts/ConfusionMatrix";
import RocCurve from "../components/charts/RocCurve";
import { metrics, metric, pct, THRESHOLD, model } from "../config/metrics";
import { evaluation } from "../config/evaluation";

const definitions = [
  ["Accuracy", "Share of all customers classified correctly. When churners are fewer than non-churners, accuracy alone can hide weak detection."],
  ["Precision", "Of the customers flagged as likely to churn, the share who actually churned. Low precision means retention effort goes to customers who would have stayed."],
  ["Recall", "Of the customers who actually churned, the share the model caught. Low recall means churners go unnoticed."],
  ["F1-score", "A single score that balances precision and recall."],
  ["ROC-AUC", "How well the model ranks churners above non-churners across all thresholds. It is not accuracy, and it does not depend on the threshold."],
];

export default function Performance() {
  const precision = metric("precision").value;
  const recall = metric("recall").value;
  const rocAuc = metric("rocAuc").value;

  return (
    <>
      <section className="metric-row" aria-label="Test set metrics">
        {metrics.map((m) => (
          <div key={m.key} className="metric-tile">
            <strong>{pct(m.value)}</strong>
            <span>{m.label}</span>
          </div>
        ))}
        <div className="metric-tile threshold">
          <strong>{THRESHOLD.toFixed(2)}</strong>
          <span>Threshold</span>
        </div>
      </section>

      <section className="two-col">
        <div className="card">
          <h3><Icon name="performance" /> Classification metrics</h3>
          <p className="card-sub">Measured on the {model.evaluationData.toLowerCase()}.</p>
          <MetricBars />
        </div>

        <div className="card">
          <h3><Icon name="target" /> Precision and recall in practice</h3>
          <p className="card-sub">What the two numbers mean for a retention team.</p>
          <div className="pr-pair">
            <div className="pr-box">
              <strong>{pct(recall)}</strong>
              <span>Recall</span>
              <p>Roughly {Math.round(recall)} of every 100 customers who churn are flagged by the model.</p>
            </div>
            <div className="pr-box">
              <strong>{pct(precision)}</strong>
              <span>Precision</span>
              <p>Roughly {Math.round(precision)} of every 100 flagged customers actually churn. The rest would have stayed.</p>
            </div>
          </div>
          <p className="note-box">
            <Icon name="gauge" size={16} />
            Raising the threshold above {THRESHOLD.toFixed(2)} flags fewer customers and generally raises
            precision at the cost of recall. Lowering it does the opposite.
          </p>
        </div>
      </section>

      <section className="two-col">
            <div className="card">
              <h3>ROC curve</h3>
              <p className="card-sub">
                Trade-off between catching churners and raising false alarms.
              </p>

              <RocCurve data={evaluation.roc} auc={rocAuc} />

              <p className="chart-caption">
                AUC {pct(rocAuc)}. The dashed line is a random classifier.
              </p>
            </div>

            <div className="card">
              <h3>Confusion matrix</h3>
              <p className="card-sub">
                Test-set predictions at the {THRESHOLD.toFixed(2)} threshold.
              </p>

              <ConfusionMatrix data={evaluation.confusion} />
            </div>
</section>

      <section className="two-col">
        <div className="card">
          <h3>Model information</h3>
          <dl className="info-list">
            <div><dt>Algorithm</dt><dd>{model.algorithm}</dd></div>
            <div><dt>Classification threshold</dt><dd>{THRESHOLD.toFixed(2)}</dd></div>
            <div><dt>Evaluation data</dt><dd>{model.evaluationData}</dd></div>
          </dl>
        </div>
        <div className="card">
          <h3>Reading the metrics</h3>
          <dl className="def-list">
            {definitions.map(([t, d]) => (
              <div key={t}><dt>{t}</dt><dd>{d}</dd></div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
