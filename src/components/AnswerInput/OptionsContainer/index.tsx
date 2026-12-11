import "./style.css";

import type { OptionId, QuestionOptions } from "@utils/parseQuestion";
import OptionDiv from "./OptionDiv";

type OptionsSettings = {
  disable: boolean;
};

interface Props {
  options: QuestionOptions;
  selectedOption: OptionId | null;
  setSelectedOption: React.Dispatch<
    React.SetStateAction<string | OptionId | null>
  >;
  settings?: OptionsSettings;
}

/** Options container for MCQ type questions.  */
const OptionsContainer = ({
  options,
  selectedOption,
  setSelectedOption,
  settings,
}: Props) => {
  const disabled = settings ? settings.disable : false;

  if (!options) return <p>No options</p>;

  return (
    <div
      role="menu"
      id="options-container"
      inert={disabled}
    >
      {options.map((option) => (
        <OptionDiv
          selected={selectedOption === option.id}
          option={option}
          setSelectedOption={setSelectedOption}
          key={option.id}
        />
      ))}
    </div>
  );
};

export default OptionsContainer;
