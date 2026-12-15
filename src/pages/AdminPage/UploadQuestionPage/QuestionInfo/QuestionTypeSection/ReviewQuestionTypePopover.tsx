import { useRef } from "react";
import { CheckIcon } from "lucide-react";
import { usePopoverDismiss } from "@hooks/usePopoverDismiss";
import { useAutoClosePopover } from "@hooks/useAutoClosePopover";
import type { ReviewQuestion, SetQuestion } from "../../index";

interface Props {
  question: ReviewQuestion;
  setQuestion: SetQuestion;
}

export default function ReviewQuestionTypePopover({
  question,
  setQuestion,
}: Props) {
  const handleRef = useRef<HTMLSpanElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  usePopoverDismiss(cardRef, handleRef);
  useAutoClosePopover("review-question-type-popover");

  return (
    <div
      ref={cardRef}
      popover="auto"
      role="menu"
      id="review-question-type-popover"
      className="popover-card down left-level"
      style={{ positionAnchor: "--review-question-popover-anchor" }}
    >
      <span
        ref={handleRef}
        className="handle"
      ></span>
      <div className="vertical-container">
        <button
          aria-label="MCQ (Single Correct Answer)"
          role="menuitemradio"
          aria-checked={question.type === 1 ? "true" : "false"}
          className="popover-entry"
          onClick={() => {
            setQuestion((current) =>
              current
                ? {
                    ...current,
                    type: 1,
                    options: question.options || ["", "", "", ""],
                    correct_answer: "A",
                    numerical_tolerance: 0,
                  }
                : current
            );
          }}
        >
          <span>MCQ (Single Correct Answer)</span>
          {question.type === 1 && <CheckIcon className="check" />}
        </button>
        <button
          aria-label="Numerical"
          role="menuitemradio"
          aria-checked={question.type === 1 ? "true" : "false"}
          className="popover-entry"
          onClick={() => {
            setQuestion((current) =>
              current
                ? {
                    ...current,
                    type: 6,
                    options: null,
                    correct_answer: 0,
                  }
                : current
            );
          }}
        >
          <span>Numerical</span>
          {question.type === 6 && <CheckIcon className="check" />}
        </button>
      </div>
    </div>
  );
}
