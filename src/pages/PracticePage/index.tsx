import "./style.css";

import { Link, Outlet, useLocation } from "react-router-dom";

const PracticePage = () => {
  const location = useLocation();

  return (
    <div
      id="practice-page"
      className="app-panel"
    >
      <header>
        <div id="practice-switcher">
          <span className="switch-pill"></span>
          <Link
            className={`switch-option ${location.pathname === "/practice/topics" ? "active" : ""}`}
            to={"/practice/topics"}
          >
            <span>Topics</span>
          </Link>
          <Link
            className={`switch-option ${location.pathname === "/practice/exams" ? "active" : ""}`}
            to={"/practice/exams"}
          >
            <span>Exams</span>
          </Link>
        </div>
      </header>
      <Outlet />
    </div>
  );
};

export default PracticePage;
