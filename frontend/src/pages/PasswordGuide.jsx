import Navbar from "../components/Navbar";

import "../styles/guide.css";

function PasswordGuide() {

  return (

    <div className="guide-page">

      <Navbar />

      <div className="guide-container">

        <h1>Password Creation Guide</h1>

        <div className="guide-card">

          <h2>Strong Password Example</h2>

          <p>
            Prince@123
          </p>

        </div>

        <div className="guide-card">

          <h2>Password Rules</h2>

          <ul>

            <li>
              Use minimum 8 characters
            </li>

            <li>
              Add uppercase letters
            </li>

            <li>
              Add lowercase letters
            </li>

            <li>
              Use numbers
            </li>

            <li>
              Use special characters
            </li>

            <li>
              Avoid common passwords
            </li>

          </ul>

        </div>

      </div>

    </div>
  );
}

export default PasswordGuide;