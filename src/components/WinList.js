import { useState } from "react";

export default function WinList({ wins, onRemove, onEdit, onToggleDone }) {
  const [editingIndex, setEditingIndex] = useState(null);
  const [editValue, setEditValue] = useState("");

  if (wins.length === 0) return <p>No wins yet.</p>;

  return (
    <ul className="win-list">
      {wins.map((w, i) => (
        <li key={i} className="win-item">
          <span className="win-text">
            <strong>{w.date}</strong> 
          </span>
          <span className={w.done ? "done" : ""}>
          <input
            type="checkbox"
            checked={w.done}
            onChange={() => onToggleDone(i)}
          />
          </span>
          {editingIndex === i ? (
            <>
              <input
                value={editValue}
                onChange={(e) => setEditValue(e.target.value)}
                onBlur={() => {
                  onEdit(i, { ...w, text: editValue.trim() })
                  setEditingIndex(null);
                }}
                autoFocus
              />
            </>
          ) : (
            <>
              <span
                className="win-text"
                onDoubleClick={() => {
                  setEditingIndex(i);
                  setEditValue(w.text);
                }}
              >
                {w.text}
              </span>
              <button
                className="remove-win"
                onClick={() => onRemove(i)}
              >
                ❌
              </button>
            </>
          )}
        </li>
      ))}
    </ul>
  );
}
