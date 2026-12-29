import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Login.css";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");

    if (!form.email || !form.password) {
      setError("Please fill all fields.");
      return;
    }

    const result = login(form.email, form.password);

    if (!result.success) {
      setError(result.message);
      return;
    }

    navigate("/");
  };

  return (
    <section className="login-page">
      <div className="container">
        <div className="row auth-card shadow-lg">
          {/* Left Side */}
          <div className="col-lg-6 auth-left d-none d-lg-flex">
            <div>
              <h1>Welcome Back</h1>

              <p>
                Log in to continue exploring luxury accommodations with VELOURA.
              </p>
            </div>
          </div>

          {/* Right Side */}
          <div className="col-lg-6 auth-right">
            <h2>Login</h2>

            {error && <div className="alert alert-danger">{error}</div>}

            <form onSubmit={handleSubmit}>
              <input
                type="email"
                className="form-control mb-3"
                placeholder="Email Address"
                name="email"
                value={form.email}
                onChange={handleChange}
              />

              <input
                type="password"
                className="form-control mb-4"
                placeholder="Password"
                name="password"
                value={form.password}
                onChange={handleChange}
              />

              <button className="btn login-submit w-100">Login</button>
            </form>

            <p className="mt-4 text-center">
              Don't have an account? <Link to="/signup">Create Account</Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
