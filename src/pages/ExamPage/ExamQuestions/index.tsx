import "./style.css";

import { useOutletContext, useParams } from "react-router-dom";
import { useFetch } from "@hooks/useFetch";
import QuestionCard from "@components/QuestionCard";
import PageLoader from "@components/PageLoader";

import type { ExamOutletContext } from "..";

type ExamSearchQuestion = {
  id: number;
  type: number;
  question_text: string;
  attempts_count: number;
};

type Result = {
  questions: ExamSearchQuestion[];
};

const ExamQuestions = () => {
  const { examId } = useParams();
  const { exam } = useOutletContext<ExamOutletContext>();

  const { loading, result } = useFetch<Result>(
    `/api/jee/search/question/byExam?examId=${examId}`
  );

  if (loading) return <PageLoader />;

  if (!result) return <p>Error</p>;

  return (
    <ul className="question-list">
      {result.questions.map((question) => (
        <QuestionCard
          question={{
            ...question,
            exams: [exam],
          }}
          key={question.id}
        />
      ))}
    </ul>
  );
};

export default ExamQuestions;
