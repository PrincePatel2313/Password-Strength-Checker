import { useState } from "react";

import StrengthMeter from "./StrengthMeter";
import SuggestionBox from "./SuggestionBox";

function evaluatePasswordStrength(password) {
  let score = 0;
  const suggestions = [];

  if (password.length >= 8) {
    score += 1;
  } else {
    suggestions.push("Use at least 8 characters");
  }

  if (/[A-Z]/.test(password)) {
    score += 1;
  } else {
    suggestions.push("Add uppercase letter");
  }

  if (/[a-z]/.test(password)) {
    score += 1;
  } else {
    suggestions.push("Add lowercase letter");
  }

  if (/[0-9]/.test(password)) {
    score += 1;
  } else {
    suggestions.push("Add number");
  }

  if (/[^A-Za-z0-9\s]/.test(password)) {
    score += 1;
  } else {
    suggestions.push("Add special character");
  }

  let strength = "Strong";
  if (score <= 2) {
    strength = "Weak";
  } else if (score <= 4) {
    strength = "Medium";
  }

  return { strength, score, suggestions };
}

function PasswordChecker() {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [result, setResult] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");

  const checkPassword = (e) => {
    e.preventDefault();
    setErrorMessage("");

    if (!password) {
      setErrorMessage("Please enter a password.");
      setResult(null);
      return;
    }

    setResult(evaluatePasswordStrength(password));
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
            onChange={(e) => {
              const nextValue = e.target.value;
              setPassword(nextValue);
              if (nextValue.length > 0) {
                setResult(evaluatePasswordStrength(nextValue));
                setErrorMessage("");
              } else {
                setResult(null);
              }
            }}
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

        <button type="submit">Check Strength</button>
      </form>

      {errorMessage && (
        <div className="checker-error">{errorMessage}</div>
      )}

      {result && (
        <>
          <StrengthMeter result={result} />

          <SuggestionBox suggestions={result.suggestions || []} />
        </>
      )}
    </div>
  );
}

export default PasswordChecker;
