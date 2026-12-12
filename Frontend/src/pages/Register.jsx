
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import tech from "../assets/tech.jpg";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name,
          email,
          password
        })
      });

      const data = await response.json();

      if (response.ok) {
        alert("Registration Successful!");
        navigate("/login");
      } else {
        alert(data.message || "Registration Failed");
      }

    } catch (error) {
      alert("Server connection failed!");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">

        <div
          className="auth-banner"
          style={{
            backgroundImage: `linear-gradient(rgba(35,20,75,0.65), rgba(35,20,75,0.75)), url(${tech})`
          }}
        >
          <h1>EventNest</h1>
          <h2>Be Part of Every Moment!</h2>
          <p>Join us and explore exciting events around you.</p>
        </div>

        <div className="auth-form">
          <h2>Create Account</h2>
          <p className="auth-subtitle">Sign up to get started</p>

          <form onSubmit={handleRegister}>
            <label>Full Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label>Password</label>
            <input
              type="password"
              placeholder="Create a password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength="6"
            />

            <button type="submit" className="auth-btn">
              Create Account
            </button>
          </form>

          <p className="auth-switch">
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </div>

      </div>
    </div>
  );
}

export default Register;
