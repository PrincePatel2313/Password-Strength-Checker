// ReportsCenter.jsx

import { useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";

import {
  FaUserAstronaut,
  FaMailBulk,
  FaFingerprint,
  FaSignal,
  FaUserShield,
  FaCheck,
  FaExclamationTriangle
} from "react-icons/fa";

import api, { getStoredUser } from "../services/api";

import "../styles/reportsCenter.css";

function ReportsCenter() {

  const navigate = useNavigate();

  const [usersData, setUsersData] = useState([]);
  const [expandedAccounts, setExpandedAccounts] = useState({});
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

    const loadReportsData = async () => {
      try {
        const apiResponse = await api.get("/api/users-report");
        if (!cancelled) {
          setUsersData(apiResponse.data);
        }
      } catch (err) {
        console.error(err);
        if (!cancelled) {
          setErrorMessage("Failed to load password reports.");
        }
      }
    };

    loadReportsData();

    return () => {
      cancelled = true;
    };

  }, [navigate]);

  const toggleExpand = (accountId) => {
    setExpandedAccounts((prev) => ({
      ...prev,
      [accountId]: !prev[accountId],
    }));
  };

  return (

    <section className="rc-wrapper">

      <Navbar />

      <div className="rc-inner-area">

        {/* HEADER */}

        <div className="rc-page-header">

          <h1 className="rc-main-heading">
            Password Security Intelligence
          </h1>

          <p className="rc-main-description">

            Monitor password strength reports,
            user security scores and protection status.

          </p>

        </div>

        {
          errorMessage && (
            <div className="rc-empty-state">
              {errorMessage}
            </div>
          )
        }

        {/* ALL USERS */}

        {
          !errorMessage && usersData.length === 0 ? (

            <div className="rc-empty-state">
              No users found.
            </div>

          ) : (

            <div className="rc-users-grid">

              {
                usersData.map((account) => (

                  <div
                    className="rc-profile-box"
                    key={account.id}
                  >

                    {/* PROFILE */}

                    <div className="rc-profile-top">

                      <div className="rc-avatar-circle">

                        <FaUserAstronaut />

                      </div>

                      <h2 className="rc-user-title">
                        {account.name}
                      </h2>

                      <div className="rc-email-box">

                        <FaMailBulk />

                        <span>
                          {account.email}
                        </span>

                      </div>

                    </div>

                    {/* LABEL */}

                    <div className="rc-analysis-label">

                      User Password Analytics

                    </div>

                    {/* REPORT LIST */}

                    {
                      account.reports.length === 0 ? (

                        <div className="rc-empty-state">

                          No security report available.

                        </div>

                      ) : (

                        <>
                          {(expandedAccounts[account.id] ? account.reports : account.reports.slice(0, 3)).map((reportData, reportKey) => (

                            <div
                              className="rc-report-block"
                              key={reportData.id || reportData._id || reportKey}
                            >

                              {/* PASSWORD STRENGTH */}

                              <div className="rc-flex-row">

                                <div className="rc-left-content">

                                  <FaFingerprint />

                                  <span>
                                    Password Strength
                                  </span>

                                </div>

                                <div
                                  className={
                                    reportData.strength === "Strong"
                                    ? "rc-strong-indicator"
                                    : reportData.strength === "Medium"
                                    ? "rc-medium-indicator"
                                    : "rc-weak-indicator"
                                  }
                                >

                                  {reportData.strength}

                                </div>

                              </div>

                              {/* SCORE */}

                              <div className="rc-flex-row">

                                <div className="rc-left-content">

                                  <FaSignal />

                                  <span>
                                    Security Score
                                  </span>

                                </div>

                                <div className="rc-score-badge">

                                  {reportData.score}/5

                                </div>

                              </div>

                              {/* STATUS */}

                              <div className="rc-flex-row">

                                <div className="rc-left-content">

                                  <FaUserShield />

                                  <span>
                                    Protection Status
                                  </span>

                                </div>

                                <div
                                  className={
                                    reportData.score >= 5
                                    ? "rc-status-pill rc-safe"
                                    : reportData.score >= 3
                                    ? "rc-status-pill rc-warning"
                                    : "rc-status-pill rc-danger"
                                  }
                                >

                                  {
                                    reportData.score >= 5 ? (
                                      <>
                                        <FaCheck />
                                        Protected
                                      </>
                                    ) : reportData.score >= 3 ? (
                                      <>
                                        <FaCheck />
                                        Moderate
                                      </>
                                    ) : (
                                      <>
                                        <FaExclamationTriangle />
                                        Unsafe
                                      </>
                                    )
                                  }

                                </div>

                              </div>

                            </div>
                          ))}

                          {account.reports.length > 3 && (
                            <button
                              type="button"
                              className="rc-readmore-btn"
                              onClick={() => toggleExpand(account.id)}
                            >
                              {expandedAccounts[account.id] ? "Read Less" : "Read More"}
                            </button>
                          )}
                        </>
                      )
                    }

                  </div>
                ))
              }

            </div>
          )
        }

      </div>

    </section>
  );
}

export default ReportsCenter;
