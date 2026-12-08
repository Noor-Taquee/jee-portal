import "./style.css";

import { useUser } from "@hooks/useUser";
import AccuracyCard from "./AccuracyCard";
import LastScoreCard from "./LastScoreCard";

export default function AnalyticsPanel() {
  const { user } = useUser();

  if (!user) return <div />;

  return (
    <div id="analytics-panel">
      <LastScoreCard />
      <AccuracyCard />
    </div>
  );
}
