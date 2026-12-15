import { useRef } from "react";
import { useSearchParams } from "react-router-dom";
import { BookSearchIcon, CheckIcon, UserSearchIcon } from "lucide-react";
import { useAutoClosePopover } from "@hooks/useAutoClosePopover";
import { usePopoverDismiss } from "@hooks/usePopoverDismiss";

export default function SearchFilterPopover() {
  const handleRef = useRef<HTMLSpanElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  usePopoverDismiss(cardRef, handleRef);
  useAutoClosePopover("search-filter-popover");

  const [searchParams, setSearchParams] = useSearchParams();
  const selectedType =
    searchParams.get("type") === "users" ? "users" : "question";

  function selectType(type: "question" | "users") {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set("type", type);
    setSearchParams(nextParams);
  }

  return (
    <div
      ref={cardRef}
      popover="auto"
      role="menu"
      id="search-filter-popover"
      className="popover-card down left-level"
      style={{ positionAnchor: "--search-filter-popover-anchor" }}
    >
      <span
        ref={handleRef}
        className="handle"
      ></span>
      <div className="vertical-container">
        <button
          aria-label="Question"
          role="menuitemradio"
          aria-checked={selectedType === "question"}
          className="popover-entry"
          onClick={() => selectType("question")}
        >
          <BookSearchIcon />
          <span>Question</span>
          {selectedType === "question" && <CheckIcon className="check" />}
        </button>
        <button
          aria-label="Users"
          role="menuitemradio"
          aria-checked={selectedType === "users"}
          className="popover-entry"
          onClick={() => selectType("users")}
        >
          <UserSearchIcon />
          <span>Users</span>
          {selectedType === "users" && <CheckIcon className="check" />}
        </button>
      </div>
    </div>
  );
}
