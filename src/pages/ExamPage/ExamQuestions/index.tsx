import "./style.css";

import { useOutletContext, useParams } from "react-router-dom";
import {
  FileExclamationPointIcon,
  RotateCcw,
  TriangleExclamationPointIcon,
} from "lucide-react";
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

  const { loading, result, error, retry } = useFetch<Result>(
    `/api/jee/search/question/byExam?examId=${examId}`
  );

  if (loading) return <PageLoader />;

  if (!result)
    return (
      <ErrorState
        error={error}
        retry={retry}
      />
    );

  if (result.questions.length === 0) return <EmptyState />;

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

const EmptyState = () => {
  return (
    <div className="state empty">
      <FileExclamationPointIcon className="state-icon" />
      <h2>No questions available</h2>
      <small>Questions for this exam haven’t been added yet.</small>
    </div>
  );
};

const ErrorState = ({ error, retry }: { error: string; retry: () => any }) => {
  return (
    <div className="state error">
      <TriangleExclamationPointIcon className="state-icon" />
      <h2>Couldn’t load questions</h2>
      <small>
        {error || "Something went wrong while fetching this exam's questions."}
      </small>
      <button
        className="cta cta-1"
        onClick={retry}
      >
        <RotateCcw />
        <span>Retry</span>
      </button>
    </div>
  );
};

export default ExamQuestions;
