import "./style.css";

import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { PlusIcon } from "@icons";
import { ShowNavButton } from "@layout/NavigationBar";

const AdminContent = () => {
  return (
    <div
      id="admin-page"
      className="app-panel"
    >
      <Helmet>
        <meta
          name="robots"
          content="noindex, nofollow"
        />
        <title>Admin</title>
      </Helmet>

      <header className="panel-header">
        <div className="panel-name-box">
          <ShowNavButton />
          <h1>Admin</h1>
        </div>
      </header>

      <Link
        to={"/admin/new/question"}
        className="cta cta-1"
      >
        <PlusIcon />
        <span>Add Question</span>
      </Link>
    </div>
  );
};

export default AdminContent;
