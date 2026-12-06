import "./style.css";

import AppLogo from "../../../../components/AppLogo";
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
        <AppLogo />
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
