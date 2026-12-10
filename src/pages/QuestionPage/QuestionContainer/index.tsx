import "./style.css";

import type {
  AppCompatibleQuestion,
  OptionId,
  QuestionOptions,
} from "@utils/parseQuestion";
import Numpad from "@components/AnswerInput/Numpad";
import OptionsContainer from "@components/AnswerInput/OptionsContainer";
import QuestionCard from "./QuestionCard";
import QuestionHeader from "./QuestionHeader";

interface Props {
  selectedAnswer: AppCompatibleQuestion["correct_answer"] | null;
  setSelectedAnswer: React.Dispatch<
    React.SetStateAction<Props["selectedAnswer"]>
  >;
  question: AppCompatibleQuestion;
}

export default function QuestionContainer({
  question,
  selectedAnswer,
  setSelectedAnswer,
}: Props) {
  return (
    <div id="question-container">
      <QuestionHeader question={question} />
      <QuestionCard content={question.question_text} />
      {question.type.slug === "mcq" && (
        <OptionsContainer
          options={question.options as QuestionOptions}
          selectedOption={selectedAnswer as OptionId | null}
          setSelectedOption={setSelectedAnswer}
        />
      )}
      {question.type.slug === "numerical" && (
        <Numpad
          selectedAnswer={selectedAnswer as string | null}
          setSelectedAnswer={setSelectedAnswer}
        />
      )}
    </div>
  );
}
