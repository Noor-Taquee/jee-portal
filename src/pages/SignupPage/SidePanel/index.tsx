import "./style.css";

import AppLogo from "../../../components/AppLogo";
import { CheckCircleIcon } from "lucide-react";

const SidePanel = () => {
  return (
    <div id="signup-side-panel">
      <header>
        <AppLogo />
        <h1>JEE Portal</h1>
      </header>

      <div id="side-panel-body">
        <h2>{"Practice like it's exam day."}</h2>
        <p>
          Question banks and full-length mock tests, with metrics that show
          where your next marks are hiding.
        </p>

        <ul>
          <li>
            <CheckCircleIcon />
            <p>Topic-wise question banks</p>
          </li>
          <li>
            <CheckCircleIcon />
            <p>Timed mock test suites</p>
          </li>
          <li>
            <CheckCircleIcon />
            <p>Practice metrics for every attempt</p>
          </li>
        </ul>
      </div>

      <footer>
        <small>Personal, non-commercial exam preparation</small>
      </footer>
    </div>
  );
};

export default SidePanel;
