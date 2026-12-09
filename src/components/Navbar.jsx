import { useState } from "react";
import { NavLink } from "react-router-dom";

const links = [
  ["Home", "/"],
  ["About", "/about"],
  ["Academics", "/academics"],
  ["Facilities", "/facilities"],
  ["Gallery", "/gallery"],
  ["Contact", "/contact"]
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="top-strip">
        <div className="container top-strip-inner">
          <span>✉ info@sawansrsec.edu.in</span>
          <span>☎ +91 98765 43210</span>
          <span className="top-message">Learning today, leading tomorrow</span>
        </div>
      </div>
      <nav className="navbar container">
        <NavLink to="/" className="brand" onClick={() => setMenuOpen(false)}>
          <img src="/src/assets/school-logo.svg" alt="Sawan Sr. Sec. School logo" />
          <span><strong>Sawan Sr. Sec. School</strong><small>Knowledge • Character • Success</small></span>
        </NavLink>
        <button
          className="menu-toggle"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          {links.map(([label, path]) => (
            <NavLink
              key={path}
              to={path}
              end={path === "/"}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
            >
              {label}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
