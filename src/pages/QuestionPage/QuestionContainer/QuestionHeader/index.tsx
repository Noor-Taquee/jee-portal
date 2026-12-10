import "./style.css";

import { BugIcon } from "lucide-react";
import type { AppCompatibleQuestion } from "../../../../utils/parseQuestion";
import { useState } from "react";
import ReportDialog from "./ReportDialog";

interface Props {
  question: AppCompatibleQuestion;
}

const QuestionHeader = ({ question }: Props) => {
  const [reportDialog, setReportDialog] = useState(false);

  return (
    <header className="question-header">
      <div className="question-type-info">
        <p className="question-type-label">{question.type.name}</p>
        <div className="marks-box">
          <span className="correct">{question.type.correct}</span>
          <span className="unattempted">{question.type.unattempted}</span>
          <span className="incorrect">{question.type.incorrect}</span>
        </div>
      </div>
      <button
        title="Report Error"
        name="report-button"
        className="report-question"
        onClick={() => setReportDialog(true)}
      >
        <BugIcon />
      </button>

      <ReportDialog
        reportDialog={reportDialog}
        setReportDialog={setReportDialog}
      />
    </header>
  );
};

export default QuestionHeader;
