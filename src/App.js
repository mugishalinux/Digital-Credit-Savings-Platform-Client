import React from "react";
import { Routes, Route } from "react-router-dom";
import LoginPage from "./modules/auth/LoginPage";
import RegisterPage from "./modules/auth/RegisterPage";
import OtpPage from "./modules/auth/OtpPage";
import DashboardPage from "./modules/admin/DashboardPage";
import ProtectedRoute from "./component/ProtectedRoute";
import NotFoundPage from "./modules/common/NotFoundPage";

function App() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/otp" element={<OtpPage />} />

      {/* Protected routes */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        }
      />


      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;
