import "./style.css";

import { useEffect, useRef } from "react";

interface Props {
  reportDialog: boolean;
  setReportDialog: React.Dispatch<React.SetStateAction<boolean>>;
}

const ReportDialog = ({ reportDialog }: Props) => {
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const el = dialogRef.current;
    if (!el) return;

    if (reportDialog) {
      if (!el.open) {
        el.showModal();
      }
    } else if (el.open) {
      el.close();
    }
  }, [reportDialog]);

  return (
    <dialog
      ref={dialogRef}
      id="question-report-dialog"
    >
      <button>
        <span>Cancel</span>
      </button>
    </dialog>
  );
};

export default ReportDialog;
