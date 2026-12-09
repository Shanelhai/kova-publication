import React from "react";
import { NavLink } from "react-router-dom";

const Admin = () => {
  const getLinkClass = ({ isActive }) =>
    isActive ? "nav-pill-link active" : "nav-pill-link";

  return (
    <>
      <li>
        <NavLink to="/manuscriptsdetails" className={getLinkClass}>
          <span className="pill-inner">
            <span className="pill-text">ManuScripts Details</span>
          </span>
        </NavLink>
      </li>

      <li>
        <NavLink to="/published" className={getLinkClass}>
          <span className="pill-inner">
            <span className="pill-text">Published</span>
          </span>
        </NavLink>
      </li>

      <li>
        <NavLink to="/contactsdetails" className={getLinkClass}>
          <span className="pill-inner">
            <span className="pill-text">Contacts Details</span>
          </span>
        </NavLink>
      </li>

      <li>
        <NavLink to="/userdetails" className={getLinkClass}>
          <span className="pill-inner">
            <span className="pill-text">User Details</span>
          </span>
        </NavLink>
      </li>
    </>
  );
};

export default Admin;