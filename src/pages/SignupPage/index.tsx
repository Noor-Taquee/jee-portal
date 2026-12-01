import "./style.css";

import SidePanel from "./SidePanel";
import SignupForm from "./SignupForm";

const SignupPage = () => {
  return (
    <div
      id="signup-page"
      className="app-panel"
    >
      <SidePanel />
      <div>
        <h1>Sign up for JEE Portal</h1>
        <SignupForm />
      </div>
    </div>
  );
};

export default SignupPage;
