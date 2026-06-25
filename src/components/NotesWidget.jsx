import React from "react";
import { useStore } from "../store/useStore";

const NotesWidget = () => {
  const notes = useStore((state) => state.notes);
  const setNotes = useStore((state) => state.setNotes);

  const handleNotesChange = (e) => {
    setNotes(e.target.value);
  };

  const handleClear = () => {
    setNotes("");
  };

  return (
    <div className="widget-card widget-notes">
      <div className="notes-header">
        <h2 className="notes-title">All notes</h2>
        {notes && (
          <button onClick={handleClear} className="notes-clear-btn">
            Clear
          </button>
        )}
      </div>
      <textarea
        value={notes}
        onChange={handleNotesChange}
        placeholder="Write your quick memos here..."
        className="notes-textarea"
      />
      <div className="notes-footer">
        <span>{notes.trim().length > 0 ? "Saved" : "Empty notepad"}</span>
      </div>
    </div>
  );
};

export default NotesWidget;
