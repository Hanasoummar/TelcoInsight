
import Icon from "../components/Icon";
import { allFields } from "../config/features";
import { THRESHOLD } from "../config/metrics";
import { links } from "../config/links";

const training = [
  { icon: "database", title: "Data ingestion" },
  {
    icon: "validate",
    title: "Data validation",
    sub: "Great Expectations",
  },
  {
    icon: "layers",
    title: "Preprocessing and feature engineering",
    sub: "Pandas · Scikit-learn",
  },
  {
    icon: "model",
    title: "Model training and evaluation",
    sub: "XGBoost",
  },
  {
    icon: "experiment",
    title: "Experiment tracking",
    sub: "MLflow",
  },
];

const serving = [
  {
    icon: "monitor",
    title: "React frontend",
    sub: "Vite · Axios",
  },
  {
    icon: "server",
    title: "FastAPI service",
    sub: "Prediction and health endpoints",
  },
  {
    icon: "layers",
    title: "Inference pipeline",
    sub: "Feature preparation",
  },
  {
    icon: "model",
    title: "Trained XGBoost model",
    sub: "MLflow model",
  },
];

const deployment = [
  {
    icon: "container",
    title: "Containerization",
    sub: "Docker · Docker Compose",
  },
  {
    icon: "git-branch",
    title: "CI/CD pipeline",
    sub: "GitHub Actions",
  },
  {
    icon: "check-circle",
    title: "Automated checks",
    sub: "Testing and build validation",
  },
];

const details = [
  {
    icon: "database",
    title: "Data preparation and validation",
    text: "I started with the Telco Customer Churn dataset, containing 7,043 customer records. Before training, I added data quality checks with Great Expectations, then handled preprocessing and feature engineering using Pandas, NumPy and Scikit-learn.",
  },
  {
    icon: "experiment",
    title: "Model development and evaluation",
    text: `I experimented with an XGBoost classifier and tuned its hyperparameters to improve churn detection. The selected model achieved a ROC-AUC of 83.84% on the held-out test set. I used a classification threshold of ${THRESHOLD.toFixed(2)} and MLflow to track experiments and evaluation metrics.`,
  },
  {
    icon: "server",
    title: "Prediction API",
    text: "I built a FastAPI service to load the trained model and process new customer records. The POST /predictions/predict endpoint returns the predicted class, churn probability and risk level, while GET /health/ checks service availability.",
  },
  {
    icon: "monitor",
    title: "Frontend integration",
    text: `I developed the interface with React and Vite. It provides a form for entering ${allFields.length} customer attributes, sends the data to FastAPI through Axios and displays the prediction with its probability and risk category. The API URL is configurable through VITE_API_URL.`,
  },
  {
    icon: "container",
    title: "Containerization",
    text: "My next step is to package the frontend and backend using Docker, with Docker Compose to simplify local setup and make the application easier to reproduce across environments.",
  },
  {
    icon: "git-branch",
    title: "CI/CD automation",
    text: "I also plan to introduce GitHub Actions to automate tests and build checks whenever changes are pushed to the repository. This will help catch integration issues before the application is updated.",
  },
];

const stack = [
  [
    "Programming and data",
    ["Python", "Pandas", "NumPy", "SQL"],
  ],
  [
    "Machine learning",
    ["Scikit-learn", "XGBoost"],
  ],
  [
    "Data quality and MLOps",
    ["Great Expectations", "MLflow"],
  ],
  [
    "Backend and frontend",
    ["FastAPI", "Pydantic", "React", "Vite", "Axios", "Lucide"],
  ],
  [
    "Deployment and CI/CD",
    ["Docker", "Docker Compose", "GitHub Actions"],
  ],
];

function Flow({ nodes, label }) {
  return (
    <ol className="flow-diagram" aria-label={label}>
      {nodes.map((node, index) => (
        <li key={node.title} className="flow-node">
          <span className="flow-node-icon">
            <Icon name={node.icon} size={18} />
          </span>

          <strong>{node.title}</strong>

          {node.sub && <small>{node.sub}</small>}

          {index < nodes.length - 1 && (
            <span className="flow-link" aria-hidden="true">
              <Icon name="arrow" size={16} />
            </span>
          )}
        </li>
      ))}
    </ol>
  );
}

export default function About() {
  return (
    <>
      {/* Project overview */}
      <section className="two-col">
        <div className="card">
          <h3>
            <Icon name="target" /> Project objective
          </h3>

          <p>
            TelcoInsight is a project I built to explore how machine
            learning can help telecom companies understand customer
            churn. I worked on the different stages, from data
            preparation and model training to a working prediction
            interface, with experiment tracking and API serving
            included along the way.
          </p>
        </div>

        <div className="card">
          <h3>
            <Icon name="idea" /> Business problem
          </h3>

          <p>
            Losing a customer means losing future subscription
            revenue. The challenge is to identify customers who
            may leave before they actually do. This project uses
            customer information and service usage patterns to
            estimate churn probability and help retention teams
            decide where to focus their efforts.
          </p>
        </div>
      </section>

      {/* System architecture */}
      <section className="card">
        <h3>
          <Icon name="network" /> System architecture
        </h3>

        <p className="card-sub">
          I separated model development from prediction serving
          so the trained model can be reused by the application
          without repeating the training process for every prediction.
          Containerization and CI/CD are the next steps in the project.
        </p>

        <div className="arch-lane">
          <h4>Model development pipeline</h4>

          <Flow
            nodes={training}
            label="Model development pipeline"
          />
        </div>

        <div className="arch-join" aria-hidden="true">
          <Icon name="arrow" size={16} />
          Trained model tracked with MLflow
        </div>

        <div className="arch-lane">
          <h4>Prediction serving architecture</h4>

          <Flow
            nodes={serving}
            label="Prediction serving architecture"
          />
        </div>

        <div className="arch-join" aria-hidden="true">
          <Icon name="arrow" size={16} />
          Next implementation steps
        </div>

        <div className="arch-lane">
          <h4>Deployment and automation</h4>

          <Flow
            nodes={deployment}
            label="Planned deployment and CI/CD pipeline"
          />
        </div>
      </section>

      {/* Technical details */}
      <section className="detail-grid">
        {details.map((detail) => (
          <div key={detail.title} className="card detail-card">
            <span className="section-icon">
              <Icon name={detail.icon} size={20} />
            </span>

            <h3>{detail.title}</h3>
            <p>{detail.text}</p>
          </div>
        ))}
      </section>

      {/* Technology stack */}
      <section className="card">
        <h3>
          <Icon name="layers" /> Technology stack
        </h3>

        <div className="stack-groups">
          {stack.map(([group, items]) => (
            <div key={group} className="stack-group">
              <h4>{group}</h4>

              <ul className="chips">
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* External resources */}
      <section className="link-row" aria-label="Project resources">
        <a
          className="btn ghost"
          href={links.githubProfile}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Icon name="code" size={16} />
          GitHub profile
          <Icon name="external" size={14} />
        </a>

        <a
          className="btn ghost"
          href={links.portfolio}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Icon name="globe" size={16} />
          Portfolio
          <Icon name="external" size={14} />
        </a>

        {links.repository && (
          <a
            className="btn ghost"
            href={links.repository}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="code" size={16} />
            Project repository
            <Icon name="external" size={14} />
          </a>
        )}

        {links.documentation ? (
          <a
            className="btn ghost"
            href={links.documentation}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="book" size={16} />
            Documentation
            <Icon name="external" size={14} />
          </a>
        ) : (
          <span className="btn disabled" aria-disabled="true">
            <Icon name="book" size={16} />
            Documentation coming soon
          </span>
        )}
      </section>
    </>
  );
}
