import React, { useState, useEffect, useContext, useCallback } from "react";
import { AuthContext } from "../AuthContext";
import { useNavigate } from "react-router-dom";
import { validateRegistration } from "../utils/authStorage";

const emptyRegistration = () => ({
  name: "",
  email: "",
  password: "",
  phone: "",
  age: "",
  address: "",
});

function Register() {
  const [form, setForm] = useState(emptyRegistration);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [locationFetched, setLocationFetched] = useState(false);
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const detectLocation = useCallback(async () => {
    if (typeof navigator === "undefined" || !("geolocation" in navigator)) {
      setLocationFetched(false);
      return;
    }

    try {
      const position = await new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject);
      });

      const { latitude, longitude } = position.coords;
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}`
      );

      if (!response.ok) {
        setLocationFetched(false);
        return;
      }

      const data = await response.json();
      if (data?.display_name) {
        setForm((prev) => ({ ...prev, address: data.display_name }));
        setLocationFetched(true);
      } else {
        setLocationFetched(false);
      }
    } catch {
      // Location detection is optional; manual address entry always works.
      setLocationFetched(false);
    }
  }, []);

  useEffect(() => {
    detectLocation();
  }, [detectLocation]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
    setMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    const validationErrors = validateRegistration(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setSubmitting(true);

    try {
      const registered = await register(form);
      if (registered) {
        navigate("/login");
      } else {
        setMessage(
          "Registration could not be completed. Check your entries and browser storage."
        );
      }
    } catch {
      setMessage("Registration could not be completed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const fieldError = (field) =>
    errors[field] ? (
      <p className="form-error" role="alert">{errors[field]}</p>
    ) : null;

  return (
    <div className="register-page">
      <div className="register-card">
        <h2>Volunteer Registration</h2>
        <p className="register-subtitle">
          Become part of the CleanOcean initiative. Registration fields are
          stored only in this browser's localStorage for a frontend-only demo;
          passwords are SHA-256 hashed, but this is not production security.
        </p>

        <form onSubmit={handleSubmit} className="register-form" noValidate>
          <input
            name="name"
            value={form.name}
            placeholder="Full Name"
            onChange={handleChange}
            required
            autoComplete="name"
          />
          {fieldError("name")}

          <input
            name="email"
            type="email"
            value={form.email}
            placeholder="Email"
            onChange={handleChange}
            required
            autoComplete="email"
          />
          {fieldError("email")}

          <input
            name="phone"
            type="tel"
            value={form.phone}
            placeholder="Phone Number"
            pattern="[0-9]{10}"
            maxLength="10"
            onChange={handleChange}
            required
            autoComplete="tel"
          />
          {fieldError("phone")}

          <input
            name="age"
            type="number"
            value={form.age}
            placeholder="Age"
            min="18"
            step="1"
            onChange={handleChange}
            required
          />
          {fieldError("age")}

          <input
            name="password"
            type="password"
            value={form.password}
            placeholder="Password"
            minLength="8"
            onChange={handleChange}
            required
            autoComplete="new-password"
          />
          {fieldError("password")}

          <div className="location-section">
            <input
              name="address"
              placeholder="Enter your location manually"
              value={form.address}
              onChange={handleChange}
              required
              autoComplete="street-address"
            />
            <button type="button" onClick={() => detectLocation()}>
              {locationFetched ? "Refresh Location" : "Detect Location"}
            </button>
          </div>
          {fieldError("address")}

          <button type="submit" className="register-btn" disabled={submitting}>
            {submitting ? "Registering..." : "Register"}
          </button>
        </form>

        {message ? <p className="form-message" role="alert">{message}</p> : null}
      </div>
    </div>
  );
}

export default Register;
