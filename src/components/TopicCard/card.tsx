import "./style.css";

import { Link } from "react-router-dom";
import { ChevronRightIcon } from "@icons";
import type { Topic } from "@lib/queryOptions/topicsQueryOptions";

interface Props {
  topic: Topic;
}

const TopicCard = ({ topic }: Props) => {
  return (
    <Link
      role="listitem"
      className="topic-card"
      to={`/topic/${String(topic.id)}-${topic.slug}`}
    >
      <span>{topic.name}</span>
      <ChevronRightIcon />
    </Link>
  );
};

export default TopicCard;
