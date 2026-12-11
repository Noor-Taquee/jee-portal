import "./style.css";

import { CheckIcon, XIcon } from "lucide-react";
import type { AppCompatibleQuestion } from "@utils/parseQuestion";

interface Props {
  checked: boolean;
  question: AppCompatibleQuestion;
  selectedAnswer: AppCompatibleQuestion["correct_answer"] | null;
}

const ResultPanel = ({ checked, question, selectedAnswer }: Props) => {
  const isCorrect = selectedAnswer === question.correct_answer;

  return (
    <div
      id="answer-panel"
      className={selectedAnswer && isCorrect ? "correct" : "incorrect"}
    >
      {checked ? (
        <Unchecked />
      ) : isCorrect ? (
        <div>
          <span className="status-icon">
            <CheckIcon />
          </span>
          <p>Correct Answer</p>
        </div>
      ) : (
        <div>
          <span className="status-icon">
            <XIcon />
          </span>
          <p>Incorrect Answer</p>
        </div>
      )}
    </div>
  );
};

const Unchecked = () => {
  return <p>Solution is hidden</p>;
};

export default ResultPanel;
