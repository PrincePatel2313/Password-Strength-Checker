import { useState } from "react";

import api, { getStoredUser } from "../services/api";

import StrengthMeter from "./StrengthMeter";

import SuggestionBox from "./SuggestionBox";

function PasswordChecker() {

  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);

  const [result, setResult] = useState(null);

  const [errorMessage, setErrorMessage] = useState("");

  const [loading, setLoading] = useState(false);

  const user = getStoredUser();

  const checkPassword = async (e) => {

    e.preventDefault();

    setErrorMessage("");

    if (!password) {
      setErrorMessage("Please enter a password.");
      return;
    }

    setLoading(true);

    try {

      const res = await api.post(
        "/api/check-password",
        {
          password,
          userId: user?.id || user?._id || null
        }
      );

      setResult(res.data);

    } catch (error) {

      console.error(error);

      setErrorMessage(
        error.response?.data?.message ||
        "Failed to check password strength. Please try again."
      );

    } finally {

      setLoading(false);
    }
  };

  return (

    <div className="checker-box">

      <form onSubmit={checkPassword}>

        <div className="password-field">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Enter Password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          {password.length > 0 && (
            <span
              className="show-btn"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide" : "Show"}
            </span>
          )}
        </div>

        <button type="submit" disabled={loading}>

          {loading ? "Checking..." : "Check Strength"}

        </button>

      </form>

      {
        errorMessage && (
          <div className="checker-error">
            {errorMessage}
          </div>
        )
      }

      {
        result && (

          <>
            <StrengthMeter result={result} />

            <SuggestionBox
              suggestions={result.suggestions || []}
            />
          </>
        )
      }

    </div>
  );
}

export default PasswordChecker;
