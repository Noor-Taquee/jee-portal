import "./style.css";

import type { AppCompatibleQuestion } from "@utils/parseQuestion";
import Answer from "./Answer";

interface Props {
  checked: boolean;
  question: AppCompatibleQuestion;
}

const SolutionPanel = ({ checked, question }: Props) => {
  return (
    <div id="solution-panel">
      {checked ? (
        <Answer answer={question.correct_answer} />
      ) : (
        <Unchecked />
      )}
    </div>
  );
};

const Unchecked = () => {
  return (
    <div className="unchecked">
      <p>Solution is hidden</p>
      <small>Click on {"'Check Answer'"} to see the solution</small>
    </div>
  );
};

export default SolutionPanel;
