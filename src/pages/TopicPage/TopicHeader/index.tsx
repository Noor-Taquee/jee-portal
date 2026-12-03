import { TargetIcon } from "lucide-react";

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
    <header className="panel-header">
      <div className="topic-header">
        <TargetIcon />
        <div>
          <p>{topic.name}</p>
          <div>
            <small>
              {topic.unit}, {topic.subject}
            </small>
          </div>
        </div>
      </div>
    </header>
  );
}


export default TopicHeader;
