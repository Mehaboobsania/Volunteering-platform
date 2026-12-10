import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../AuthContext";
import "./Navbar.css";

function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="navbar">
      <h2 className="logo">CleanOcean</h2>
      <div className="links">
        <Link to="/">Home</Link>
        {user ? (
          <>
            <Link to="/events">Events</Link>
            <Link to="/suggest-event">Suggest Event</Link>
            <Link to="/share-experience">Share Experience</Link>
            <button onClick={logout} className="logout-btn">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;

