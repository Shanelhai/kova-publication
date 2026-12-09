import React from "react";
import { NavLink } from "react-router-dom";

const User = () => {
  const getLinkClass = ({ isActive }) =>
    isActive ? "nav-pill-link active" : "nav-pill-link";

  return (
    <>
      <li>
        <NavLink to="/" end className={getLinkClass}>
          <span className="pill-inner">
            <span className="pill-text">Home</span>
          </span>
        </NavLink>
      </li>

      <li>
        <NavLink to="/about" className={getLinkClass}>
          <span className="pill-inner">
            <span className="pill-text">About</span>
          </span>
        </NavLink>
      </li>

      <li>
        <NavLink to="/services" className={getLinkClass}>
          <span className="pill-inner">
            <span className="pill-text">Services</span>
          </span>
        </NavLink>
      </li>

      <li>
        <NavLink to="/contact" className={getLinkClass}>
          <span className="pill-inner">
            <span className="pill-text">Contact</span>
          </span>
        </NavLink>
      </li>
    </>
  );
};

export default User;