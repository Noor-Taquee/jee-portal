import "./style.css";

import { Link } from "react-router-dom";
import type { SearchExam } from "..";
import { CalendarIcon, FlagIcon, HourglassIcon } from "lucide-react";

interface Props {
  exam: SearchExam;
}

const ExamCard = ({ exam }: Props) => {
  return (
    <article
      className="exam-card"
    >
      <h2>{exam.name}</h2>
      <div className="exam-info">
        <div className="info-box">
          <FlagIcon className="info-icon" />
          <span>{exam.exam_type}</span>
        </div>
        <div className="info-box">
          <CalendarIcon className="info-icon" />
          <span>{exam.date}</span>
        </div>
        <div className="info-box">
          <HourglassIcon className="info-icon" />
          <span>180 min</span>
        </div>
      </div>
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
