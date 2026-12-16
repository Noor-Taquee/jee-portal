import "./style.css";

import TextRenderer from "@components/TextRenderer";
import type { OptionId, QuestionOption } from "@utils/parseQuestion";
import type { OptionsSettings } from "..";

interface Props {
  option: QuestionOption;
  selected: boolean;
  setSelectedOption: React.Dispatch<
    React.SetStateAction<string | OptionId | null>
  >;
  correct: boolean;
  settings: OptionsSettings;
}

const OptionDiv = ({
  option,
  selected,
  setSelectedOption,
  correct,
  settings,
}: Props) => {
  return (
    <div
      tabIndex={0}
      role="menuitemradio"
      aria-checked={selected ? "true" : "false"}
      className={`option-div ${selected ? "selected" : ""} ${correct ? "correct" : "incorrect"}`}
      onClick={() => {
        setSelectedOption((p) => {
          if (settings.allowUnselection) {
            return p === option.id ? null : option.id;
          }
          return option.id;
        });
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
