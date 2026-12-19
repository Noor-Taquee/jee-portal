import "./style.css";

import { useParams } from "react-router-dom";
import { useFetch } from "@/hooks/useFetch";
import PageLoader from "@components/PageLoader";
import ConditionalComponent from "@components/ConditionalComponent";
import QuestionCard from "@components/QuestionCard";
import ExamHeader from "./ExamHeader";

type ExamSearchQuestion = {
  id: number;
  type: number;
  question_text: string;
  attempts_count: number;
};

type Result = {
  exam: {
    id: number;
    name: string;
    exam_type: string;
    date: string;
  };
  questions: ExamSearchQuestion[];
};

const ExamPage = () => {
  const { examId } = useParams();

  const { loading, result, error, retry } = useFetch<Result>(
    `/api/jee/search/question/byTopic?topicId=${examId}`
  );

  return (
    <div
      id="topic-questions-page"
      className="app-panel"
    >
      {loading || !result ? (
        <PageLoader />
      ) : (
        <ConditionalComponent
          show={!error}
          fallback={<ErrorPage retry={retry} />}
        >
          <ExamHeader exam={result.exam} />
          <div className="question-list">
            {result.questions.map((question) => (
              <QuestionCard
                question={{
                  ...question,
                  exams: [result.exam],
                }}
                key={question.id}
              />
            ))}
          </div>
        </ConditionalComponent>
      )}
    </div>
  );
};

function ErrorPage({ retry }: { retry: () => any }) {
  return (
    <div>
      <p>{"Couldn't load"}</p>
      <button onClick={retry}></button>
    </div>
  );
}

export default ExamPage;
