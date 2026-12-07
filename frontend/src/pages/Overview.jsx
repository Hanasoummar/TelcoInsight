import Icon from "../components/Icon";
import KpiCard from "../components/KpiCard";
import { allFields } from "../config/features";
import { THRESHOLD, metric, pct, model } from "../config/metrics";

const workflow = [
  { icon: "users", title: "Enter a customer profile", text: `${allFields.length} fields across customer, services and billing information.` },
  { icon: "server", title: "Send it to the API", text: "The FastAPI service validates the request and prepares the features." },
  { icon: "model", title: "Score with XGBoost", text: "The model estimates the probability that the customer will churn." },
  { icon: "gauge", title: "Apply the threshold", text: `A probability above ${THRESHOLD.toFixed(2)} is classified as likely to churn.` },
];

function DecisionScale() {
  const left = `${THRESHOLD * 100}%`;
  return (
    <div className="scale-panel">
      <h3>How a result is decided</h3>
      <p>Every prediction is a churn probability between 0 and 1, compared against one threshold.</p>
      <div className="scale" role="img"
        aria-label={`Probability scale from 0 to 1. Threshold at ${THRESHOLD.toFixed(2)}. Below is not likely to churn, above is likely to churn.`}>
        <div className="scale-bar">
          <span className="scale-low" style={{ width: left }} />
          <span className="scale-high" style={{ width: `${100 - THRESHOLD * 100}%` }} />
          <span className="scale-marker" style={{ left }} />
        </div>
        <div className="scale-ticks">
          <span>0.00</span>
          <span className="scale-thr" style={{ left }}>{THRESHOLD.toFixed(2)}</span>
          <span>1.00</span>
        </div>
        <div className="scale-legend">
          <span><i className="dot low" /> Unlikely to churn</span>
          <span><i className="dot high" /> Likely to churn</span>
        </div>
      </div>
    </div>
  );
}

export default function Overview({ setActivePage }) {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <h2>Know which customers are at risk of leaving</h2>
          <p>
            TelcoInsight scores a telecom customer&rsquo;s profile with an XGBoost model and returns a churn
            probability, so retention teams can decide where to focus first.
          </p>
          <div className="hero-actions">
            <button type="button" className="btn accent" onClick={() => setActivePage("prediction")}>
              Start prediction <Icon name="arrow" size={16} />
            </button>
            <button type="button" className="btn outline-light" onClick={() => setActivePage("performance")}>
              View model performance
            </button>
          </div>
        </div>
        <DecisionScale />
      </section>

      <section className="kpi-grid" aria-label="Model summary">
        <KpiCard icon="performance" label="ROC-AUC" value={pct(metric("rocAuc").value)} note="Ranking quality, not accuracy" />
        <KpiCard icon="target" label="Recall" value={pct(metric("recall").value)} note="Churners correctly identified" />
        <KpiCard icon="shield" label="Classification threshold" value={THRESHOLD.toFixed(2)} note="Probability cut-off" />
        <KpiCard icon="model" label="Algorithm" value={model.algorithm} note={model.family} />
      </section>

      <section className="two-col">
        <div className="card">
          <h3><Icon name="idea" /> Why churn prediction matters</h3>
          <p>
            Churn happens when customers stop using a company&rsquo;s services. Spotting the accounts most
            likely to leave early gives teams time to act before the customer is gone, which is usually
            cheaper than winning a new one.
          </p>
          <ul className="check-list">
            <li><Icon name="check" size={16} /> Estimates likelihood, not certainty</li>
            <li><Icon name="check" size={16} /> Works from customer, services and billing data</li>
            <li><Icon name="check" size={16} /> Leaves the retention decision to your team</li>
          </ul>
        </div>

        <div className="card">
          <h3><Icon name="model" /> Model summary</h3>
          <dl className="info-list">
            <div><dt>Algorithm</dt><dd>{model.algorithm}</dd></div>
            <div><dt>Inputs</dt><dd>{allFields.length} customer features</dd></div>
            <div><dt>Output</dt><dd>Churn probability and risk level</dd></div>
            <div><dt>Threshold</dt><dd>{THRESHOLD.toFixed(2)}</dd></div>
            <div><dt>Evaluated on</dt><dd>{model.evaluationData}</dd></div>
          </dl>
        </div>
      </section>

      <section className="card">
        <h3>From customer data to a prediction</h3>
        <ol className="steps">
          {workflow.map((s, i) => (
            <li key={s.title}>
              <span className="step-icon"><Icon name={s.icon} size={20} /></span>
              <div>
                <strong>{i + 1}. {s.title}</strong>
                <p>{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="banner">
        <span className="banner-icon"><Icon name="shield" size={24} /></span>
        <div className="banner-copy">
          <h3>Try it on a customer profile</h3>
          <p>The model estimates likelihood; your team decides the action.</p>
        </div>
        <button type="button" className="btn primary" onClick={() => setActivePage("prediction")}>
          Assess a customer <Icon name="arrow" size={16} />
        </button>
      </section>
    </>
  );
}
