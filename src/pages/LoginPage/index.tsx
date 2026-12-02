import "./style.css";

import AppLogo from "../../components/AppLogo";
import LoginForm from "./LoginForm";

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

      <LoginForm />
    </div>
  );
};

export default LoginPage;
