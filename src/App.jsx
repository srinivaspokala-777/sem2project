import React, { useState } from "react";
import "./App.css";

export default function App() {
  const IMGURL = import.meta.env.BASE_URL;

  const [isLogin, setIsLogin] = useState(true);
  const [registeredUser, setRegisteredUser] = useState(null);

  const [togglePassword, setTogglePassword] = useState("password");
  const [toggleConfirmPassword, setToggleConfirmPassword] = useState("password");

  const togglePwd = () => {
    setTogglePassword(togglePassword === "password" ? "text" : "password");
  };

  const toggleConfirmPwd = () => {
    setToggleConfirmPassword(
      toggleConfirmPassword === "password" ? "text" : "password"
    );
  };

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSignup = () => {
    if (!form.name || !form.email || !form.password) {
      setMessage("Please fill all fields");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setMessage("Passwords do not match");
      return;
    }

    setRegisteredUser({ email: form.email, password: form.password });
    setMessage("Account created successfully! Please login.");
    setIsLogin(true);
    setForm({ name: "", email: "", password: "", confirmPassword: "" });
  };

  const handleLogin = () => {
    if (!registeredUser) {
      setMessage("Account not found. Please sign up first.");
      setIsLogin(false);
      return;
    }

    if (
      form.email === registeredUser.email &&
      form.password === registeredUser.password
    ) {
      setMessage("Login successful ✅");
    } else {
      setMessage("Invalid email or password");
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2>{isLogin ? "Login" : "Create an account"}</h2>

        {/* Name field (Signup only) */}
        {!isLogin && (
          <div className="input-group">
            <img className="left-icon" src={IMGURL + "user.png"} alt="" />
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={form.name}
              onChange={handleChange}
            />
          </div>
        )}

        {/* Email */}
        <div className="input-group">
          <img className="left-icon" src={IMGURL + "email.png"} alt="" />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
          />
        </div>

        {/* Password */}
        <div className="input-group">
          <img className="left-icon" src={IMGURL + "password.png"} alt="" />
          <input
            type={togglePassword}
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
          />
          <img
            className="right-icon"
            src={IMGURL + "eye.png"}
            alt=""
            onClick={togglePwd}
          />
        </div>

        {/* Confirm Password (Signup only) */}
        {!isLogin && (
          <div className="input-group">
            <img
              className="left-icon"
              src={IMGURL + "password.png"}
              alt=""
            />
            <input
              type={toggleConfirmPassword}
              name="confirmPassword"
              placeholder="Confirm Password"
              value={form.confirmPassword}
              onChange={handleChange}
            />
            <img
              className="right-icon"
              src={IMGURL + "eye.png"}
              alt=""
              onClick={toggleConfirmPwd}
            />
          </div>
        )}

        {/* Buttons */}
        {isLogin ? (
          <button onClick={handleLogin}>LOGIN</button>
        ) : (
          <button onClick={handleSignup}>SIGN UP</button>
        )}

        <p className="message">{message}</p>

        <p className="switch">
          {isLogin ? (
            <>
              Don't have an account? <span onClick={() => setIsLogin(false)}>Sign Up</span>
            </>
          ) : (
            <>
              Already have an account? <span onClick={() => setIsLogin(true)}>Login</span>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
