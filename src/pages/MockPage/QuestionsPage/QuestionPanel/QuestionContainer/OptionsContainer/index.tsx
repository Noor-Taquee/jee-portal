import "./style.css";

import type { OptionData, OptionID } from "@/core/question";
import OptionDiv from "./OptionDiv";

interface OptionsContainerProps {
  options: OptionData[];
  selectedOption: OptionID | null;
  setOption: React.Dispatch<React.SetStateAction<OptionID | null>>;
}

/** Options container for MCQ type questions.  */
export default function OptionsContainer({
  options,
  selectedOption,
  setOption,
}: OptionsContainerProps) {
  return (
    <div id="options-container">
      {options.map((o) => (
        <OptionDiv
          selected={selectedOption === o.id}
          option={o}
          setOption={setOption}
          key={o.id}
        />
      ))}
    </div>
  );
}
