import { Link, useNavigate } from "react-router-dom";

import {
  FaUserCircle,
  FaBars,
  FaTimes
} from "react-icons/fa";

import { useState } from "react";

import { getStoredUser } from "../services/api";

import "../styles/navbar.css";

function Navbar() {

  const navigate = useNavigate();

  const [showMenu, setShowMenu] = useState(false);

  const [mobileMenu, setMobileMenu] = useState(false);

  const user = getStoredUser();

  const handleLogout = () => {

    localStorage.removeItem("user");

    setShowMenu(false);

    setMobileMenu(false);

    navigate("/", { replace: true });
  };

  return (

    <nav className="navbar">

      {/* LOGO */}

      <Link
        to="/home"
        className="logo"
        onClick={() => setMobileMenu(false)}
      >
        Password Checker
      </Link>

      {/* MOBILE MENU ICON */}

      <div
        className="mobile-icon"
        onClick={() =>
          setMobileMenu(!mobileMenu)
        }
      >

        {
          mobileMenu ? (
            <FaTimes />
          ) : (
            <FaBars />
          )
        }

      </div>

      {/* MENU */}

      <div
        className={
          mobileMenu
          ? "nav-right active"
          : "nav-right"
        }
      >

        <Link
          to="/home"
          onClick={() =>
            setMobileMenu(false)
          }
        >
          Home
        </Link>

        <Link
          to="/guide"
          onClick={() =>
            setMobileMenu(false)
          }
        >
          Password Guide
        </Link>

        <Link
          to="/feedback"
          onClick={() =>
            setMobileMenu(false)
          }
        >
          Feedback
        </Link>

        {/* ADMIN ONLY */}

        {
          user?.role === "admin" && (

            <Link
              to="/dashboard"
              onClick={() =>
                setMobileMenu(false)
              }
            >
              Dashboard
            </Link>
          )
        }

        {/* PROFILE */}

        <div className="profile-box">

          <FaUserCircle
            className="profile-icon"
            onClick={() =>
              setShowMenu(!showMenu)
            }
          />

          {
            showMenu && (

              <div className="logout-menu">

                <button
                  type="button"
                  onClick={handleLogout}
                >
                  Logout
                </button>

              </div>
            )
          }

        </div>

      </div>

    </nav>
  );
}

export default Navbar;
