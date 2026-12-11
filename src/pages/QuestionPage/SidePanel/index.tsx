import "./style.css";

import type { AppCompatibleQuestion } from "@utils/parseQuestion";
import ResultPanel from "./ResultPanel";
import Nav from "./Nav";

interface Props {
  checked: boolean;
  question: AppCompatibleQuestion;
  selectedAnswer: AppCompatibleQuestion["correct_answer"] | null;
}

const SidePanel = ({ checked, question, selectedAnswer }: Props) => {
  return (
    <div id="question-side-panel">
      <Nav />

      <div className="content">
        {checked && (
          <ResultPanel
            checked={checked}
            selectedAnswer={selectedAnswer}
            question={question}
          />
        )}
      </div>
    </div>
  );
};

export default SidePanel;
