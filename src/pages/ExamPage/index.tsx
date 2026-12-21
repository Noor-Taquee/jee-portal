import "./style.css";

import { Outlet, useParams } from "react-router-dom";
import { useFetch } from "@hooks/useFetch";
import PageLoader from "@components/PageLoader";
import ConditionalComponent from "@components/ConditionalComponent";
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

  const { loading, result, error, retry } = useFetch<{
    exam: ExamData;
  }>(`/api/jee/search/exam/byId?examId=${examId}`);

  return (
    <div
      id="exam-page"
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
            <Outlet context={{ exam: result.exam } satisfies ExamOutletContext} />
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
