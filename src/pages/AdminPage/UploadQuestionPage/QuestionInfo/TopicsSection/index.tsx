import "./style.css";

import { PlusIcon } from "lucide-react";
import { useTopicsMap } from "@hooks/useTopicsMap";
import TopicPickerPopover from "./TopicPickerPopover";
import type { ReviewQuestion, SetQuestion } from "../../index";


interface Props {
  question: ReviewQuestion;
  setQuestion: SetQuestion;
}

export default function TopicsSection({ question, setQuestion }: Props) {
  const { topics, loading } = useTopicsMap();

  return (
    <div
      className="review-question-info-section"
      id="topic-section"
    >
      <h4 className="section-header">Topics</h4>
      <div
        id="topic-holder"
        style={{ anchorName: "--review-topic-picker-popover-anchor" }}
      >
        {(loading || !topics) && (
          <>
            <p className="topic-pill loading"></p>
            <p className="topic-pill loading"></p>
          </>
        )}

        {!loading &&
          question.topics.map((topic, index) => (
            <p
              className="topic-pill"
              key={`${topic}-${index}`}
            >
              {topics?.get(topic)?.name || "unknown"}
            </p>
          ))}

        {!loading && (
          <button
            id="add-topic-button"
            title="Add Topic"
            popoverTarget="review-topic-picker-popover"
          >
            <PlusIcon />
          </button>
        )}

        <TopicPickerPopover
          topics={topics}
          question={question}
          setQuestion={setQuestion}
        />
      </div>
    </div>
  );
}
