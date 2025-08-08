import React from 'react';
import logo from '../app/assets/logo.png'; 
import '../App.css';


const Header = () => {
    return (
      <header className="dw-header">
        <div className="dw-header__inner">
            <div className="dw-brand">
                <img src={logo} alt="Daily Wins logo" className="dw-logo" />
             <div>
                <h1 className="dw-title">My Daily Wins</h1>
                <p className="dw-subtitle">Celebrate small victories every day</p>
             </div>
            </div>
        </div>
      </header>
    );    
}
export default Header;