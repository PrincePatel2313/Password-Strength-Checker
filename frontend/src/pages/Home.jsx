import Navbar from "../components/Navbar";
import PasswordChecker from "../components/PasswordChecker";
import Footer from "../components/Footer";

import "../styles/home.css";

function Home() {
  return (
    <div className="home">
      <Navbar />

      <div className="overlay">
        <h1>Password Strength Checker</h1>

        <p>Check your password security instantly</p>

        <PasswordChecker />
      </div>

      <Footer />
    </div>
  );
}

export default Home;
