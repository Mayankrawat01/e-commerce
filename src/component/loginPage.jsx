import React, { useState } from "react";
import "./loginPage.css";
import { Link, useNavigate } from "react-router-dom";
function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLoginpage = (e) => {
    e.preventDefault();

    // Get the stored user object
    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (storedUser) {
      if (email === storedUser.email && password === storedUser.password) {
        // alert("Login successful 🚀");
        setEmail("");
        setPassword("");
        navigate("/home");
      } else {
        alert("Invalid email or password ");
      }
    } else {
      alert("No user found. Please signup first!");
    }
  };

  return (
    <div>
      <div className="heading">
        <h1>Login Page</h1>
      </div>
      <div className="container">
        <form onSubmit={handleLoginpage}>
          <input
            type="text"
            placeholder="email"
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="password"
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit">Enter</button>
          <p className="para">
            Don’t have an account? <Link to="/signup">Signup here</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
export default LoginPage;
