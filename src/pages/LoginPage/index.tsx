import "./style.css";

import AppLogo from "../../components/AppLogo";
import SigninForm from "./SigninForm";

const LoginPage = () => {
  return (
    <div
      id="login-page"
      className="app-panel"
    >
      <header>
        <AppLogo />
        <h1>JEE Portal</h1>
      </header>
      <SigninForm />
    </div>
  );
};

export default LoginPage;
