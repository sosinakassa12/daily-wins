import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { selectAllWins, removeWin, editWin, toggleDone } from "../features/wins/winsSlice";

export default function WinList() {
  const dispatch = useDispatch();
  const wins = useSelector(selectAllWins);

  const [editingId, setEditingId] = useState(null);
  const [editValue, setEditValue] = useState("");

  if (!wins || wins.length === 0) return <p>No wins yet.</p>;

  return (
    <ul className="win-list">
      {wins.map((w) => (
        <li key={w.id} className="win-item">
          <span className="win-text">
            <strong>{w.date}</strong>
          </span>
          <span className={w.done ? "done" : ""}>
            <input
              type="checkbox"
              checked={!!w.done}
              onChange={() => dispatch(toggleDone(w.id))}
            />
          </span>
          {editingId === w.id ? (
            <>
              <input
                value={editValue}
                onChange={(e) => setEditValue(e.target.value)}
                onBlur={() => {
                  dispatch(editWin({ id: w.id, text: editValue.trim() }));
                  setEditingId(null);
                }}
                autoFocus
              />
            </>
          ) : (
            <>
              <span
                className="win-text"
                onDoubleClick={() => {
                  setEditingId(w.id);
                  setEditValue(w.text);
                }}
              >
                {w.text}
              </span>
              <button
                className="remove-win"
                onClick={() => dispatch(removeWin(w.id))}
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
