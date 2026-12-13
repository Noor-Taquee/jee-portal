import "./style.css";

import type { AppCompatibleQuestion } from "@utils/parseQuestion";
import SolutionPanel from "./SolutionPanel";
import Nav from "./Nav";

interface Props {
  checked: boolean;
  question: AppCompatibleQuestion;
}

const SidePanel = ({ checked, question }: Props) => {
  return (
    <div id="question-side-panel">
      <Nav />

      <div className="content">
        <SolutionPanel
          checked={checked}
          question={question}
        />
      </div>
    </div>
  );
};

export default SidePanel;
