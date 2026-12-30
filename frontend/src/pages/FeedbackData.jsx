import { useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";

import {
  FaUser,
  FaEnvelope,
  FaCommentDots
} from "react-icons/fa";

import api, { getStoredUser } from "../services/api";

import "../styles/feedbackData.css";

function FeedbackData() {

  const navigate = useNavigate();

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

    const loadFeedbacks = async () => {
      try {
        const res = await api.get("/api/all-feedbacks");
        if (!cancelled) {
          setFeedbacks(res.data);
        }
      } catch (error) {
        console.error(error);
        if (!cancelled) {
          setErrorMessage("Failed to load feedback data.");
        }
      }
    };

    loadFeedbacks();

    return () => {
      cancelled = true;
    };

  }, [navigate]);

  return (

    <div className="feedback-data-page">

      <Navbar />

      <div className="feedback-data-container">

        <h1>
          Users Feedback Data
        </h1>

        <p className="feedback-subtitle">

          All submitted feedback messages
          from registered users.

        </p>

        {
          errorMessage && (
            <p className="feedback-empty">
              {errorMessage}
            </p>
          )
        }

        {
          !errorMessage && feedbacks.length === 0 ? (

            <p className="feedback-empty">
              No feedback submitted yet.
            </p>

          ) : (

            <div className="feedback-grid">

              {
                feedbacks.map((item) => (

                  <div
                    className="feedback-card"
                    key={item.id || item._id}
                  >

                    <div className="feedback-top">

                      <FaUser className="feedback-user-icon" />

                      <h2>
                        {item.name}
                      </h2>

                      <p>

                        <FaEnvelope />

                        {" "}

                        {item.email}

                      </p>

                    </div>

                    <div className="feedback-message">

                      <FaCommentDots />

                      <span>
                        {item.message}
                      </span>

                    </div>

                  </div>
                ))
              }

            </div>
          )
        }

      </div>

    </div>
  );
}

export default FeedbackData;
