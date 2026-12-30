import { Routes, Route, Navigate } from "react-router-dom";

import Home from "./pages/Home";
import Guide from "./pages/Guide";

function App() {
  return (
    <Routes>
      {/* PASSWORD STRENGTH CHECKER */}
      <Route path="/" element={<Home />} />

      {/* PASSWORD GUIDE */}
      <Route path="/guide" element={<Guide />} />

      {/* CATCH ALL */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
