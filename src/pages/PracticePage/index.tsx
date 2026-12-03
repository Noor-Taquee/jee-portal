import "./style.css";

import { Link, Outlet } from "react-router-dom";

const PracticePage = () => {
  return (
    <div
      id="practice-page"
      className="app-panel"
    >
      <header>
        <div
          id="practice-switcher"
        >
          <span className="switch-pill"></span>
          <Link
            className={`switch-option `}
            to={"/practice/topics"}>
            <span>Topics</span>
          </Link>
          <Link
            className={`switch-option ${"active"}`}
            to={"/practice/exams"}>
            <span>Exams</span>
          </Link>
        </div>
      </header>
      <Outlet />
    </div>
  );
}

export default PracticePage;
