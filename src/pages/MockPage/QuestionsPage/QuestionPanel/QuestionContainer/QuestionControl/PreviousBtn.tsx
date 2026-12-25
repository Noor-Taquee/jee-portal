import { ChevronLeftIcon } from "@icons";
import ActionBtn from "@components/ActionBtn";

interface PreviousBtnProps {
  questionNo: number;
  setQuestionNo: (n: number) => void;
}

export default function PreviousBtn({
  questionNo,
  setQuestionNo,
}: PreviousBtnProps) {
  return (
    <ActionBtn
      title="Previous question"
      className="question-control-btn"
      onClick={() => {
        if (questionNo <= 1) return;
        setQuestionNo(questionNo - 1);
      }}
      disabled={questionNo <= 1}
    >
      <ChevronLeftIcon />
      <p>{"Previous"}</p>
    </ActionBtn>
  );
}
