import React, { useState, useEffect } from "react";
import "./Notes.css";

const Notes = () => {
  const [note, setNote] = useState("");

  useEffect(() => {
    const savedNote = localStorage.getItem("note");
    if (savedNote) setNote(savedNote);
  }, []);

  const handleChange = (e) => {
    setNote(e.target.value);
    localStorage.setItem("note", e.target.value);
  };

  return (
    <div className="notes">
      <h3>Notes</h3>
      <textarea
        value={note}
        onChange={handleChange}
        placeholder="Write your notes..."
      />
    </div>
  );
};

export default Notes;