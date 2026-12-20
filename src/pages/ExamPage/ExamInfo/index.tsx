import "./style.css";

import { useParams } from "react-router-dom";
import { useFetch } from "@hooks/useFetch";
import PercentileChart from "./PercentileChart";
import type { ExamData } from "..";

const ExamInfo = () => {
  const { examId } = useParams();

  const { loading, result, error, retry } = useFetch<{
    exam: ExamData;
  }>(`/api/jee/search/exam/byId?examId=${examId}`);

  if (!result) return <p>Error</p>;

  const exam = result.exam;

  return (
    <div id="exam-page-info">
      <p>Exam ID: {exam.id}</p>
      <section id="contestants">
        <div className="key">
          <p>Contestants</p>
        </div>
        <div className="value">
          <p>16,453,387</p>
        </div>
      </section>
      <section>
        <PercentileChart
          percentileData={[]}
        />
      </section>
    </div>
  );
};

export default ExamInfo;
