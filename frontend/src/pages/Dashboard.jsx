import { useEffect, useState } from "react";

import {
  FaUsers,
  FaShieldAlt,
  FaLock,
  FaChartPie,
  FaHome,
  FaSignOutAlt,
  FaCommentDots,
  FaTrash
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";

import api, { getStoredUser } from "../services/api";

import "../styles/dashboard.css";

function Dashboard() {

  const navigate = useNavigate();

  const [stats, setStats] = useState({

    total: 0,
    strong: 0,
    medium: 0,
    weak: 0
  });

  const [feedbacks, setFeedbacks] = useState([]);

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

    const loadDashboardData = async () => {
      try {
        const [statsRes, feedbacksRes] = await Promise.all([
          api.get("/api/dashboard"),
          api.get("/api/all-feedbacks")
        ]);

        if (!cancelled) {
          setStats(statsRes.data);
          setFeedbacks(feedbacksRes.data);
        }
      } catch (error) {
        console.error(error);
        if (!cancelled) {
          setErrorMessage("Failed to load dashboard data.");
        }
      }
    };

    loadDashboardData();

    return () => {
      cancelled = true;
    };

  }, [navigate]);

  /* DELETE FEEDBACK */

  const deleteFeedback = async (id) => {

    if (!id) return;

    try {

      await api.delete(`/api/delete-feedback/${id}`);

      const res = await api.get("/api/all-feedbacks");
      setFeedbacks(res.data);

    } catch (error) {

      console.error(error);

      setErrorMessage("Failed to delete feedback.");
    }
  };

  /* LOGOUT */

  const logoutUser = () => {

    localStorage.removeItem("user");

    navigate("/", { replace: true });
  };

  const strongPct =
    stats.total > 0 ? Math.round((stats.strong / stats.total) * 100) : 0;

  const mediumPct =
    stats.total > 0 ? Math.round((stats.medium / stats.total) * 100) : 0;

  const weakPct =
    stats.total > 0 ? Math.round((stats.weak / stats.total) * 100) : 0;

  const donutStrongEnd =
    stats.total > 0 ? (stats.strong / stats.total) * 100 : 0;

  const donutMediumEnd =
    stats.total > 0 ? ((stats.strong + stats.medium) / stats.total) * 100 : 0;

  const donutBackground =
    stats.total > 0
      ? `conic-gradient(
          #10b981 0% ${donutStrongEnd}%,
          #f59e0b ${donutStrongEnd}% ${donutMediumEnd}%,
          #ef4444 ${donutMediumEnd}% 100%
        )`
      : "#e5e7eb";

  return (

    <div className="dashboard-page">

      {/* SIDEBAR */}

      <div className="sidebar">

        <div>

          <div className="logo-box">

            <h1>
              Password Checker
            </h1>

            <span>
              ADMIN PANEL
            </span>

          </div>

          <ul className="menu">

            <li
              className="active"
              onClick={() =>
                navigate("/dashboard")
              }
            >

              <FaChartPie />

              Overview

            </li>

            <li
              onClick={() =>
                navigate("/users")
              }
            >

              <FaUsers />

              Users

            </li>

            <li
              onClick={() =>
                navigate("/reports")
              }
            >

              <FaShieldAlt />

              Reports

            </li>

            <li
              onClick={() =>
                navigate("/feedback-data")
              }
            >

              <FaCommentDots />

              Feedbacks

            </li>

            <li
              onClick={() =>
                navigate("/home")
              }
            >

              <FaHome />

              Home

            </li>

          </ul>

        </div>

        <button
          className="logout-btn"
          onClick={logoutUser}
        >

          <FaSignOutAlt />

          Logout

        </button>

      </div>

      {/* MAIN */}

      <div className="dashboard-main">

        {/* HEADER */}

        <div className="dashboard-header">

          <h1>
            Dashboard Overview
          </h1>

          <div className="admin-tag">

            ADMIN

          </div>

        </div>

        {/* WELCOME */}

        <div className="welcome-box">

          <h2>
            Welcome Back, Admin 👋
          </h2>

          <p>

            Here’s your password security
            system overview and statistics.

          </p>

        </div>

        {
          errorMessage && (
            <div className="dashboard-error">
              {errorMessage}
            </div>
          )
        }

        {/* STATS */}

        <div className="stats-grid">

          <div className="stat-card blue">

            <FaUsers className="card-icon" />

            <h3>
              Total Password Checks
            </h3>

            <h2>
              {stats.total}
            </h2>

          </div>

          <div className="stat-card green">

            <FaLock className="card-icon" />

            <h3>
              Strong Passwords
            </h3>

            <h2>
              {stats.strong}
            </h2>

          </div>

          <div className="stat-card yellow">

            <FaShieldAlt className="card-icon" />

            <h3>
              Medium Passwords
            </h3>

            <h2>
              {stats.medium}
            </h2>

          </div>

          <div className="stat-card red">

            <FaChartPie className="card-icon" />

            <h3>
              Weak Passwords
            </h3>

            <h2>
              {stats.weak}
            </h2>

          </div>

        </div>

        {/* REPORT SECTION */}

        <div className="report-wrapper">

          {/* CHART */}

          <div className="report-card">

            <h2>
              Password Distribution
            </h2>

            <div
              className="circle-chart"
              style={{
                background: donutBackground
              }}
            >

              <div className="circle-inner">

                {stats.total > 0 ? `${stats.total} Total` : "No Data"}

              </div>

            </div>

          </div>

          {/* ANALYSIS */}

          <div className="report-card">

            <h2>
              Security Analysis
            </h2>

            <div className="analysis">

              <div className="analysis-item">

                <div className="analysis-label">

                  <span>Strong</span>
                  <span>{strongPct}%</span>

                </div>

                <div className="progress">

                  <div
                    className="progress-fill green-fill"
                    style={{
                      width: `${strongPct}%`
                    }}
                  ></div>

                </div>

              </div>

              <div className="analysis-item">

                <div className="analysis-label">

                  <span>Medium</span>
                  <span>{mediumPct}%</span>

                </div>

                <div className="progress">

                  <div
                    className="progress-fill yellow-fill"
                    style={{
                      width: `${mediumPct}%`
                    }}
                  ></div>

                </div>

              </div>

              <div className="analysis-item">

                <div className="analysis-label">

                  <span>Weak</span>
                  <span>{weakPct}%</span>

                </div>

                <div className="progress">

                  <div
                    className="progress-fill red-fill"
                    style={{
                      width: `${weakPct}%`
                    }}
                  ></div>

                </div>

              </div>

            </div>

          </div>

        </div>

        {/* FEEDBACK SECTION */}

        <div className="dash-feedback-section">

          <h2 className="dash-feedback-title">

            User Feedbacks

          </h2>

          <div className="dash-feedback-grid">

            {
              feedbacks.length === 0 ? (

                <p className="dash-no-feedback">

                  No feedback available.

                </p>

              ) : (

                feedbacks.map((item) => (

                  <div
                    className="dash-feedback-card"
                    key={item.id || item._id}
                  >

                    <div className="dash-feedback-top">

                      <div>

                        <h3>
                          {item.name}
                        </h3>

                        <p className="dash-feedback-email">

                          {item.email}

                        </p>

                      </div>

                      <button
                        type="button"
                        className="delete-feedback-btn"
                        aria-label={`Delete feedback from ${item.name}`}
                        onClick={() =>
                          deleteFeedback(item.id || item._id)
                        }
                      >

                        <FaTrash />

                      </button>

                    </div>

                    <p className="dash-feedback-message">

                      {item.message}

                    </p>

                  </div>
                ))
              )
            }

          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;
