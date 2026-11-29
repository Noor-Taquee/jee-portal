import "./style.css";

import { CircleXIcon } from "lucide-react";

interface Props {
  failure: { message: string; cause?: string };
  handleUpload: () => void;
  discard: () => void;
}

export default function FailureDialog({
  failure,
  handleUpload,
  discard,
}: Props) {
  return (
    <div
      id="failure-dialog"
      className="upload-dialog"
    >
      <CircleXIcon className="head-icon" />

      <h2 className="header">Upload Failed</h2>
      <small>{failure.message}</small>

      {failure.cause && (
        <details id="upload-failure-details">
          <summary>Details</summary>
          <div className="content">
            <div>
              <p>{failure.cause}</p>
            </div>
          </div>
        </details>
      )}

      <div className="button-container">
        <button
          className="cta cta-1"
          onClick={discard}
        >
          <span>Discard</span>
        </button>

        {failure.message === "network" && (
          <button
            className="cta cta-1"
            onClick={handleUpload}
          >
            <span>Retry</span>
          </button>
        )}
      </div>
    </div>
  );
}
