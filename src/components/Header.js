import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Navbar,
  NavbarBrand,
  Collapse,
  NavbarToggler,
  Nav,
  NavItem
} from 'reactstrap';
import logo from '../app/assets/logo.png';
import '../App.css';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="dw-header">
      <Navbar expand="md" className="dw-navbar">
        {/* Logo + Brand */}
        <NavbarBrand tag={Link} to="/" className="dw-brand">
          <img src={logo} alt="Daily Wins logo" className="dw-logo" />
          <div className="dw-title-wrap">
            <h1 className="dw-title">My Daily Wins</h1>
            <p className="dw-subtitle">Celebrate small victories every day</p>
          </div>
        </NavbarBrand>

        {/* Mobile toggle */}
        <NavbarToggler className='dw-toggler' onClick={() => setMenuOpen(!menuOpen)} />

        {/* Navigation Links */}
        <Collapse isOpen={menuOpen} navbar>
          <Nav className="ms-auto" navbar>
            <NavItem>
              <Link className="nav-link" to="/">
                <i className="fa fa-home fa-lg" /> Home
              </Link>
            </NavItem>
            <NavItem>
              <Link className="nav-link" to="/history">
                <i className="fa fa-list fa-lg" /> History
              </Link>
            </NavItem>
          </Nav>
        </Collapse>
      </Navbar>
    </header>
  );
};

export default Header;
