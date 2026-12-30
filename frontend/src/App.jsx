import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Users from "./pages/Users";
import Guide from "./pages/Guide";
import Feedback from "./pages/Feedback";
import Reports from "./pages/Reports";
import FeedbackData from "./pages/FeedbackData";

function App() {

  return (

    <Routes>

      {/* LOGIN */}

      <Route
        path="/"
        element={<Login />}
      />

      {/* REGISTER */}

      <Route
        path="/register"
        element={<Register />}
      />

      {/* HOME */}

      <Route
        path="/home"
        element={<Home />}
      />

      {/* ADMIN DASHBOARD */}

      <Route
        path="/dashboard"
        element={<Dashboard />}
      />

      {/* USERS */}

      <Route
        path="/users"
        element={<Users />}
      />

      {/* PASSWORD GUIDE */}

      <Route
        path="/guide"
        element={<Guide />}
      />

      {/* FEEDBACK */}

      <Route
        path="/feedback"
        element={<Feedback />}
      />

      {/* REPORTS */}

      <Route
        path="/reports"
        element={<Reports />}
      />

      {/* FEEDBACK DATA */}

      <Route
        path="/feedback-data"
        element={<FeedbackData />}
      />

      {/* CATCH ALL */}

      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />

    </Routes>
  );
}

export default App;
