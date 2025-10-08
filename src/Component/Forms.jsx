import React, { useState } from "react";

import Register from './Register.jsx'

function Forms() {
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  return (
    <div className="app">
      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-container">
          <h1 className="logo">MyWebsite</h1>
          <button
            className="login-btn"
            onClick={() => {
              setShowLogin(true);
              setShowRegister(false);
            }}
          >
            Login
          </button>
        </div>
      </nav>

      {/* Login Form */}
      {showLogin && !showRegister && (
        <div className="form-container">
          <div className="form-box">
            <h2 className="form-title">Login</h2>
            <input type="text" placeholder="Username" className="input-field" />
            <input
              type="password"
              placeholder="Password"
              className="input-field"
            />
            <button className="submit-btn">Login</button>

            <p className="switch-text">
              Not registered?{" "}
              <span
                className="switch-link"
                onClick={() => {
                  setShowLogin(false);
                  setShowRegister(true);
                }}
              >
                Register
              </span>
            </p>
          </div>
        </div>
      )}

      {/* Registration Form (separate component) */}
      {showRegister && (
        <Register setShowLogin={setShowLogin} setShowRegister={setShowRegister} />
      )}
    </div>
  );
}

export default Forms
