import "./style.css";

import { Clock4Icon } from "lucide-react";

const ExamInfo = () => {
  return (
    <div id="exam-page-info">
      <div className="state">
        <Clock4Icon className="state-icon" />
        <h2>Coming soon</h2>
        <small></small>
      </div>
    </div>
  );
};

export default ExamInfo;
