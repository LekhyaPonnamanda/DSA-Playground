import { useState } from "react";
import { NavLink } from "react-router-dom";
import "./styles/Navbar.css";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="logo">DSA Playground</div>
      <div className={`nav-links ${isOpen ? "open" : ""}`}>
        <NavLink to="/" onClick={() => setIsOpen(false)} end>
          Home
        </NavLink>
        <NavLink to="/play" onClick={() => setIsOpen(false)}>
          Play & Learn
        </NavLink>
        <NavLink to="/challenges" onClick={() => setIsOpen(false)}>
          Challenges
        </NavLink>
        <NavLink to="/resources" onClick={() => setIsOpen(false)}>
          Resources
        </NavLink>
      </div>
      <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
        ☰
      </div>
    </nav>
  );
}

export default Navbar;
