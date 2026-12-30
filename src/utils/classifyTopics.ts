import type {
  Topic,
  TopicSubject,
  TopicUnit,
} from "@lib/queryOptions/topicsQueryOptions";

export const classifyTopics = (topics?: Topic[]) => {
  if (!topics) return null;

  const subjectMap = new Map<string, Map<string, Topic[]>>();

  for (const topic of topics) {
    const subName = topic.subject || "General";
    const unitName = topic.unit || "Miscellaneous";

    if (!subjectMap.has(subName)) {
      subjectMap.set(subName, new Map());
    }
    const unitMap = subjectMap.get(subName)!;

    if (!unitMap.has(unitName)) {
      unitMap.set(unitName, []);
    }
    unitMap.get(unitName)!.push(topic);
  }

  const subjects: TopicSubject[] = [];

  for (const [subName, unitMap] of subjectMap.entries()) {
    const units: TopicUnit[] = [];

    for (const [unitName, topicsList] of unitMap.entries()) {
      units.push({ name: unitName, topics: topicsList });
    }

    subjects.push({ name: subName, units });
  }

  return subjects;
};
