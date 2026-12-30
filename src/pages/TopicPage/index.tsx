import "./style.css";

import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import PageLoader from "@components/PageLoader";
import QuestionCard from "@components/QuestionCard";
import TopicHeader from "./TopicHeader";

type TopicSearchQuestion = {
  id: number;
  type: number;
  question_text: string;
  attempts_count: number;

  exams: {
    id: number;
    name: string;
    exam_type: string;
    date: string;
  }[];
};

type data = {
  topic: {
    id: number;
    name: string;
    subject: string;
    unit: string;
  };
  questions: TopicSearchQuestion[];
};

const TopicPage = () => {
  const { topic } = useParams();
  const topicId = topic?.split("-")[0];

  const { data, isPending, isError, refetch } = useQuery<data>({
    queryKey: ["question", `topic-${topicId}`],
    queryFn: ({ signal }) => getQuestions(topicId ?? "0", signal),
    enabled: Boolean(topicId),
    retry: false,
  });

  if (isPending) return <PageLoader />;

  if (isError) return <ErrorPage retry={refetch} />;

  return (
    <div
      id="topic-questions-page"
      className="app-panel"
    >
      <TopicHeader topic={data.topic} />
      <div className="question-list">
        {data.questions.map((question) => (
          <QuestionCard
            question={question}
            key={question.id}
          />
        ))}
      </div>
    </div>
  );
};

const ErrorPage = ({ retry }: { retry: () => void }) => {
  return (
    <div>
      <p>{"Couldn't load"}</p>
      <button
        aria-label="Retry"
        onClick={retry}
        className="cta cta-1"
      >
        <span>Retry</span>
      </button>
    </div>
  );
};

const getQuestions = async (topicId: string, signal: AbortSignal) => {
  const response = await fetch(
    `/api/jee/search/question/byTopic?topicId=${topicId}`,
    { signal: signal }
  );

  const data: {
    success?: boolean;
    result?: {
      topic: {
        id: number;
        name: string;
        subject: string;
        unit: string;
      };
      questions: TopicSearchQuestion[];
    };
    error?: string;
  } = await response.json();

  console.log(data);

  if (!response.ok || !data.success || !data.result) {
    throw new Error("Unable to load questions");
  }

  return data.result;
};

export default TopicPage;
