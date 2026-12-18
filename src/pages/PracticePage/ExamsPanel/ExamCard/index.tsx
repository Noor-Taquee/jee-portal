import "./style.css";

import { Link } from "react-router-dom";
import type { SearchExam } from "..";

interface Props {
  exam: SearchExam;
}

const ExamCard = ({ exam }: Props) => {
  return (
    <article
      className="exam-card"
    >
      <h2>{exam.name}</h2>
      <div className="button-div">
        <Link
          className="cta cta-1"
          to={`/exam/${String(exam.id)}`}
        >
          <span>Questions</span>
        </Link>
        <Link
          className="cta cta-2"
          to={`/exam/${String(exam.id)}`}
        >
          <span>Questions</span>
        </Link>
      </div>
    </article>
  );
};

export default ExamCard;
