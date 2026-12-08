import "./style.css";

import { useState } from "react";
import { PenLineIcon, SaveIcon } from "lucide-react";
import TextRenderer from "@components/TextRenderer";

interface Props {
  text: string;
  onSave: (newText: string) => void;
}

export default function EditableText({ text, onSave }: Props) {
  const [editMode, setEditMode] = useState(false);
  const [newText, setNewText] = useState(text);

  return (
    <div className="editable-text-container">
      {editMode ? (
        <textarea
          id="question-editor"
          value={newText}
          onChange={(e) => {
            setNewText(e.target.value);
          }}
        />
      ) : (
        <TextRenderer content={text} />
      )}
      <div className="button-container">
        <button
          className="cta cta-1"
          onClick={() => {
            if (editMode) {
              onSave(newText);
            }
            setEditMode((p) => !p);
          }}
        >
          {editMode ? <SaveIcon /> : <PenLineIcon />}
          {editMode ? <span>Save</span> : <span>Edit</span>}
        </button>
      </div>
    </div>
  );
}
