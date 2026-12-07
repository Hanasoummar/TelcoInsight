import Icon from "./Icon";

export const navigation = [
  { id: "overview", label: "Overview", icon: "dashboard" },
  { id: "prediction", label: "Churn Prediction", icon: "predict" },
  { id: "performance", label: "Model Performance", icon: "performance" },
  { id: "about", label: "About the Project", icon: "about" },
];

export default function Sidebar({ activePage, setActivePage }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark"><Icon name="logo" size={22} /></div>
        <div className="brand-text">
          <h2 className="brand-name">TelcoInsight</h2>
          <span className="brand-sub">Churn analytics</span>
        </div>
      </div>

      <nav aria-label="Main navigation">
        {navigation.map((item) => {
          const active = activePage === item.id;
          return (
            <button
              key={item.id}
              type="button"
              className={`nav-item ${active ? "active" : ""}`}
              aria-current={active ? "page" : undefined}
              title={item.label}
              onClick={() => setActivePage(item.id)}
            >
              <Icon name={item.icon} size={20} />
              <span className="nav-label">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <p className="sidebar-tagline">
        Smart analytics.<br />Stronger retention.
      </p>
    </aside>
  );
}
