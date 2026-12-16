import "./style.css";

import { Link } from "react-router-dom";
import { ChevronRight, GoalIcon } from "lucide-react";

interface Props {
  topic: {
    id: number;
    name: string;
    subject: string;
    unit: string;
  };
}

const TopicHeader = ({ topic }: Props) => {
  return (
    <header className="topic-header">
      <GoalIcon className="topic-icon" />
      <div>
        <div className="topic-breadcrumb">
          <Link to={`/practice/topics?filter=${topic.subject}`}>
            <span>{topic.subject}</span>
          </Link>
          <ChevronRight />
          <span>{topic.unit}</span>
        </div>
        <p className="topic-title">{topic.name}</p>
      </div>
    </header>
  );
};

export default TopicHeader;
