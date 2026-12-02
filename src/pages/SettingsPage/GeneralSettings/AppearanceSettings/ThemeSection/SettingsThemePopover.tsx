import { useSettings } from "../../../../../hooks/useSettings";
import { useAutoClosePopover } from "../../../../../hooks/useAutoClosePopover";

import { CheckIcon } from "lucide-react";

export default function SettingsThemePopover() {
  const settings = useSettings();
  useAutoClosePopover("settings-theme-popover");

  return (
    <div
      role="menu"
      id="settings-theme-popover"
      popover="auto"
      className="popover-card down left-level"
      style={{ positionAnchor: "--settings-theme-popover-anchor" }}
    >
      <div className="vertical-container">
        <button
          aria-label="Light"
          role="menuitemradio"
          aria-checked={settings.theme === "light" ? "true" : "false"}
          className="popover-entry"
          onClick={() => {
            if (settings.theme !== "light") {
              settings.changeTheme();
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
              settings.changeTheme();
            }
          }}
        >
          <span>Dark</span>
          {settings.theme === "dark" && <CheckIcon className="check" />}
        </button>
      </div>
    </div>
  );
}
