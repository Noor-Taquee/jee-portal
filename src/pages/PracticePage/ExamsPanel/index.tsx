import "./style.css";

import { useFetch } from "@hooks/useFetch";
import PageLoader from "@components/PageLoader";
import ExamCard from "./ExamCard";

export type SearchExam = {
  id: number;
  name: string;
  date: string;
  exam_type: string;
};

const ExamsPanel = () => {
  const { loading, result } = useFetch<{
    examType: string;
    exams: SearchExam[];
  }>(`/api/jee/search/exam/byType?examType=${"JEE Main"}`);

  if (loading) return <PageLoader />;

  if (!result || !result.exams) return <p>Error!</p>;

  return (
    <div>
      <ul className="exam-list">
        {result.exams.map((exam) => (
          <ExamCard
            exam={exam}
            key={exam.id}
          />
        ))}
      </ul>
    </div>
  );
};

export default ExamsPanel;
