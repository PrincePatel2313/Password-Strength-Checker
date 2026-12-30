import { useState } from "react";

import {
  useNavigate,
  Link
} from "react-router-dom";

import {
  FaUserShield,
  FaUser,
  FaEnvelope,
  FaLock
} from "react-icons/fa";

import api from "../services/api";

import "../styles/auth.css";
import "../styles/Register.css";

function Register() {

  const navigate = useNavigate();

  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(false);

  const [user, setUser] = useState({

    name: "",

    email: "",

    password: ""
  });

  const handleRegister = async (e) => {

    e.preventDefault();

    setMessage("");

    if (!user.name.trim() || !user.email.trim() || !user.password) {
      setMessage("All fields required");
      return;
    }

    setLoading(true);

    try {

      const res = await api.post(
        "/api/register",
        {
          name: user.name.trim(),
          email: user.email.trim(),
          password: user.password
        }
      );

      if (res.data.success) {

        navigate(
          "/",
          { replace: true }
        );
      }

    } catch (error) {

      console.error(error);

      setMessage(
        error.response?.data?.message ||
        (error.request
          ? "Cannot connect to server. Make sure the backend is running on port 5000."
          : "Registration Failed")
      );

    } finally {

      setLoading(false);
    }
  };

  return (

    <div className="auth-page">

      <div className="auth-container">

        {/* LEFT SECTION */}

        <div className="left-panel">

          <div className="left-content">

            <FaUserShield className="shield-icon" />

            <h1>
              Create Secure Account
            </h1>

            <p>
              Join the Password Strength
              Checker platform and protect
              your online identity with
              advanced password security
              analysis and smart suggestions.
            </p>

          </div>

        </div>

        {/* RIGHT SECTION */}

        <div className="right-panel">

          <div className="auth-box">

            <div className="logo-title">

              <FaUserShield className="top-icon" />

              <h2>
                Password Strength Checker
              </h2>

            </div>

            <h1>
              Register
            </h1>

            <p>
              Create your secure account
            </p>

            {
              message && (

                <div className="error-message">

                  {message}

                </div>
              )
            }

            <form onSubmit={handleRegister}>

              {/* NAME */}

              <div className="input-box">

                <FaUser className="input-icon" />

                <input
                  type="text"
                  placeholder="Enter Full Name"
                  required
                  value={user.name}
                  onChange={(e) =>
                    setUser({
                      ...user,
                      name: e.target.value
                    })
                  }
                />

              </div>

              {/* EMAIL */}

              <div className="input-box">

                <FaEnvelope className="input-icon" />

                <input
                  type="email"
                  placeholder="Enter Email"
                  required
                  autoComplete="email"
                  value={user.email}
                  onChange={(e) =>
                    setUser({
                      ...user,
                      email: e.target.value
                    })
                  }
                />

              </div>

              {/* PASSWORD */}

              <div className="input-box">

                <FaLock className="input-icon" />

                <input
                  type="password"
                  placeholder="Create Password"
                  required
                  autoComplete="new-password"
                  value={user.password}
                  onChange={(e) =>
                    setUser({
                      ...user,
                      password: e.target.value
                    })
                  }
                />

              </div>

              <button type="submit" disabled={loading}>

                {loading ? "Creating Account..." : "Create Account"}

              </button>

            </form>

            <div className="auth-link">

              <p>
                Already have an account?
              </p>

              <Link to="/" className="register-btn">

                Login Here

              </Link>

            </div>

            <div className="auth-bottom-text">

              Secure your accounts with
              <span>
                {" "}strong passwords{" "}
              </span>

              and advanced protection.

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Register;
