import "./style.css";

import { useState } from "react";
import { useOutletContext, useParams } from "react-router-dom";
import {
  FileExclamationPointIcon,
  RotateCcwIcon,
  TriangleExclamationPointIcon,
} from "@icons";
import { useFetch } from "@hooks/useFetch";
import PageLoader from "@components/PageLoader";
import SubjectPicker from "@components/SubjectPicker";

import type { ExamOutletContext } from "..";
import QuestionList from "./QuestionList";

export type ExamSearchQuestion = {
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

  const [filter, setFilter] = useState("Physics");

  const { loading, result, error, retry } = useFetch<Result>(
    `/api/jee/search/question/byExam?examId=${examId}&subject=${filter}&limit=25`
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
    <div id="exam-questions-page">
      <SubjectPicker
        filter={filter}
        setFilter={(newFilter: string) => setFilter(newFilter)}
      />
      <QuestionList
        exam={exam}
        questions={result.questions}
      />
    </div>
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
        <RotateCcwIcon />
        <span>Retry</span>
      </button>
    </div>
  );
};

export default ExamQuestions;
