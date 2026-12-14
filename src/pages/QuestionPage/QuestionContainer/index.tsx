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
  checked: boolean;
  setChecked: React.Dispatch<React.SetStateAction<boolean>>;
  selectedAnswer: AppCompatibleQuestion["correct_answer"] | null;
  setSelectedAnswer: React.Dispatch<
    React.SetStateAction<Props["selectedAnswer"]>
  >;
  question: AppCompatibleQuestion;
}

export default function QuestionContainer({
  checked,
  setChecked,
  question,
  selectedAnswer,
  setSelectedAnswer,
}: Props) {
  return (
    <div id="question-container">
      <QuestionHeader question={question} />

      <div className="question-wrapper">
        <QuestionCard content={question.question_text} />
        {question.type.slug === "mcq" && (
          <OptionsContainer
            options={question.options as QuestionOptions}
            selectedOption={selectedAnswer as OptionId | null}
            setSelectedOption={setSelectedAnswer}
            correctAnswer={question.correct_answer}
            settings={{
              disable: checked,
              showAnswer: checked,
            }}
          />
        )}
        {question.type.slug === "numerical" && (
          <Numpad
            selectedAnswer={selectedAnswer as string | null}
            setSelectedAnswer={setSelectedAnswer}
            correctAnswer={question.correct_answer}
            settings={{
              disable: checked,
              showStatus: checked,
            }}
          />
        )}
      </div>

      <div className="question-control">
        <button
          aria-label="Check answer"
          className="cta cta-1"
          onClick={() => setChecked(true)}
          disabled={checked}
        >
          <span>{selectedAnswer ? "Check answer" : "Show answer"}</span>
        </button>
      </div>
    </div>
  );
}
