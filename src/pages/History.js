import { useState } from "react";
import { useSelector } from "react-redux";
import { selectAllWins } from "../features/wins/winsSlice"; 
import "../App.css";

const History = () => {
  const wins = useSelector(selectAllWins);   // <-- pull wins from Redux
  const [selectedDate, setSelectedDate] = useState("");
  const [filter, setFilter] = useState("all");

  // Filter by date
  let filtered = selectedDate
    ? wins.filter((w) => w.date === selectedDate)
    : wins;

  // Filter by done status
  if (filter === "done") {
    filtered = filtered.filter((w) => w.done);
  } else if (filter === "active") {
    filtered = filtered.filter((w) => !w.done);
  }

  return (
    <div className="history-container">
      <h1>History</h1>

      {/* Date filter */}
      <input
        type="date"
        value={selectedDate}
        onChange={(e) => setSelectedDate(e.target.value)}
      />

      {/* Filter buttons */}
      <div style={{ marginTop: "5px", marginBottom: "10px" }}>
        <button
          onClick={() => setFilter("all")}
          className={filter === "all" ? "active" : ""}
        >
          All
        </button>
        <button
          onClick={() => setFilter("done")}
          className={filter === "done" ? "active" : ""}
        >
          Completed
        </button>
        <button
          onClick={() => setFilter("active")}
          className={filter === "active" ? "active" : ""}
        >
          Active
        </button>
      </div>

      {/* List */}
      {filtered.length === 0 ? (
        <p className="no-results">No wins found for this date.</p>
      ) : (
        <ul>
          {filtered.map((w) => (
            <li key={w.id} className={w.done ? "done" : ""}>
              <strong>{w.date}</strong>: {w.text}{" "}
              {w.done && <span>(✔ done)</span>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default History;
