import "./style.css";

import { Outlet, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import PageLoader from "@components/PageLoader";

import ExamHeader from "./ExamHeader";

export type ExamData = {
  id: number;
  name: string;
  exam_type: string;
  date: string;
};

export type ExamOutletContext = {
  exam: ExamData;
};

const ExamPage = () => {
  const { examId } = useParams();

  const { data, isPending, isError, refetch, isRefetching } = useQuery({
    queryKey: ["exam", examId],
    queryFn: ({ signal }) => getExam(examId ?? "0", signal),
    enabled: Boolean(examId),
  });

  if (isPending) return <PageLoader />;

  if (isError || !data || !data.exam) {
    return (
      <ErrorPage
        retry={refetch}
        isRetrying={isRefetching}
      />
    );
  }

  return (
    <div
      id="exam-page"
      className="app-panel"
    >
      <ExamHeader exam={data.exam} />
      <Outlet context={{ exam: data.exam } satisfies ExamOutletContext} />
    </div>
  );
};

const ErrorPage = ({
  retry,
  isRetrying,
}: {
  retry: () => void;
  isRetrying: boolean;
}) => {
  return (
    <div>
      <p>{"Couldn't load"}</p>
      <button
        onClick={retry}
        disabled={isRetrying}
      >
        <span>Retry</span>
      </button>
    </div>
  );
};

const getExam = async (examId: string, signal: AbortSignal) => {
  const response = await fetch(`/api/jee/search/exam/byId?examId=${examId}`, {
    signal: signal,
  });
  const data: {
    success?: boolean;
    result?: { exam?: ExamData };
    error?: string;
  } = await response.json();

  if (!response.ok || !data.success) {
    throw new Error("Couldn't load exam data");
  }

  return data.result;
};

export default ExamPage;
