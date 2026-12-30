import "./style.css";

import { useState } from "react";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { parseQuestion } from "@utils/parseQuestion";
import QuestionLoading from "./QuestionLoading";
import QuestionError from "./QuestionError";
import QuestionContainer from "./QuestionContainer";
import SidePanel from "./SidePanel";

type FetchedQuestion = {
  question: {
    id: number;
    type: number;
    question_text: string;
    options: [string, string, string, string] | null;
    correct_answer: number | "A" | "B" | "C" | "D";
    numerical_tolerance: number;
    explanation: string;
    attempts_count: number;
    correct_attempts_count: number;
    rate_sum: number;
    rate_count: number;
    created_at: string;
  };
};

const QuestionPage = () => {
  const { questionId } = useParams();
  const { data, isPending, isError, refetch, isRefetching } = useQuery({
    queryKey: ["question", questionId],
    queryFn: ({ signal }) => getQuestion(questionId ?? "0", signal),
    retry: false,
    enabled: Boolean(questionId),
  });

  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);

  if (isPending) return <QuestionLoading />;

  const question = parseQuestion(data?.question);

  if (isError || !question) {
    return (
      <QuestionError
        retry={refetch}
        isRetrying={isRefetching}
      />
    );
  }

  return (
    <div
      id="question-page"
      className="app-panel"
    >
      <QuestionContainer
        checked={checked}
        setChecked={setChecked}
        selectedAnswer={selectedAnswer}
        setSelectedAnswer={setSelectedAnswer}
        question={question}
      />

      <SidePanel
        checked={checked}
        question={question}
      />
    </div>
  );
};

const getQuestion = async (questionId: string, signal: AbortSignal) => {
  const response = await fetch(
    `/api/jee/search/question/byId?questionId=${questionId}`,
    { signal: signal }
  );

  const data: {
    success?: boolean;
    result?: {
      question: FetchedQuestion;
    };
    error?: string;
  } = await response.json();

  if (!response.ok || !data.success || !data.result) {
    throw new Error("Unable to load questions");
  }

  return data.result;
};

export default QuestionPage;
