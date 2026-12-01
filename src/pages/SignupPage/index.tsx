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
      <SignupForm />
    </div>
  );
};

export default SignupPage;
