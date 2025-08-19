import React, {useState, useEffect} from 'react';
import WinInput from '../components/WinInput';
import WinList from '../components/WinList';

const Home = ({ wins, setWins }) => {
  // Load wins from localStorage on first render
  useEffect(() => {
    const saved = localStorage.getItem("wins");
    if (saved) {
      setWins(JSON.parse(saved));
    }
  }, []);

  // useEffect: Save wins to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("wins", JSON.stringify(wins));
  }, [wins]);

  const addWin = (newWin) => {
    const winObj = {
      date: new Date().toISOString().split("T")[0], // YYYY-MM-DD
      text: newWin
    };
    setWins((prev) => [...prev, winObj]);
  };

const removeWin = (index) => setWins((prev) => prev.filter((_, i) => i !== index));
const onEdit = (index, newWin) => setWins((prev) => prev.map((w, i) => i === index ? newWin : w));

const onToggleDone = (index) => {
    setWins((prev) =>
      prev.map((w, i) => i === index ? { ...w, done: !w.done } : w)
    );
  };


return (
     <main className="main-content">
        <WinInput onAddWin={addWin} />        
        <WinList 
        wins={wins} 
        onEdit={onEdit} 
        onRemove={removeWin} 
        onToggleDone={onToggleDone}
        /> 
      </main>
 )

}
export default Home;