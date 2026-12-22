import "./style.css";

import type { ExamData } from "..";
import { NavLink } from "react-router-dom";

interface Props {
  exam: ExamData;
}

const ExamHeader = ({ exam }: Props) => {
  return (
    <header id="exam-panel-header">
      <div className="panel-name-holder">
        <h1>{exam.name}</h1>
        <nav>
          <NavLink to={`/exam/${exam.id}/info`}>
            <span>Info</span>
          </NavLink>
          <NavLink to={`/exam/${exam.id}/questions`}>
            <span>Questions</span>
          </NavLink>
        </nav>
      </div>

      <button className="cta cta-1">
        <span>Start mock test</span>
      </button>
    </header>
  );
};

export default ExamHeader;
