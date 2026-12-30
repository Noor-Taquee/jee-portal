import "./style.css";

import { useQuery } from "@tanstack/react-query";
import PageLoader from "@components/PageLoader";

import UserSearchCard from "./UserSearchCard";
import UserSearchError from "./Error";

type SearchUser = {
  username: string;
  name: string;
  role: string;
  visibility: "all" | "users" | "none";
};

interface Props {
  query: string;
}

const UserSearchResults = ({ query }: Props) => {
  const {
    data: users,
    isPending,
    isError,
  } = useQuery({
    queryKey: ["search", "user", query],
    queryFn: ({ signal }) => searchUsers(query, signal),
    enabled: Boolean(query),
  });

  if (isPending) return <PageLoader />;

  if (isError || !users) return <UserSearchError />;

  if (users.length === 0) return <NoUser query={query}></NoUser>;

  return (
    <div id="user-search-results">
      {users.map((user) => (
        <UserSearchCard
          key={user.username}
          searchUser={user}
        />
      ))}
    </div>
  );
};

function NoUser({ query }: { query: string }) {
  return (
    <div className="error-states">
      <p>
        {/* oxlint-disable-next-line react/no-unescaped-entities */}
        No users found for "<strong>{query}</strong>"
      </p>
    </div>
  );
}

const searchUsers = async (query: string, signal: AbortSignal) => {
  const response = await fetch(
    `/api/search/user/byAll?search=${encodeURIComponent(query)}`,
    { signal: signal }
  );

  const data = (await response.json()) as {
    success: boolean;
    result?: SearchUser[];
  };

  if (!response.ok || !data.success) {
    throw new Error("Unable to search users");
  }

  return data.result ?? [];
};

export default UserSearchResults;
