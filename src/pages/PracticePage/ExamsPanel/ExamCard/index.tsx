import "./style.css";

import { Link } from "react-router-dom";
import { CalendarIcon, HourglassIcon } from "lucide-react";
import type { SearchExam } from "..";

interface Props {
  exam: SearchExam;
}

const ExamCard = ({ exam }: Props) => {
  return (
    <article className="exam-card">
      <h2>{exam.name}</h2>
      <div className="exam-info">
        <div className="info-box">
          <img
            src="/images/nta_logo.png"
            alt="NTA Logo"
            loading="lazy"
            className="institution-logo"
          />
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
          className="cta cta-2"
          to={`/exam/${String(exam.id)}/info`}
        >
          <span>Info</span>
        </Link>
        <Link
          className="cta cta-1"
          to={`/exam/${String(exam.id)}/questions`}
        >
          <span>Questions</span>
        </Link>
      </div>
    </article>
  );
};

export default ExamCard;
