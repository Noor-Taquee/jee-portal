import "./style.css";

import AppLogo from "../../../components/AppLogo";

const SidePanel = () => {
  return (
    <div id="signup-side-panel">
      <header>
        <AppLogo />
        <h1>JEE Portal</h1>
      </header>

      <div>
        <h2>{"Practice like it's exam day."}</h2>
        <p>
          Question banks and full-length mock tests, with metrics that show
          where your next marks are hiding.
        </p>

        <div>
        </div>
      </div>

      <footer>
        <small>Personal, non-commercial exam preparation</small>
      </footer>
    </div>
  );
};

export default SidePanel;
