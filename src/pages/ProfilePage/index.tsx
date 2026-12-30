import "./style.css";

import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import PageLoader from "@components/PageLoader";

import UserProfile from "./UserProfile";
import UserNotFound from "./UserNotFound";

type SearchedUser = {
  username: string;
  name: string;
  role: string;
  visibility: "none" | "users" | "public";
};

type Result = {
  user?: SearchedUser;
  visible: boolean;
};

const ProfilePage = () => {
  const { username } = useParams<{ username: string }>();

  const { data, isPending, isError, refetch, isRefetching } = useQuery({
    queryKey: ["user", username],
    queryFn: () => getUser(username ?? ""),
    enabled: Boolean(username),
  });

  if (isPending) return <PageLoader />;

  if (isError || !data) {
    return (
      <div>
        <p>{"Couldn't load user profile"}</p>
        <button
          className="cta cta-1"
          onClick={() => refetch()}
          disabled={isRefetching}
        >
          <span>Retry</span>
        </button>
      </div>
    );
  }

  if (!data.user) return <UserNotFound username={username} />;

  return (
    <div
      id="profile-page"
      className="app-panel"
    >
      <UserProfile user={data.user} />
    </div>
  );
};

const getUser = async (username: string) => {
  const response = await fetch(
    `/api/search/user/byUsername?search=${username}`
  );

  const data: {
    success?: boolean;
    result?: Result;
    error?: string;
  } = await response.json();

  if (!response.ok || !data.success || !data.result) {
    throw new Error("Couldn't find the user");
  }

  return data.result;
};

export default ProfilePage;
