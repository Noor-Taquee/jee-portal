import "./style.css";

import InputBox from "@components/InputBox";

interface props {
  /** Label text that appears on top of input box.  */
  label: string;

  /** Error message to display below the input box. */
  error: string | undefined;

  /** The content to display inside the input box. */
  children: React.ReactNode;
}

export default function InputArea({ label, children, error }: props) {
  return (
    <div className="input-area">
      <label>
        {label}
        <InputBox>{children}</InputBox>
      </label>
      {error && <span className="error-text">{error}</span>}
    </div>
  );
}
