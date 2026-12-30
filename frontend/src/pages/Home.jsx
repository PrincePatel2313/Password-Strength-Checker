import { useEffect } from "react";

import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";

import PasswordChecker from "../components/PasswordChecker";

import Footer from "../components/Footer";

import { getStoredUser } from "../services/api";

import "../styles/home.css";

function Home() {

  const navigate = useNavigate();

  useEffect(() => {

    const user = getStoredUser();

    if (!user) {

      navigate("/", { replace: true });
    }

  }, [navigate]);

  return (

    <div className="home">

      <Navbar />

      <div className="overlay">

        <h1>
          Password Strength Checker
        </h1>

        <p>
          Check your password security instantly
        </p>

        <PasswordChecker />

      </div>

      <Footer />

    </div>
  );
}

export default Home;
