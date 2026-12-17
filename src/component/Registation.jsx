
import React, { useState } from "react";
import "./Registation.css"
import { Link } from "react-router-dom";

function Registration() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Registration Data:", formData);

    alert("Registration Successful!");

    setFormData({
      name: "",
      email: "",
      password: ""
    });
  };

  return (
    <div className="container-fluid register-bg">
      <div className="row justify-content-center align-items-center min-vh-100">

        <div className="col-12 col-sm-10 col-md-7 col-lg-5 col-xl-4">

          <div className="card register-card shadow-lg border-0">
            <div className="card-body p-4 p-md-5">

              <h2 className="text-center fw-bold mb-2">
                Registration Form
              </h2>

              <p className="text-center text-muted mb-4">
                Create your new account
              </p>

              <form onSubmit={handleSubmit}>

                {/* Name */}
                <div className="mb-3">
                  <label className="form-label">Name</label>
                  <input
                    type="text"
                    name="name"
                    className="form-control"
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Email */}
                <div className="mb-3">
                  <label className="form-label">Email</label>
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
                    minLength={6}
                    required
                  />
                </div>

                <button type="submit" className="btn btn-primary w-100">
                 <Link to="/">Login</Link>
                </button>

              </form>

              <p className="text-center mt-4 mb-0">
                Already have an account? <a href="#">Login</a>
              </p>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Registration;
