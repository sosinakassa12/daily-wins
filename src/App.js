import React, {useState} from 'react';
import logo from './logo.svg';
import Header from './components/Header';
import Footer from './components/Footer';
import WinInput from './components/WinInput';
import WinList from './components/WinList';
import {Container} from 'reactstrap';
import './App.css';

function App() {
  const [wins, setWins] = useState([]);

  const addWin = (newWin) => setWins((prev) => [...prev, newWin]);
  const removeWin = (index) => setWins((prev) => prev.filter((_, i) => i !== index));
  const onEdit = (index, newWin) => setWins((prev) => prev.map((w, i) => i === index ? newWin : w));

  return (    
    <div className="App">
      <Header />
      <main className="main-content">
        <WinInput onAddWin={addWin} />
        
         <WinList wins={wins} onEdit={onEdit} onRemove={removeWin} /> 


      </main>
      <Footer />
      </div>    
  );
}

export default App;
