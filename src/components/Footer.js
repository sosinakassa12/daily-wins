import React from 'react';
import {Col, Row} from 'reactstrap';
import '../App.css';


const Footer = () => {
    const year = new Date().getFullYear();
    return (
        <footer className="dw-footer"aria-label="Site footer">
            <div className="dw-footer__inner">
                <a href="#top" className="dw-footer__top" title="Back to top">↑ Back to top</a>

                <p className="dw-footer__text">
                <span className="dw-mark">Daily Wins</span> · {year}
                </p>

                {/* Add real links later */}
                <nav className="dw-footer__nav" aria-label="Footer links">
                <a href="#projects">Projects</a>
                <a href="#about">About</a>
                <a href="#contact">Contact</a>
                </nav>
            </div>
        </footer>
    );    
}
export default Footer;