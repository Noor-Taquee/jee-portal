import "./style.css";

import { PlusIcon } from "@icons";
import { useQuery } from "@tanstack/react-query";
import {
  topicsQueryOptions,
  type Topic,
  type Topics,
} from "@lib/queryOptions/topicsQueryOptions";
import { Tooltip, tooltipParent } from "@components/Tooltip";

import type { ReviewQuestion, SetQuestion } from "../../index";
import TopicPickerPopover from "./TopicPickerPopover";

interface Props {
  question: ReviewQuestion;
  setQuestion: SetQuestion;
}

const TopicsSection = ({ question, setQuestion }: Props) => {
  const { data, isPending: loading } = useQuery(topicsQueryOptions());

  const topics = mapTopics(data);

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
          question.topics.map((topicId, index) => (
            <p
              className="topic-pill"
              key={`${topicId}-${index}`}
            >
              {topics?.get(topicId)?.name || "unknown"}
            </p>
          ))}

        {!loading && (
          <>
            <button
              {...tooltipParent("add-topic")}
              id="add-topic-button"
              popoverTarget="review-topic-picker-popover"
            >
              <PlusIcon />
            </button>
            <Tooltip
              id="add-topic"
              label="Add topic"
            />
          </>
        )}

        <TopicPickerPopover
          topics={topics}
          question={question}
          setQuestion={setQuestion}
        />
      </div>
    </div>
  );
};

const mapTopics = (topics?: Topic[]) => {
  if (!topics) return;

  const map: Topics = new Map();

  topics.forEach((topic: Topic) => {
    map.set(topic.id, topic);
  });

  return map;
};

export default TopicsSection;
