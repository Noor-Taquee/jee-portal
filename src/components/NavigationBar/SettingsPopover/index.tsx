import "./style.css";

import { useRef } from "react";
import { Link } from "react-router-dom";
import {
  ChevronRightIcon,
  InfoIcon,
  LogOutIcon,
  SettingsIcon,
  UserCircle2Icon,
} from "@icons";
import { useUser } from "@hooks/useUser";
import { useAutoClosePopover } from "@hooks/useAutoClosePopover";
import { usePopoverDismiss } from "@hooks/usePopoverDismiss";

export default function SettingsPopover() {
  const handleRef = useRef<HTMLSpanElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  usePopoverDismiss(cardRef, handleRef);
  useAutoClosePopover("settings-popover");

  const { user, logout } = useUser();

  return (
    <div
      ref={cardRef}
      role="menu"
      popover="auto"
      id="settings-popover"
      className="popover-card up right-level"
      style={{ positionAnchor: "--settings-popover-anchor" }}
    >
      <span
        ref={handleRef}
        className="handle"
      ></span>
      <div className="vertical-container">
        <Link
          aria-label="Profile"
          role="menuitem"
          className="popover-entry"
          to={`/user/${user?.username}`}
        >
          <UserCircle2Icon />
          <span>Profile</span>
        </Link>
        <hr className="divider" />
        <Link
          aria-label="Settings"
          role="menuitem"
          className="popover-entry"
          to="/settings"
        >
          <SettingsIcon />
          <span>Settings</span>
        </Link>
        <button
          name="know-more"
          aria-label="Know more"
          role="menuitem"
          className="popover-entry linked"
          popoverTarget="know-more-popover"
          style={{ anchorName: "--know-more-popover-anschor" }}
        >
          <InfoIcon />
          <span>Know more</span>
          <ChevronRightIcon className="next" />
        </button>
        <hr className="divider" />
        <button
          name="logout"
          aria-label="Logout"
          role="menuitem"
          className="popover-entry danger"
          onClick={() => {
            logout();
          }}
        >
          <LogOutIcon />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
}
