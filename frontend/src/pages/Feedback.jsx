import { useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";

import api, { getStoredUser } from "../services/api";

import "../styles/feedback.css";

function Feedback() {

  const navigate = useNavigate();

  const [feedback, setFeedback] = useState("");

  const [submitted, setSubmitted] = useState(false);

  const [errorMessage, setErrorMessage] = useState("");

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const user = getStoredUser();
    if (!user) {
      navigate("/", { replace: true });
    }
  }, [navigate]);

  const handleSubmit = async (e) => {

    e.preventDefault();

    setErrorMessage("");

    if (feedback.trim() === "") {
      setErrorMessage("Please enter your feedback message.");
      return;
    }

    const user = getStoredUser();
    const userId = user?.id || user?._id;

    if (!userId) {
      navigate("/", { replace: true });
      return;
    }

    setLoading(true);

    try {

      await api.post(
        "/api/feedback",
        {
          userId,
          message: feedback.trim()
        }
      );

      setSubmitted(true);

      setFeedback("");

    } catch (error) {

      console.error(error);

      setErrorMessage(
        error.response?.data?.message ||
        "Feedback could not be submitted. Please try again."
      );

    } finally {

      setLoading(false);
    }
  };

  return (

    <div className="feedback-page">

      <Navbar />

      <div className="feedback-container">

        <div className="feedback-box">

          {
            submitted ? (

              <div className="success-box">

                <h1>
                  Thank You!
                </h1>

                <p>

                  Your feedback has been submitted successfully.
                  We appreciate your valuable suggestions
                  and support.

                </p>

                {/* BACK BUTTON */}

                <button
                  className="back-home-btn"
                  onClick={() =>
                    setSubmitted(false)
                  }
                >

                  Go Back

                </button>

              </div>

            ) : (

              <>

                <h1>
                  Feedback
                </h1>

                <p>

                  Share your experience and suggestions
                  to help us improve the Password
                  Strength Checker platform.

                </p>

                {
                  errorMessage && (
                    <div className="feedback-error">
                      {errorMessage}
                    </div>
                  )
                }

                <form onSubmit={handleSubmit}>

                  <textarea
                    placeholder="Enter your feedback here..."
                    value={feedback}
                    onChange={(e) =>
                      setFeedback(e.target.value)
                    }
                    required
                  />

                  <button type="submit" disabled={loading}>

                    {loading ? "Submitting..." : "Submit Feedback"}

                  </button>

                </form>

              </>
            )
          }

        </div>

      </div>

    </div>
  );
}

export default Feedback;
