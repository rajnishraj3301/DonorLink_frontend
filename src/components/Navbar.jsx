import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  return (
    <nav className="navbar">
      <h2>Health Services Portal</h2>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/healthcare-camp">HealthCare Camp</Link>
        <Link to="/blood-donation">Blood Donation</Link>
        <Link to="/login">Login</Link>
        <Link to="/signup">Signup</Link>
      </div>
    </nav>
  );
}

export default Navbar;
