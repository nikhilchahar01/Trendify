import React, { useState } from "react";
import "./Login.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    setMessage("");

    if (!email || !password) {
      setMessage("Please fill in all fields.");
      return;
    }

    // Simulate a local login with hardcoded credentials
    const dummyUser = {
      email: "test@example.com",
      password: "123456",
      username: "TestUser",
    };

    if (email === dummyUser.email && password === dummyUser.password) {
      setMessage(`Login Successful! Welcome ${dummyUser.username}`);
      // You could redirect or simulate login state here
    } else {
      setMessage("Invalid email or password.");
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <h2>Welcome Back 👋</h2>
        <p>Please login to your account</p>
        <form onSubmit={handleLogin}>
          <input
            type="email"
            className="login-input"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            className="login-input"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" className="login-button">Login</button>
        </form>
        {message && <p style={{ color: message.includes("Successful") ? "green" : "red", marginTop: "10px" }}>{message}</p>}
        <p className="login-footer">
          Don’t have an account? <a href="/signup">Sign up</a>
        </p>
      </div>
    </div>
  );
};

export default Login;
