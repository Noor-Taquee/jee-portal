import "./style.css";

import { useQuery } from "@tanstack/react-query";
import { USER_SESSION_TOKEN_KEY } from "@context/UserContext/Provider";
import { DiscreteLoaderIcon } from "@icons";

import SessionTable from "./SessionTable";

export type Session = {
  session_token: string;
  device: string;
  agent: string;
  created_at: string;
  expires_at: string;
};

const SessionSection = () => {
  const { data, isPending, isError } = useQuery({
    queryKey: ["user-sessions"],
    queryFn: ({ signal }) => getSessions(signal),
  });

  if (isPending)
    return (
      <div>
        <DiscreteLoaderIcon className="spin" />
      </div>
    );

  if (isError || !data) return <div>{"Couldn't load"}</div>;

  return (
    <section className="settings-section content-based">
      <div className="settings-property">
        <p>Sessions</p>
        <small>See all active sessions</small>
      </div>
      <div className="settings-value">
        <SessionTable sessions={data} />
      </div>
    </section>
  );
};

const getSessions = async (signal: AbortSignal): Promise<Session[]> => {
  const response = await fetch("/api/user/activity/sessions", {
    method: "GET",
    headers: {
      Authorization: `Bearer ${localStorage.getItem(USER_SESSION_TOKEN_KEY)}`,
    },
    signal: signal,
  });

  const data = (await response.json()) as {
    success?: boolean;
    result?: Session[];
    error?: string;
  };

  if (!response.ok || !data.success || !data.result) {
    throw new Error(data.error || "Couldn't load sessions");
  }

  return data.result;
};

export default SessionSection;
