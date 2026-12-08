import "./style.css";

import { CircleCheckIcon } from "lucide-react";

interface Props {
  discard: () => void;
}

export default function SuccessDialog({ discard }: Props) {
  return (
    <div
      id="success-dialog"
      className="upload-dialog"
    >
      <CircleCheckIcon className="head-icon" />

      <h2 className="header">Upload Successful</h2>
      <small>The question has been successfully uploaded.</small>

      <div className="button-container">
        <button
          className="cta cta-1"
          onClick={discard}
        >
          <span>Close</span>
        </button>
      </div>
    </div>
  );
}
