import React, { useState } from "react";
import './css/LoginSignup.css';

const LoginSignup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage("");

    // Basic field validation
    if (!name || !email || !password) {
      setMessage("Please fill all fields");
      return;
    }

    // Basic mock password length check
    if (password.length < 6) {
      setMessage("Password must be at least 6 characters long.");
      return;
    }

    // Mock successful signup
    setMessage(`Signup successful! Welcome, ${name}`);
    setName("");
    setEmail("");
    setPassword("");
  };

  return (
    <div className="loginsignup">
      <div className="loginsignup-container">
        <h1>Sign Up</h1>
        <form className="loginsignup-fields" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Enter Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="email"
            placeholder="Enter Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit">Continue</button>
        </form>

        {message && (
          <p style={{ 
            color: message.includes("successful") ? "green" : "red", 
            marginTop: "10px" 
          }}>
            {message}
          </p>
        )}

        <p className="loginsignup-login">
          Already have an account? <span>Login here</span>
        </p>

        <div className="loginsignup-agree">
          <input type="checkbox" id="agree" />
          <p>By continuing, I agree to the Terms & Privacy Policy.</p>
        </div>
      </div>
    </div>
  );
};

export default LoginSignup;
