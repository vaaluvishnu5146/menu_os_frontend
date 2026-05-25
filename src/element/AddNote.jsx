import React from "react";

export default function AddNote() {
  return (
    <div className="notes-container">
      <div className="notes-title">Add note / request</div>
      <textarea
        className="notes-input"
        rows="2"
        placeholder="E.g. Less sweet, allergies, etc."
      ></textarea>
    </div>
  );
}
