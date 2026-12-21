import "./style.css";

import { useParams } from "react-router-dom";
import { useFetch } from "@hooks/useFetch";
import QuestionCard from "@components/QuestionCard";
import PageLoader from "@components/PageLoader";

import type { ExamData } from "..";

type ExamSearchQuestion = {
  id: number;
  type: number;
  question_text: string;
  attempts_count: number;
};

type Result = {
  exam: ExamData;
  questions: ExamSearchQuestion[];
};

const ExamQuestions = () => {
  const { examId } = useParams();

  const { loading, result, error, retry } = useFetch<Result>(
    `/api/jee/search/question/byExam?examId=${examId}`
  );

  if (loading) return <PageLoader />;

  if (!result) return <p>Error</p>;

  return (
    <li className="question-list">
      {result.questions.map((question, i) => (
        <QuestionCard
          question={{
            ...question,
            id: i + 1,
            exams: [result.exam],
          }}
          key={question.id}
        />
      ))}
    </li>
  );
};

export default ExamQuestions;
