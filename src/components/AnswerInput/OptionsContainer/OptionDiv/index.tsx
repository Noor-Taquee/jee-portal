import "./style.css";

import type { OptionId, QuestionOption } from "@utils/parseQuestion";
import TextRenderer from "@components/TextRenderer";

interface Props {
  option: QuestionOption;
  selected: boolean;
  setSelectedOption: React.Dispatch<
    React.SetStateAction<string | OptionId | null>
  >;
  correct: boolean;
}

const OptionDiv = ({ option, selected, setSelectedOption, correct }: Props) => {
  return (
    <div
      tabIndex={0}
      role="menuitemradio"
      aria-checked={selected ? "true" : "false"}
      className={`option-div ${selected ? "selected" : ""} ${correct ? "correct" : "incorrect"}`}
      onClick={() => {
        setSelectedOption(option.id);
      }}
    >
      <span
        role="radio"
        className="option-radio"
      >
        {option.id}
      </span>
      <TextRenderer content={option.content} />
    </div>
  );
};

export default OptionDiv;
