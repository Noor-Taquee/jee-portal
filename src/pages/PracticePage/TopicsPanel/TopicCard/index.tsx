import "./style.css";

import type { Topic } from "../../../../hooks/useTopicsMap";
import { Link } from "react-router-dom";
import { ChevronRightIcon } from "lucide-react";

interface Props {
  topic: Topic;
}

export default function TopicCard({ topic }: Props) {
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
}
