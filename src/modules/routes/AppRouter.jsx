import { Routes, Route } from "react-router-dom";
import RegisterPage from "./modules/auth/RegisterPage";
import LoginPage from "./modules/auth/LoginPage"; // we’ll create next
import DashboardPage from "./modules/admin/DashboardPage"; // simple page placeholder

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/dashboard" element={<DashboardPage />} />
    </Routes>
  );
}
