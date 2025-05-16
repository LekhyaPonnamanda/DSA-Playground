import React from "react";
import { Link } from "react-router-dom";
import "./styles/Navbar.css"; // Import styles

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">DSA Interactive</div>
      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/play">Play & Learn</Link></li>
        <li><Link to="/challenges">Challenges</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
