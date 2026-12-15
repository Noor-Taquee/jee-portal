import { useRef } from "react";
import { CheckIcon } from "lucide-react";
import { useSettings } from "@hooks/useSettings";
import { useAutoClosePopover } from "@hooks/useAutoClosePopover";
import { usePopoverDismiss } from "@hooks/usePopoverDismiss";

const SettingsThemePopover = () => {
  const handleRef = useRef<HTMLSpanElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  usePopoverDismiss(cardRef, handleRef);
  useAutoClosePopover("settings-theme-popover");

  const settings = useSettings();

  return (
    <div
      ref={cardRef}
      role="menu"
      id="settings-theme-popover"
      popover="auto"
      className="popover-card down left-level"
      style={{ positionAnchor: "--settings-theme-popover-anchor" }}
    >
      <span
        ref={handleRef}
        className="handle"
      ></span>
      <div className="vertical-container">
        <button
          aria-label="system"
          role="menuitemradio"
          aria-checked={settings.theme === "system" ? "true" : "false"}
          className="popover-entry"
          onClick={() => {
            if (settings.theme !== "system") {
              settings.changeTheme("system");
            }
          }}
        >
          <span>System</span>
          {settings.theme === "system" && <CheckIcon className="check" />}
        </button>
        <button
          aria-label="Light"
          role="menuitemradio"
          aria-checked={settings.theme === "light" ? "true" : "false"}
          className="popover-entry"
          onClick={() => {
            if (settings.theme !== "light") {
              settings.changeTheme("light");
            }
          }}
        >
          <span>Light</span>
          {settings.theme === "light" && <CheckIcon className="check" />}
        </button>
        <button
          aria-label="Dark"
          role="menuitemradio"
          aria-checked={settings.theme === "dark" ? "true" : "false"}
          className="popover-entry"
          onClick={() => {
            if (settings.theme !== "dark") {
              settings.changeTheme("dark");
            }
          }}
        >
          <span>Dark</span>
          {settings.theme === "dark" && <CheckIcon className="check" />}
        </button>
      </div>
    </div>
  );
};

export default SettingsThemePopover;
