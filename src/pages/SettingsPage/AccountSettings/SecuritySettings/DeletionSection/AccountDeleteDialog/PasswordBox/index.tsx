import { Tooltip, tooltipParent } from "@components/Tooltip";
import "./style.css";

import { CircleQuestionMarkIcon } from "@icons";

interface Props {
  password: string;
  setPassword: React.Dispatch<React.SetStateAction<Props["password"]>>;
  setError: React.Dispatch<React.SetStateAction<string | null>>;
}

const PasswordBox = ({ password, setPassword, setError }: Props) => {
  const stmt =
    "To prevent unauthorized actions and accidental data loss, you are required to enter your password.";

  return (
    <div id="deletion-pass-container">
      <div className="header">
        <label htmlFor="deletion-pass-input">
          Enter your account password:
        </label>
        <button
          {...tooltipParent("dlt-pass-hlp")}
          className="help-button"
          type="button"
          aria-label={stmt}
        >
          <CircleQuestionMarkIcon />
        </button>
        <Tooltip
          id="dlt-pass-hlp"
          label={stmt}
        />
      </div>
      <input
        id="deletion-pass-input"
        name="password"
        type="password"
        autoComplete="current-password"
        value={password}
        onChange={(e) => {
          setError(null);
          const value = e.target.value;
          setPassword(value);
        }}
      />
    </div>
  );
};

export default PasswordBox;
