import QuestionCard from "@components/QuestionCard";

import type { ExamData } from "@pages/ExamPage";
import type { ExamSearchQuestion } from "..";

interface Props {
  exam: ExamData;
  questions: ExamSearchQuestion[];
  subject?: "Physics" | "Chemistry" | "Mathematics";
}

const QuestionList = ({ exam, questions }: Props) => {
  return (
    <ul className="question-list">
      {questions
        .filter(() => true)
        .map((question) => (
          <QuestionCard
            question={{
              ...question,
              exams: [exam],
            }}
            key={question.id}
          />
        ))}
    </ul>
  );
};

export default QuestionList;
