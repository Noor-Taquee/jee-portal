import "./style.css";

import type { OptionId, QuestionOption } from "@utils/parseQuestion";
import TextRenderer from "@components/TextRenderer";

interface Props {
  option: QuestionOption;
  selected: boolean;
  setSelectedOption: React.Dispatch<
    React.SetStateAction<string | OptionId | null>
  >;
}

export default function OptionDiv({
  option,
  selected,
  setSelectedOption,
}: Props) {
  return (
    <div
      role="menuitemradio"
      aria-checked={selected ? "true" : "false"}
      className={`option-div ${selected ? "selected" : ""}`}
      onClick={() => {
        setSelectedOption(option.id);
      }}
    >
      <button
        role="radio"
        className="option-radio"
      >
        <span>{option.id}</span>
      </button>
      <TextRenderer content={option.content} />
    </div>
  );
}
