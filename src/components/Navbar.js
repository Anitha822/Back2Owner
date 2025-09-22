import React from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow">
      <div className="container-fluid">
        {/* Brand / Logo */}
        <Link className="navbar-brand fw-bold" to="/">
          Back2Owner
        </Link>

        {/* Mobile Toggle Button */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar Links */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/LostItems">
                Lost Items
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/FoundItems">
                Found Items
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/report">
                Report Item
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/myreports">
                My Reports
              </Link>
            </li>
            <li className="nav-item">
              <Link className="btn btn-light text-primary ms-2" to="/login">
                Login / Signup
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
