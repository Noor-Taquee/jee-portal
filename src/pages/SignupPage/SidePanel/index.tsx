import "./style.css";

import { CircleCheck2Icon } from "@icons";
import AppLogo from "@components/AppLogo";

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
            <CircleCheck2Icon />
            <p>Topic-wise question banks</p>
          </li>
          <li>
            <CircleCheck2Icon />
            <p>Timed mock test suites</p>
          </li>
          <li>
            <CircleCheck2Icon />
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
