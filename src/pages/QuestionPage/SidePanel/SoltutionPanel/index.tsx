import "./style.css";

import { CheckIcon, XIcon } from "lucide-react";
import type { AppCompatibleQuestion } from "@utils/parseQuestion";

interface Props {
  checked: boolean;
  question: AppCompatibleQuestion;
  selectedAnswer: AppCompatibleQuestion["correct_answer"] | null;
}

const SolutionPanel = ({ checked, question, selectedAnswer }: Props) => {
  const isCorrect = selectedAnswer === question.correct_answer;

  return (
    <div
      id="solution-panel"
    >
      {checked ? (
        <div className={`result ${selectedAnswer && isCorrect ? "correct" : "incorrect"}`}>
          <span className="status-icon">
            {isCorrect ? <CheckIcon /> : <XIcon />}
          </span>
          <p>{isCorrect ? "Correct Answer" : "Incorrect Answer"}</p>
        </div>
      ) : (
        <Unchecked />
      )}
    </div>
  );
};

const Unchecked = () => {
  return <p>Solution is hidden</p>;
};

export default SolutionPanel;
