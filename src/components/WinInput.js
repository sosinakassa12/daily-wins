import react, { useState } from "react";

import '../App.css';
const WinInput = ({onAddWin}) => {// <-- receive the function as a PROP
    const [win, setWin] = useState("");// local state for the input field
    console.log(onAddWin);
    const handleSubmit = (e) => {
        e.preventDefault();
        if (win.trim()) {
            onAddWin(win);
            setWin("");// clear local input
        }
    };

    return (
    <div className="win-input">
      <h2>✨ Log Your Daily Win</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="What’s your win today?"
          value={win}
          onChange={(e) => setWin(e.target.value)}
        />
        <button type="submit">Add Win</button>
      </form>
    </div>
  );
};

export default WinInput;

