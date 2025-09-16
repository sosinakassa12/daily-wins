import React, { useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectAllWins } from './features/wins/winsSlice'; 
import Home from './pages/Home';
import History from './pages/History';
import Header from './components/Header';
import Footer from './components/Footer';
import './App.css';

function App() {
  const wins = useSelector(selectAllWins);

  // Save Redux state to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('wins', JSON.stringify(wins));
  }, [wins]);

  return (
    <div className="App">
      <Router>
        <Header /> 

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/history" element={<History />} />
        </Routes>

        <Footer />
      </Router>
    </div>
  );
}

export default App;
