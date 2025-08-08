import React, {useState} from 'react';
import logo from './logo.svg';
import Header from './components/Header';
import Footer from './components/Footer';
import WinInput from './components/WinInput';
import {Container} from 'reactstrap';
import './App.css';

function App() {
  const [wins, setWins] = useState([]);

  const addWin = (win) => {
    setWins([...wins, win]);
  };

  return (    
    <div className="App">
      <Header />
      <main style={{ maxWidth: 700, margin: "2rem auto", padding: "0 1rem" }}>
        <WinInput onAddWin={addWin} />
        <ul style={{ listStyle: "none", padding: 0, marginTop: "1rem" }}>
          {wins.map((w, i) => (
            <li key={i} style={{
              background:"#1c1c1f", color:"#eee", border:"1px solid #ffaa66",
              borderRadius:12, padding:"0.8rem 1rem", marginBottom:"0.6rem"
            }}>
              {w}
            </li>
          ))}
        </ul>
      </main>
      <Footer />
      </div>    
  );
}

export default App;
