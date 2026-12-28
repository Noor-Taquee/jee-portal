import "./style.css";

import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { useUser } from "@hooks/useUser";
import { ShowNavButton } from "@layout/NavigationBar";

import AnalyticsPanel from "../HomeContent/AnalyticsPanel";

const Dashboard = () => {
  const { user } = useUser();

  if (!user) return <div />;

  return (
    <div
      className="app-panel"
      id="home-page"
    >
      <Helmet>
        <title>Dashboard</title>
      </Helmet>

      <header className="panel-header">
        <div className="panel-name-box">
          <ShowNavButton />
          <h1>Home</h1>
        </div>
      </header>

      <div id="welcome-box">
        <p id="welcome-message">Welcome back, {user.name}</p>
        <p id="welcome-text">
          Track performance and attempt daily practice tests.
        </p>
      </div>
      <AnalyticsPanel />
      <div>
        <Link
          className="cta cta-1"
          to={"/practice"}
        >
          <span>Start practicing</span>
        </Link>
      </div>
    </div>
  );
}

export default Dashboard;
