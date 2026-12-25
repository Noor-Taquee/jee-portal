import "./style.css";

import { DiscreteLoaderIcon } from "@icons";

export default function LoadingDialog() {
  return (
    <div
      id="loading-dialog"
      className="upload-dialog"
    >
      <DiscreteLoaderIcon className="head-icon spin" />
      <h2 className="header">Uploading</h2>
    </div>
  );
}
