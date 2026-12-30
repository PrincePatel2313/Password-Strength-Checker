import { useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";

import {
  FaUser,
  FaEnvelope,
  FaShieldAlt,
  FaLock,
  FaChartBar
} from "react-icons/fa";

import Navbar from "../components/Navbar";

import api, { getStoredUser } from "../services/api";

import "../styles/users.css";

function Users() {

  const navigate = useNavigate();

  const [users, setUsers] = useState([]);

  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {

    const user = getStoredUser();

    if (!user) {
      navigate("/", { replace: true });
      return;
    }

    if (user.role !== "admin") {
      navigate("/home", { replace: true });
      return;
    }

    let cancelled = false;

    const loadUsers = async () => {
      try {
        const res = await api.get("/api/users-report");
        if (!cancelled) {
          setUsers(res.data);
        }
      } catch (error) {
        console.error(error);
        if (!cancelled) {
          setErrorMessage("Failed to load users.");
        }
      }
    };

    loadUsers();

    return () => {
      cancelled = true;
    };

  }, [navigate]);

  return (

    <div className="users-page">

      <Navbar />

      <h1>
        Users Details
      </h1>

      {
        errorMessage && (
          <p className="no-report">
            {errorMessage}
          </p>
        )
      }

      {
        !errorMessage && users.length === 0 ? (

          <p className="no-report">
            No registered users found.
          </p>

        ) : (

          <div className="users-grid">

            {
              users.map((user) => (

                <div
                  className="user-card"
                  key={user.id}
                >

                  {/* USER TOP */}

                  <div className="user-top">

                    <FaUser className="user-icon" />

                    <h2>
                      {user.name}
                    </h2>

                    <p className="email-text">

                      <FaEnvelope />

                      {" "}

                      {user.email}

                    </p>

                  </div>

                  {/* USER DETAILS */}

                  <div className="details-box">

                    <div className="detail-item">

                      <FaShieldAlt />

                      <span>

                        Total Reports:

                        {" "}

                        {user.reports.length}

                      </span>

                    </div>

                    <div className="detail-item">

                      <FaLock />

                      <span>

                        Strong Passwords:

                        {" "}

                        {
                          user.reports.filter(
                            item =>
                            item.strength === "Strong"
                          ).length
                        }

                      </span>

                    </div>

                    <div className="detail-item">

                      <FaChartBar />

                      <span>

                        Average Score:

                        {" "}

                        {
                          user.reports.length > 0
                          ? (
                            user.reports.reduce(
                              (a, b) => a + b.score,
                              0
                            ) / user.reports.length
                          ).toFixed(1)
                          : 0
                        }/5

                      </span>

                    </div>

                  </div>

                </div>
              ))
            }

          </div>
        )
      }

    </div>
  );
}

export default Users;
