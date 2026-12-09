import "./style.css";

interface Props {
  /** Accessible name. Omit when the logo sits next to the app name (it's then decorative). */
  label?: string;
}

/**
 * The app logo.
 *
 * Target `.app-logo` in CSS to set its size (`--size`) and color.
 */
const AppLogo = ({ label }: Props) => {
  return (
    <svg
      className="app-logo"
      viewBox="19 19 62 63"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      <path
        className="app-logo__arch"
        d="M24 82V50A26 26 0 0 1 76 50V82"
      />
      <path
        className="app-logo__door"
        d="M38.6 82V54A11.4 11.4 0 0 1 61.4 54V82Z"
      />
    </svg>
  );
};

export default AppLogo;
