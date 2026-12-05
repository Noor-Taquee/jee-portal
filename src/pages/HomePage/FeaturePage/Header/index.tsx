import "./style.css";

import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header
      className="feature-nav"
      aria-label="Main"
    >
      <Link
        className="feature-brand"
        to="/"
      >
        <span
          className="app-mark brand-mark"
          aria-hidden="true"
        />
        <span>JEE Portal</span>
      </Link>

      <div></div>

      <div className="button-container">
        <Link
          className="registration-button login"
          to={"/login"}
        >
          <span>Log in</span>
        </Link>
        <Link
          className="registration-button signup"
          to={"/signup"}
        >
          <span>Sign up</span>
        </Link>
      </div>
    </header>
  );
};

export default Header;
