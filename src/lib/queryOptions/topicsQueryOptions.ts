import { queryOptions } from "@tanstack/react-query";

export type Topic = {
  id: number;
  name?: string;
  subject?: "Physics" | "Chemistry" | "Mathematics";
  unit?: string;
  slug?: string;
};

export type TopicSubject = {
  name: string;
  units: TopicUnit[];
};

export type TopicUnit = {
  name: string;
  topics: Topic[];
};

export type Topics = Map<number, Topic>;

export const topicsQueryOptions = () => {
  return queryOptions({
    queryKey: ["topics"],
    queryFn: ({ signal }) => getTopics(signal),
  });
};

async function getTopics(signal: AbortSignal) {
  const response = await fetch("/api/jee/topics", { signal: signal });
  const data: {
    success: boolean;
    topics: Topic[];
  } = await response.json();

  if (!response.ok || !data.success) {
    throw new Error("Failed to load topics map");
  }

  return data.topics;
}
