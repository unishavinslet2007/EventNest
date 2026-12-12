
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import music from "../assets/music.jpg";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email,
          password
        })
      });

      const data = await response.json();

      if (response.ok) {
        alert("Login Successful!");

        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));

        navigate("/");
      } else {
        alert(data.message || "Invalid Email or Password");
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
            backgroundImage: `linear-gradient(rgba(35,20,75,0.65), rgba(35,20,75,0.75)), url(${music})`
          }}
        >
          <h1>EventNest</h1>
          <h2>Every Event Begins With You!</h2>
          <p>Discover amazing events and create unforgettable memories.</p>
        </div>

        <div className="auth-form">
          <h2>Welcome Back!</h2>
          <p className="auth-subtitle">Login to your account</p>

          <form onSubmit={handleLogin}>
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
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button type="submit" className="auth-btn">
              Login
            </button>
          </form>

          <p className="auth-switch">
            Don't have an account? <Link to="/register">Create Account</Link>
          </p>
        </div>

      </div>
    </div>
  );
}

export default Login;
