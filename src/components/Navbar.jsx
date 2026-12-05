import { Link } from "react-router-dom";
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

      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? "✕" : "☰"}
      </button>

      <div className={`nav-links ${menuOpen ? "active" : ""}`}>
        <Link to="/" onClick={() => setMenuOpen(false)}>
          Home
        </Link>
        <Link to="/about" onClick={() => setMenuOpen(false)}>
          About
        </Link>
        <a href="/#services" onClick={() => setMenuOpen(false)}>
          Services
        </a>

        <a href="/#selected-work" onClick={() => setMenuOpen(false)}>
          Our Work
        </a>

        <a href="/#contact" onClick={() => setMenuOpen(false)}>
          Contact
        </a>
      </div>
    </nav>
  );
}

export default Navbar;
