import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import Overview from "./pages/Overview";
import Prediction from "./pages/Prediction";
import Performance from "./pages/Performance";
import About from "./pages/About";
import useHealth from "./hooks/useHealth";
import "./App.css";
import "./components.css";
import "./pages.css";

const pageTitles = {
  overview: "Overview",
  prediction: "Churn Prediction",
  performance: "Model Performance",
  about: "About the Project",
};

export default function App() {
  const [activePage, setActivePage] = useState("overview");
  const health = useHealth();

  useEffect(() => {
    document.title = `${pageTitles[activePage]} · TelcoInsight`;
    window.scrollTo({ top: 0 });
    document.getElementById("page-title")?.focus({ preventScroll: true });
  }, [activePage]);

  const pages = {
    overview: <Overview setActivePage={setActivePage} />,
    prediction: <Prediction setActivePage={setActivePage} />,
    performance: <Performance />,
    about: <About />,
  };

  return (
    <div className="app-layout">
      <a className="skip-link" href="#main">Skip to content</a>
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      <main className="main-content" id="main">
        <Navbar activePage={activePage} health={health} />
        <div className="page-content" key={activePage}>{pages[activePage]}</div>
      </main>
    </div>
  );
}
