import React from "react";

function Register({ setShowLogin, setShowRegister }) {
  return (
    <div className="form-container">
      <div className="form-box">
        <h2 className="form-title">Register</h2>
        <input type="text" placeholder="Full Name" className="input-field" />
        <input type="email" placeholder="Email" className="input-field" />
        <input type="password" placeholder="Password" className="input-field" />
        <input
          type="password"
          placeholder="Confirm Password"
          className="input-field"
        />
        <button className="submit-btn register-btn">Register</button>

        <p className="switch-text">
          Already registered?{" "}
          <span
            className="switch-link"
            onClick={() => {
              setShowRegister(false);
              setShowLogin(true);
            }}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}

export default Register;
