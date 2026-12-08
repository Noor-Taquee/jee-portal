import "./style.css";

import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { useUser } from "@hooks/useUser";
import InstituteLogo from "@components/InstituteLogo";
import DialogBox from "@components/DialogBox";
import Header from "./Header";
import LoginForm from "./LoginForm";

export default function StartPage() {
  const { user } = useUser();

  if (!user) {
    return (
      <DialogBox
        header="No user was found"
        texts={["Create or login to your account first"]}
      >
        <Link
          to={"/registration"}
          title="Registration page"
          className="action-btn sec"
        >
          <p>Login</p>
        </Link>
        <Link
          to={""}
          title="Back"
          className="action-btn"
        >
          <p>Back</p>
        </Link>
      </DialogBox>
    );
  }

  return (
    <div
      className="app-panel"
      id="login-page"
    >
      <Helmet>
        <meta
          name="robots"
          content="noindex, nofollow"
        />
        <title>Exam - login</title>
      </Helmet>

      <InstituteLogo />

      <Header />

      <LoginForm />
    </div>
  );
}
