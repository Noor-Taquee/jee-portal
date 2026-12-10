import "./style.css";

import { useState } from "react";
import { useParams } from "react-router-dom";
import { useFetch } from "@hooks/useFetch";
import { parseQuestion } from "@utils/parseQuestion";
import QuestionLoading from "./QuestionLoading";
import QuestionError from "./QuestionError";
import QuestionContainer from "./QuestionContainer";
import ResultPanel from "./ResultPanel";

type Result = {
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

export default function QuestionPage() {
  const { questionId } = useParams();
  const { loading, result, error } = useFetch<Result>(
    `/api/jee/search/question/byId?questionId=${questionId}`
  );

  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);

  if (loading) {
    return <QuestionLoading />;
  }

  const question = parseQuestion(result?.question);

  if (error || !result || !question) return <QuestionError />;

  return (
    <div
      id="question-page"
      className="app-panel"
    >
      <QuestionContainer
        selectedAnswer={selectedAnswer}
        setSelectedAnswer={setSelectedAnswer}
        question={question}
      />

      {checked && (
        <ResultPanel
          selectedAnswer={selectedAnswer}
          question={question}
        />
      )}

      <div className="question-control">
        <button
          aria-label="Check answer"
          className="cta cta-1"
          onClick={() => setChecked(true)}
          disabled={checked}
        >
          <span>{selectedAnswer ? "Check answer" : "Show answer"}</span>
        </button>
      </div>
    </div>
  );
}
