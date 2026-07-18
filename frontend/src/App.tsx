import { Navigate, Route, Routes } from "react-router-dom";

import { AppLayout } from "./components/layout/AppLayout";
import { CandidateDashboardPage } from "./pages/CandidateDashboardPage";
import { HrDashboardPage } from "./pages/HrDashboardPage";
import { LoginPage } from "./pages/LoginPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { SignupPage } from "./pages/SignupPage";

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route element={<AppLayout />}>
        <Route path="/hr-dashboard" element={<HrDashboardPage />} />
        <Route path="/candidate-dashboard" element={<CandidateDashboardPage />} />
      </Route>
      <Route path="/" element={<Navigate replace to="/hr-dashboard" />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
