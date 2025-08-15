import { useState } from "react";

export default function WinList({ wins, onRemove, onEdit }) {
  const [editingIndex, setEditingIndex] = useState(null);
  const [editValue, setEditValue] = useState("");

  if (wins.length === 0) return <p>No wins yet.</p>;

  return (
    <ul className="win-list">
      {wins.map((w, i) => (
        <li key={i} className="win-item">
          {editingIndex === i ? (
            <>
              <input
                value={editValue}
                onChange={(e) => setEditValue(e.target.value)}
                onBlur={() => {
                  onEdit(i, editValue.trim());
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
                  setEditValue(w);
                }}
              >
                {w}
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
