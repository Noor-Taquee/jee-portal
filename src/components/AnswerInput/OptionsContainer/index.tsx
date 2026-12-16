import "./style.css";

import type { OptionId, QuestionOptions } from "@utils/parseQuestion";
import OptionDiv from "./OptionDiv";

export type OptionsSettings = {
  /**
   * Blocks any type of input.
   * @default false
   */
  disable: boolean;

  /**
   * Whether to show answer using visual styles.
   * @default false
   */
  showAnswer: boolean;

  /**
   * Stops user from unselecting an option.
   *
   * **NOTE**: It doesn't stop users from choosing another option.
   * @default true
   */
  allowUnselection: boolean;
};

const defaultSettings: OptionsSettings = {
  disable: false,
  showAnswer: false,
  allowUnselection: true,
};

interface Props {
  options: QuestionOptions;
  selectedOption: OptionId | null;
  setSelectedOption: React.Dispatch<
    React.SetStateAction<string | OptionId | null>
  >;
  correctAnswer: string;
  settings?: Partial<OptionsSettings>;
}

/** Options container for MCQ type questions.  */
const OptionsContainer = ({
  options,
  selectedOption,
  setSelectedOption,
  correctAnswer,
  settings: givenSettings,
}: Props) => {
  const settings = {
    ...defaultSettings,
    ...givenSettings,
  };

  if (!options) return <p>No options</p>;

  return (
    <div
      role="menu"
      id="options-container"
      className={settings.showAnswer ? "show" : "hide"}
      inert={settings.disable}
    >
      {options.map((option) => (
        <OptionDiv
          selected={selectedOption === option.id}
          option={option}
          setSelectedOption={setSelectedOption}
          correct={settings.showAnswer && option.id === correctAnswer}
          settings={settings}
          key={option.id}
        />
      ))}
    </div>
  );
};

export default OptionsContainer;
