import "./style.css";

import type { Topic } from "../../../../hooks/useTopicsMap";
import { Link } from "react-router-dom";
import { ChevronRightIcon } from "lucide-react";

interface Props {
  topic: Topic;
}

export default function TopicCard({ topic }: Props) {
  return (
    <li className="topic-card">
      <Link to={`/topic/${String(topic.id)}-${topic.slug}`}>
        <span>{topic.name}</span>

        <ChevronRightIcon />
      </Link>
    </li>
  );
}
