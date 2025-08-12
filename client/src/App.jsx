import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login.jsx";
import DashboardMuseums from "./pages/DashboardMuseums.jsx";

import { useAuth } from "./contexts/AuthContext.jsx";


// Sécurisation des routes
function PrivateRoute({ children }) {
  const { isAuthenticated } = useAuth();

  return isAuthenticated ? children : <Navigate to="/" replace />;
}





function App() {
  return (
    <Routes>
      {/* Page de connexion accessible à tous */}
      <Route path="/" element={<Login />} />

      {/* Routes privées protégées */}
      <Route
        path="/dashboard" element={
          <PrivateRoute>
            <DashboardMuseums />
          </PrivateRoute>
        }
      />
    </Routes>
  );
}

export default App;
