import Navbar from "../components/Navbar";

import "../styles/guide.css";

function Guide() {

  return (

    <div className="guide-page">

      <Navbar />

      <div className="guide-container">

        <div className="guide-box">

          <h1>
            Password Security Guide
          </h1>

          <p className="guide-subtitle">

            Learn how to create strong,
            secure, and safe passwords
            to protect your online accounts.

          </p>

          <div className="guide-card">

            <h2>
              Use Long Passwords
            </h2>

            <p>
              Always create passwords
              with at least 8 to 12 characters.
            </p>

          </div>

          <div className="guide-card">

            <h2>
              Add Uppercase & Lowercase
            </h2>

            <p>
              Combine capital and small
              letters for stronger security.
            </p>

          </div>

          <div className="guide-card">

            <h2>
              Include Numbers
            </h2>

            <p>
              Use numbers inside passwords
              to increase complexity.
            </p>

          </div>

          <div className="guide-card">

            <h2>
              Use Special Characters
            </h2>

            <p>
              Add symbols like @ # $ % &
              to make passwords harder to crack.
            </p>

          </div>

          <div className="guide-card">

            <h2>
              Avoid Common Passwords
            </h2>

            <p>
              Never use 123456, password,
              admin, or your own name.
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Guide;