import React, { useState } from "react";
import "./signupPage.css";
import { Link, useNavigate } from "react-router-dom";

function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const navigation = useNavigate();

  const validateForm = () => {
    const newErrors = {};

    // ✅ Email validation (basic regex)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(email)) {
      newErrors.email = "Invalid email format";
    }

    // ✅ Password validation
    // At least 6 characters, must contain a number and a special character
    const passwordRegex = /^(?=.*[0-9])(?=.*[!@#$%^&*]).{6,}$/;
    if (!password) {
      newErrors.password = "Password is required";
    } else if (!passwordRegex.test(password)) {
      newErrors.password =
        "Password must be at least 6 characters, include a number & special character";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSignup = (e) => {
    e.preventDefault();

    if (!validateForm()) return; // 🚀 Stop if validation fails

    // Save to localStorage
    localStorage.setItem("user", JSON.stringify({ email, password }));
    alert("Signup successfully done ✅");

    navigation("/login");
  };

  return (
    <div>
      <div className="heading">
        <h1>Signup-page</h1>
      </div>
      <div className="container">
        {/* <form onSubmit={handleSignup} autocorrect="off"> */}
        <form onSubmit={handleSignup} autoComplete="off">
          <input type="text" placeholder="First Name" name="username" />
          <input type="text" placeholder="Last Name" name="username" />
          <input
            type="text"
            placeholder="Email"
            name="username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            
            />
            {errors.email && <p className="error">{errors.email}</p>}
          <input
            type="password"
            placeholder="Password"
            value={password}
            name="username"
            onChange={(e) => setPassword(e.target.value)}
          />
          {errors.password && <p className="error">{errors.password}</p>}
          

          <button type="submit">Enter</button>
          <p>
            Already have an account? <Link to="/login">Login here</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
export default SignupPage;
