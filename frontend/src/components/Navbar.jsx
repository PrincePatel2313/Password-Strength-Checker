import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
import { useState } from "react";

import "../styles/navbar.css";

function Navbar() {
  const [mobileMenu, setMobileMenu] = useState(false);

  return (
    <nav className="navbar">
      {/* LOGO */}
      <Link
        to="/"
        className="logo"
        onClick={() => setMobileMenu(false)}
      >
        Password Strength Checker
      </Link>

      {/* MOBILE MENU ICON */}
      <div
        className="mobile-icon"
        onClick={() => setMobileMenu(!mobileMenu)}
      >
        {mobileMenu ? <FaTimes /> : <FaBars />}
      </div>

      {/* MENU */}
      <div className={mobileMenu ? "nav-right active" : "nav-right"}>
        <Link to="/" onClick={() => setMobileMenu(false)}>
          Checker
        </Link>

        <Link to="/guide" onClick={() => setMobileMenu(false)}>
          Password Guide
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
