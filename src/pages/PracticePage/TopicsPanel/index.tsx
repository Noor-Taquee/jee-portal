import "./style.css";

import { useState } from "react";
import {
  useTopicsMap,
  type TopicSubject,
  type TopicUnit,
} from "../../../hooks/useTopicsMap";
import { Helmet } from "react-helmet-async";
import { useSearchParams } from "react-router-dom";
import ConditionalComponent from "../../../components/ConditionalComponent";
import PageLoader from "../../../components/PageLoader";
import TopicCard from "./TopicCard";
import SubjectPicker from "./SubjectPicker";

export type SubjectFilters = "Physics" | "Chemistry" | "Mathematics";
const subjectFilters = ["Physics", "Chemistry", "Mathematics"] as const;

function checkFilter(rf: string): rf is SubjectFilters {
  return subjectFilters.includes(rf as SubjectFilters);
}

const TopicsPanel = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const f = searchParams.get("filter") ?? "Physics";

  const [filter, setFilter] = useState<SubjectFilters>(
    checkFilter(f) ? f : "Physics"
  );

  const { topics } = useTopicsMap(true);

  function selectFilter(newFilter: SubjectFilters) {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set("filter", newFilter);
    setSearchParams(nextParams);
    setFilter(newFilter);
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
        show={Boolean(topics)}
        fallback={<PageLoader />}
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
    <div className="unit-section">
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
