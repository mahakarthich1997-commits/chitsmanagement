

import React, { useState } from "react";
import "./Login.css";

function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (!username || !password) {
      setError("Please enter username and password");
      return;
    }

    try {
      setError("");

      // GET USERS FROM LOCAL STORAGE
      const users = JSON.parse(
        localStorage.getItem("users") || "[]"
      );

      // CHECK LOGIN DETAILS
      const loggedUser = users.find(
        (user) =>
          user.username === username &&
          user.password === password
      );

      if (loggedUser) {
        localStorage.setItem("adminLoggedIn", "true");
        onLogin();
      } else {
        setError("Invalid username or password");
      }

    } catch (error) {
      console.error("Login error:", error);
      setError("Unable to login. Please try again.");
    }
  };

  return (
    <div className="login-page">
      <div className="login-container">

        <div className="login-left">
          <div className="login-brand">
            <span>🏦</span>
            <h2>Karur Kauveri Chits</h2>
          </div>

          <h1>Welcome Back!</h1>
          <p>
            Manage your customers, enquiries and payments
            with our Admin Management System.
          </p>

          <div className="login-features">
            <p>✓ Customer Management</p>
            <p>✓ Payment Tracking</p>
            <p>✓ Business Reports</p>
          </div>
        </div>

        <div className="login-right">
          <div className="login-heading">
            <h2>Admin Login</h2>
            <p>Enter your credentials to continue</p>
          </div>

          <form onSubmit={handleLogin}>
            <label>Username</label>
            <input
              type="text"
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />

            <label>Password</label>

            <div className="password-box">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <span onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? "Hide" : "Show"}
              </span>
            </div>

            {error && (
              <p className="login-error">{error}</p>
            )}

            <button
              type="submit"
              className="login-button"
            >
              Login to Dashboard →
            </button>
          </form>

          <p className="login-footer">
            © 2026 Karur Kauveri Chits. All Rights Reserved.
          </p>
        </div>

      </div>
    </div>
  );
}

export default Login;

