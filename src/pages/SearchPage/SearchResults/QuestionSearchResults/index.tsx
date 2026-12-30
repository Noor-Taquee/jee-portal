import "./style.css";

import { useQuery } from "@tanstack/react-query";
import PageLoader from "@components/PageLoader";
import QuestionSearchCard from "@components/QuestionCard";

type SearchQuestion = {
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

interface Props {
  query: string;
}

const QuestionSearchResults = ({ query }: Props) => {
  const {
    data: questions,
    isPending,
    isError,
  } = useQuery({
    queryKey: ["search", "question", query],
    queryFn: ({ signal }) => fetchQuestions(query, signal),
    enabled: Boolean(query),
  });

  if (isPending) return <PageLoader />;

  if (isError || !questions) {
    return <p>Unable to search questions. Please try again.</p>;
  }

  if (questions.length === 0) {
    return <NoQuestion query={query} />;
  }

  return (
    <div id="question-search-results">
      {questions.map((question) => (
        <QuestionSearchCard
          question={question}
          key={question.id}
        />
      ))}
    </div>
  );
};

function NoQuestion({ query }: { query: string }) {
  return (
    <div className="error-states">
      <p>
        {/* oxlint-disable-next-line react/no-unescaped-entities */}
        No questions found matching "<strong>{query}</strong>"
      </p>
    </div>
  );
}

const fetchQuestions = async (query: string, signal: AbortSignal) => {
  const response = await fetch(
    `/api/jee/searchQuestion/byText?search=${encodeURIComponent(query)}`,
    { signal: signal }
  );

  const data: {
    success: boolean;
    questions?: SearchQuestion[];
  } = await response.json();

  if (!response.ok || !data.success) {
    throw new Error("Unable to search questions");
  }

  return data.questions ?? [];
};

export default QuestionSearchResults;
