import React from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <span className="navbar-logo">📋</span>
        <span className="navbar-title">Volunteer Coordinator</span>
      </div>
      <ul className="navbar-menu">
        <li>
          <NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''}>
            Events
          </NavLink>
        </li>
        <li>
          <NavLink to="/volunteers" className={({ isActive }) => isActive ? 'active' : ''}>
            Volunteers
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
