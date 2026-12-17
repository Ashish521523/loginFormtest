import React, { useState } from "react";
import "./Login.css";
import { Link } from "react-router-dom";

function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Login Data:", formData);

    alert("Login Successful!");

    setFormData({
      email: "",
      password: "",
    });
  };

  return (
    <div className="container-fluid login-bg">
      <div className="row justify-content-center align-items-center min-vh-100">
        <div className="col-12 col-sm-10 col-md-7 col-lg-5 col-xl-4">
          <div className="card login-card shadow-lg border-0">
            <div className="card-body p-4 p-md-5">
              <h2 className="text-center fw-bold mb-2">Login</h2>

              <p className="text-center text-muted mb-4">
                Welcome back! Please login
              </p>

              <form onSubmit={handleSubmit}>
                {/* Email */}
                <div className="mb-3">
                  <label className="form-label">Email Address</label>

                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Password */}
                <div className="mb-4">
                  <label className="form-label">Password</label>

                  <input
                    type="password"
                    name="password"
                    className="form-control"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Login Button */}
                <button
                  type="submit"
                  className="btn btn-primary w-100 login-btn"
                >
                  <Link to="/register">Register</Link>
                </button>
              </form>

              <p className="text-center mt-4 mb-0">
                Don't have an account?
                <a href="#" className="signup-link ms-1">
                  Register
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
