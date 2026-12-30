import { useState } from "react";

import {
  useNavigate,
  Link
} from "react-router-dom";

import {
  FaUserShield,
  FaEnvelope,
  FaLock
} from "react-icons/fa";

import api from "../services/api";

import "../styles/auth.css";
import "../styles/login.css";

function Login() {

  const navigate = useNavigate();

  const [errorMessage, setErrorMessage] = useState("");

  const [loading, setLoading] = useState(false);

  const [loginData, setLoginData] = useState({

    email: "",

    password: ""
  });

  const handleLogin = async (e) => {

    e.preventDefault();

    setErrorMessage("");

    setLoading(true);

    try {

      const res = await api.post(
        "/api/login",
        {
          email: loginData.email.trim(),
          password: loginData.password
        }
      );

      if (res.data.success) {

        localStorage.setItem(
          "user",
          JSON.stringify(res.data)
        );

        if (res.data.role === "admin") {
          navigate(
            "/dashboard",
            { replace: true }
          );
        } else {
          navigate(
            "/home",
            { replace: true }
          );
        }
      }

    } catch (error) {

      console.error(error);

      setErrorMessage(
        error.response?.data?.message ||
        (error.request
          ? "Cannot connect to server. Make sure the backend is running on port 5000."
          : "Login Failed")
      );

    } finally {

      setLoading(false);
    }
  };

  return (

    <div className="auth-page">

      <div className="auth-container">

        {/* LEFT SIDE */}

        <div className="left-panel">

          <div className="left-content">

            <FaUserShield className="shield-icon" />

            <h1>
              Welcome Back
            </h1>

            <p>
              Login to access your password
              security dashboard and check
              password strength instantly.
            </p>

          </div>

        </div>

        {/* RIGHT SIDE */}

        <div className="right-panel">

          <div className="auth-box">

            <div className="logo-title">

              <FaUserShield className="top-icon" />

              <h2>
                Password Strength Checker
              </h2>

            </div>

            <h1>
              Sign In
            </h1>

            <p>
              Enter your credentials to continue
            </p>

            {
              errorMessage && (

                <div className="error-message">

                  {errorMessage}

                </div>
              )
            }

            <form onSubmit={handleLogin}>

              <div className="input-box">

                <FaEnvelope className="input-icon" />

                <input
                  type="email"
                  placeholder="Enter Email"
                  required
                  autoComplete="email"
                  value={loginData.email}
                  onChange={(e) =>
                    setLoginData({
                      ...loginData,
                      email: e.target.value
                    })
                  }
                />

              </div>

              <div className="input-box">

                <FaLock className="input-icon" />

                <input
                  type="password"
                  placeholder="Enter Password"
                  required
                  autoComplete="current-password"
                  value={loginData.password}
                  onChange={(e) =>
                    setLoginData({
                      ...loginData,
                      password: e.target.value
                    })
                  }
                />

              </div>

              <button type="submit" disabled={loading}>

                {loading ? "Signing In..." : "Login"}

              </button>

            </form>

            <div className="auth-link">

              <p>
                Don&apos;t have an account?
              </p>

              <Link to="/register" className="register-btn">

                Create Account

              </Link>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;
