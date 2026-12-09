import React, { useState, useEffect, useCallback } from "react";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import User from "./user";
import Admin from "./admin";
import account from "../assets/account.jpg";
import "./navbar.css";

const Navbar = () => {
  const [role, setRole] = useState(() => localStorage.getItem("role") || "user");
  const [id, setId] = useState(() => localStorage.getItem("userId") || "");
  const [menuOpen, setMenuOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const updateUser = useCallback(() => {
    setRole(localStorage.getItem("role") || "user");
    setId(localStorage.getItem("userId") || "");
  }, []);

  useEffect(() => {
    window.addEventListener("storage", updateUser);
    window.addEventListener("storageChange", updateUser);

    return () => {
      window.removeEventListener("storage", updateUser);
      window.removeEventListener("storageChange", updateUser);
    };
  }, [updateUser]);

  useEffect(() => {
    updateUser();
    setMenuOpen(false);
  }, [location.pathname, updateUser]);

  const handleLogout = () => {
    localStorage.clear();
    localStorage.setItem("role", "user");
    window.dispatchEvent(new Event("storageChange"));
    setRole("user");
    setId("");
    setMenuOpen(false);
    navigate("/login");
  };

  const isAdmin = role?.toLowerCase() === "admin";

  return (
    <header className="navbar-wrapper">
      <nav className="navbar" aria-label="Main navigation">
        <div className="logo">
          <NavLink to="/" className="nav-logo">
             KOVA PUBLICATION 
          </NavLink>
        </div>

        <div className="nav-right">
          <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
            {isAdmin ? <Admin handleLogout={handleLogout} /> : <User />}
          </ul>

          <NavLink
            to="/dashboard"
            className="profile-link"
            aria-label="Account dashboard"
            data-user-id={id}
          >
            <img src={account} alt="Account" className="profile-img" />
          </NavLink>

          <button
            type="button"
            className={`hamburger ${menuOpen ? "open" : ""}`}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;