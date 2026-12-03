import { useState } from "react";
import SideIcons from "./SideIcons";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav>
      <div className="brand">
        <SideIcons />
        <span className="brand-divider"></span>
        <div className="logo">CULTRE BOAT</div>
      </div>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        <a href="/">Home</a>
        <a href="/about">About</a>
        <a href="/services">Services</a>
        <a href="/work">Our Work</a>
        <a href="/contact">Contact</a>
      </div>
    </nav>
  );
}

export default Navbar;