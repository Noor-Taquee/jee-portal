import "./style.css";

import { useState } from "react";
import { useOutletContext, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { FileExclamationPointIcon, RetryIcon, WarningIcon } from "@icons";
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

  const { data, isPending, isError, refetch, isRefetching } = useQuery({
    queryKey: ["questions", `exam-${examId}`],
    queryFn: ({ signal }) => getQuestions(examId ?? "0", filter, signal),
    enabled: Boolean(examId),
  });

  if (isPending) return <PageLoader />;

  if (isError || !data)
    return (
      <ErrorState
        retry={refetch}
        isRetrying={isRefetching}
      />
    );

  if (data.questions.length === 0) return <EmptyState />;

  return (
    <div id="exam-questions-page">
      <SubjectPicker
        filter={filter}
        setFilter={(newFilter: string) => setFilter(newFilter)}
      />
      <QuestionList
        exam={exam}
        questions={data.questions}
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

const ErrorState = ({
  error,
  retry,
  isRetrying,
}: {
  error?: string;
  retry: () => any;
  isRetrying: boolean;
}) => {
  return (
    <div className="state error">
      <WarningIcon className="state-icon" />
      <h2>Couldn’t load questions</h2>
      <small>
        {error || "Something went wrong while fetching this exam's questions."}
      </small>
      <button
        className="cta cta-1"
        onClick={retry}
        disabled={isRetrying}
      >
        <RetryIcon />
        <span>Retry</span>
      </button>
    </div>
  );
};

const getQuestions = async (
  examId: string,
  filter: string,
  signal: AbortSignal
) => {
  const response = await fetch(
    `/api/jee/search/question/byExam?examId=${examId}&subject=${filter}&limit=25`,
    {
      signal: signal,
    }
  );
  const data: {
    success?: boolean;
    result?: Result;
    error?: string;
  } = await response.json();

  if (!response.ok || !data.success) {
    throw new Error("Couldn't load questions");
  }

  return data.result;
};

export default ExamQuestions;
