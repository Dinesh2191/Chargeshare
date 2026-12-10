
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ProviderAuth.css";

const API_URL = "https://chargeshare-production-6f7bf347.up.railway.app/api/providers";

export default function ProviderAuth() {
  const navigate = useNavigate();

  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const endpoint = isLogin ? "/login" : "/signup";

      const body = isLogin
        ? {
            email: form.email,
            password: form.password,
          }
        : form;

      const response = await fetch(`${API_URL}${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          data.message || `Request failed (${response.status})`
        );
      }

      setIsError(false);

      if (isLogin) {
        sessionStorage.setItem(
          "provider",
          JSON.stringify({
            id: data.id,
            name: data.name,
            email: data.email,
          })
        );

        setMessage(`Welcome, ${data.name}!`);
        navigate("/provider");
      } else {
        setMessage("Account created! Please log in.");

        setForm({
          name: "",
          email: form.email,
          password: "",
        });

        setIsLogin(true);
      }
    } catch (error) {
      setIsError(true);
      setMessage(
        error instanceof TypeError
          ? "Cannot connect to Spring Boot. Check that the backend is running on port 8080."
          : error.message
      );
    } finally {
      setLoading(false);
    }
  }

  function switchMode(value) {
    setIsLogin(value);
    setMessage("");
    setIsError(false);
  }

  return (
    <div className="auth-page">

      {/* EV video background */}
      <video
        className="auth-background-video"
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      >
        <source
          src="/src/assets/charge.mp4.mp4"
          type="video/mp4"
        />
      </video>

      {/* Dark overlay is handled by CSS */}

      <div className="auth-card">
        <h2>ChargeShare</h2>

        <p className="auth-subtitle">
          {isLogin
            ? "Welcome back, Provider"
            : "Create your Provider account"}
        </p>

        <div className="auth-tabs">
          <button
            type="button"
            className={isLogin ? "active" : ""}
            onClick={() => switchMode(true)}
            disabled={loading}
          >
            Login
          </button>

          <button
            type="button"
            className={!isLogin ? "active" : ""}
            onClick={() => switchMode(false)}
            disabled={loading}
          >
            Sign Up
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <input
              type="text"
              name="name"
              placeholder="Full name"
              value={form.name}
              onChange={handleChange}
              autoComplete="name"
              required
            />
          )}

          <input
            type="email"
            name="email"
            placeholder="Email address"
            value={form.email}
            onChange={handleChange}
            autoComplete="email"
            required
          />

          <input
            type="password"
            name="password"
            placeholder="Password (minimum 8 characters)"
            value={form.password}
            onChange={handleChange}
            autoComplete={
              isLogin ? "current-password" : "new-password"
            }
            minLength={8}
            required
          />

          {message && (
            <p
              className={`auth-message ${
                isError ? "error" : "success"
              }`}
              role="status"
            >
              {message}
            </p>
          )}

          <button
            type="submit"
            className="auth-submit"
            disabled={loading}
          >
            {loading
              ? "Please wait..."
              : isLogin
                ? "Login"
                : "Create Account"}
          </button>
        </form>

        <p className="auth-switch">
          {isLogin
            ? "New provider? "
            : "Already have an account? "}

          <span onClick={() => switchMode(!isLogin)}>
            {isLogin ? "Sign up" : "Login"}
          </span>
        </p>

        <button
          type="button"
          className="back-button"
          onClick={() => navigate(-1)}
        >
          ← Back
        </button> 
      </div>
    </div>
  );
}

