import "./style.css";

import { Helmet } from "react-helmet-async";
import { useSearchParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import {
  topicsQueryOptions,
  type TopicSubject,
  type TopicUnit,
} from "@lib/queryOptions/topicsQueryOptions";
import { classifyTopics } from "@utils/classifyTopics";
import { TopicCard } from "@components/TopicCard";
import ConditionalComponent from "@components/ConditionalComponent";

import SubjectPicker from "./SubjectPicker";
import TopicsLoader from "./TopicsLoader";

export type SubjectFilters = "Physics" | "Chemistry" | "Mathematics";
const subjectFilters = ["Physics", "Chemistry", "Mathematics"] as const;

function checkFilter(rf: string): rf is SubjectFilters {
  return subjectFilters.includes(rf as SubjectFilters);
}

const TopicsPanel = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { data, isPending } = useQuery(topicsQueryOptions());

  const topics = classifyTopics(data);

  const f = searchParams.get("filter") ?? "Physics";
  const filter = checkFilter(f) ? f : "Physics";

  function selectFilter(newFilter: SubjectFilters) {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set("filter", newFilter);
    setSearchParams(nextParams);
  }

  const filteredTopics = topics?.filter((subject) => {
    return subject.name === filter;
  });

  return (
    <div
      id="topics-panel"
      className="practice-panel"
    >
      <Helmet>
        <title>Practice by topic | JEE Portal</title>
        <meta
          name="description"
          content="Browse question from different topics."
        />
      </Helmet>

      <header className="panel-header">
        <div>
          <h1>Practice by topic</h1>
          <small>Pick a topic and start a focused practice session.</small>
        </div>
      </header>

      <SubjectPicker
        filter={filter}
        setFilter={selectFilter}
      />

      <ConditionalComponent
        show={!isPending}
        fallback={<TopicsLoader />}
      >
        {filteredTopics?.map((subject) => (
          <SubjectSection
            subject={subject}
            key={subject.name}
          />
        ))}
      </ConditionalComponent>
    </div>
  );
};

const SubjectSection = ({ subject }: { subject: TopicSubject }) => {
  return (
    <section className="subject-section">
      <div className="scroll">
        {subject.units.map((unit) => (
          <UnitSection
            unit={unit}
            key={unit.name}
          />
        ))}
      </div>
    </section>
  );
};

const UnitSection = ({ unit }: { unit: TopicUnit }) => {
  const topicsCount = unit.topics.length;

  return (
    <div
      data-topic-name={unit.name}
      className="unit-section"
    >
      <header>
        <h3>{unit.name}</h3>
        <small>{`${topicsCount} ${topicsCount === 1 ? "topic" : "topics"}`}</small>
      </header>
      <ul>
        {unit.topics.map((topic) => (
          <TopicCard
            topic={topic}
            key={topic.id}
          />
        ))}
      </ul>
    </div>
  );
};

export default TopicsPanel;
