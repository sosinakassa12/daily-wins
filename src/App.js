import React, { useState } from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import Home from './pages/Home';
import History from './pages/History';
import Header from './components/Header';
import Footer from './components/Footer';
import './App.css';

function App() {
  //const [wins, setWins] = useState([]);

  const [wins, setWins] = useState(() => {
    // Load from localStorage when component first mounts
    const saved = localStorage.getItem("wins");
    return saved ? JSON.parse(saved) : [];
  });
  return (
  
    <div className="App">
      <Router>
      <Header /> 

        <Routes>
          <Route path="/" element={<Home wins={wins} setWins={setWins} />} />
          <Route path="/history" element={<History wins={wins} />} />
        </Routes>
      
      <Footer />
      </Router>
    </div>
  );
}

export default App;
