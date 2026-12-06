import "./style.css";

interface Props {
  label?: string;
}

/**
 * Loading animation of the app logo.
 *
 * Target `.app-loader` in CSS to set its size (`--size`) and color.
 */
const AppLoader = ({ label = "Loading" }: Props) => {
  return (
    <span
      className="app-loader"
      role="status"
      aria-label={label}
    >
      <svg
        viewBox="19 19 62 63"
        aria-hidden="true"
        focusable="false"
      >
        <path
          className="app-loader__arch app-loader__track"
          pathLength="100"
          d="M24 82V50A26 26 0 0 1 76 50V82"
        />
        <path
          className="app-loader__arch app-loader__chase"
          pathLength="100"
          d="M24 82V50A26 26 0 0 1 76 50V82"
        />
        <path
          className="app-loader__door"
          d="M38.6 82V54A11.4 11.4 0 0 1 61.4 54V82Z"
        />
      </svg>
    </span>
  );
};

export default AppLoader;
