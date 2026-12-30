import "./style.css";

import { useQuery } from "@tanstack/react-query";
import PageLoader from "@components/PageLoader";

import ExamCard from "./ExamCard";

export type SearchExam = {
  id: number;
  name: string;
  date: string;
  exam_type: string;
};

const ExamsPanel = () => {
  const examType = "JEE Main";
  const { data, isPending } = useQuery({
    queryKey: ["exams", `type-${examType}`],
    queryFn: ({ signal }) => getExams(examType, signal),
  });

  if (isPending) return <PageLoader />;

  if (!data || !data.exams) return <p>Error!</p>;

  return (
    <div>
      <ul className="exam-list">
        {data.exams.map((exam) => (
          <ExamCard
            exam={exam}
            key={exam.id}
          />
        ))}
      </ul>
    </div>
  );
};

const getExams = async (examtype: string, signal: AbortSignal) => {
  const response = await fetch(
    `/api/jee/search/exam/byType?examType=${examtype}`,
    {
      signal: signal,
    }
  );
  const data: {
    success?: boolean;
    result?: {
      examType: string;
      exams: SearchExam[];
    };
    error?: string;
  } = await response.json();

  if (!response.ok || !data.success) {
    throw new Error("Couldn't load exam data");
  }

  return data.result;
};

export default ExamsPanel;
