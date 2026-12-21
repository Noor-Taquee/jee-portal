import "./style.css";

import PercentileChart from "./PercentileChart";
import ContestantsChart from "./ContestantsChart";

const ExamInfo = () => {
  return (
    <div id="exam-page-info">
      <ContestantsChart
        contestants={{
          registrations: 2,
          attempts: 1,
        }}
      />
      <PercentileChart percentileData={[]} />
    </div>
  );
};

export default ExamInfo;
