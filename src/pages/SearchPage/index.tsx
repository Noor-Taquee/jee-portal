import { useSearchParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ChevronsUpDownIcon } from "@icons";
import SearchBar from "./SearchBar";
import SearchFilterPopover from "./SearchFilterPopover";
import SearchResult from "./SearchResults";
import { ShowNavButton } from "@layout/NavigationBar";

export default function SearchPage() {
  const [searchParams] = useSearchParams();
  const searchType =
    searchParams.get("type") === "users" ? "users" : "questions";

  return (
    <div
      id="search-page"
      className="app-panel"
    >
      <Helmet>
        <title>Search | JEE Portal</title>
      </Helmet>

      <header className="panel-header">
        <div className="panel-name-box">
          <ShowNavButton />
          <h1>Search</h1>
        </div>
        <button
          className="select-button"
          popoverTarget="search-filter-popover"
          style={{ anchorName: "--search-filter-popover-anchor" }}
        >
          <span>{searchType}</span>
          <ChevronsUpDownIcon />
        </button>
        <SearchFilterPopover />
      </header>

      <SearchBar />

      <SearchResult />
    </div>
  );
}
