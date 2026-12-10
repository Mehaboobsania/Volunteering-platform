import React, { useState, useContext } from "react";
import { AuthContext } from "../AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { validateLogin } from "../utils/authStorage";

function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
    setMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    const validationErrors = validateLogin(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmitting(true);

    try {
      const success = await login(form.email.trim(), form.password);
      if (success) {
        setMessage("Login successful!");
        navigate("/");
      } else {
        setMessage("Invalid credentials. Please register first.");
      }
    } catch {
      setMessage("Login could not be completed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h2>Volunteer Login</h2>
        <p className="login-subtitle">
          Join the CleanOcean community and make a difference. This is a
          frontend-only localStorage demo, not production-secure account
          authentication.
        </p>

        <form onSubmit={handleSubmit} className="login-form" noValidate>
          <input
            type="email"
            name="email"
            value={form.email}
            placeholder="Enter your email"
            onChange={handleChange}
            required
            autoComplete="email"
          />
          {errors.email ? (
            <p className="form-error" role="alert">{errors.email}</p>
          ) : null}

          <input
            type="password"
            name="password"
            value={form.password}
            placeholder="Enter your password"
            onChange={handleChange}
            required
            autoComplete="current-password"
          />
          {errors.password ? (
            <p className="form-error" role="alert">{errors.password}</p>
          ) : null}

          <button type="submit" disabled={submitting}>
            {submitting ? "Logging in..." : "Login"}
          </button>
        </form>

        {message ? (
          <p className="form-message" role="status">{message}</p>
        ) : null}

        <p className="login-footer">
          Don't have an account? <Link to="/register">Register here</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
