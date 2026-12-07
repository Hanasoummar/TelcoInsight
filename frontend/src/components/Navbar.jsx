import Icon from "./Icon";

const titles = {
  overview: ["Overview", "Customer churn analytics at a glance"],
  prediction: ["Customer Churn Prediction", "Enter the customer information below to predict their churn risk"],
  performance: ["Model Performance", "Evaluation metrics on the held-out test set"],
  about: ["About the Project", "Architecture, pipeline and technology stack"],
};

const statusText = {
  checking: "Checking model…",
  available: "Model available",
  unavailable: "Model unavailable",
};

export default function Navbar({ activePage, health }) {
  const [title, subtitle] = titles[activePage];
  return (
    <header className="navbar">
      <div className="navbar-titles">
        <span className="navbar-brand"><Icon name="logo" size={16} /> TelcoInsight</span>
        <h1 id="page-title" tabIndex={-1}>{title}</h1>
        <p>{subtitle}</p>
      </div>
      <span className={`status-pill ${health}`} role="status">
        <span className="status-dot" aria-hidden="true" />
        {statusText[health]}
      </span>
    </header>
  );
}
