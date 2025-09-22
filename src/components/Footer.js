import React from "react";
import { Link } from "react-router-dom";

const Footer = () => (
  <footer
    style={{
      background: "#222",
      color: "#fff",
      textAlign: "center",
      padding: "1.5rem 0",
    }}
  >
    <div>
      <Link to="/about" style={linkStyle}>
        About
      </Link>
      <span style={separatorStyle}>|</span>
      <Link to="/terms" style={linkStyle}>
        Terms & Conditions
      </Link>
      <span style={separatorStyle}>|</span>
      <Link to="/privacy" style={linkStyle}>
        Privacy Policy
      </Link>
      <span style={separatorStyle}>|</span>
      <Link to="/contact" style={linkStyle}>
        Contact
      </Link>
    </div>
    <p style={{ marginTop: "0.75rem", fontSize: "0.9rem" }}>
      &copy; {new Date().getFullYear()} Back2Owner. All rights reserved.
    </p>
  </footer>
);

const linkStyle = {
  color: "#fff",
  textDecoration: "none",
  margin: "0 10px",
};

const separatorStyle = {
  margin: "0 5px",
  color: "#aaa",
};

export default Footer;
