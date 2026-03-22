import React from "react";
import { Route, Routes, Navigate } from "react-router-dom";
import { AuthProvider } from "./auth/AuthContext";
import RequireStaff from "./auth/RequireStaff";
import Layout from "./components/Layout";
import LoginPage from "./pages/LoginPage";
import StudentsPage from "./pages/StudentsPage";
import AttendancePage from "./pages/AttendancePage";
import CircularsPage from "./pages/CircularsPage";
import TimetablePage from "./pages/TimetablePage";
import FeesPage from "./pages/FeesPage";
import StaffRegisterPage from "./pages/StaffRegisterPage";

const App: React.FC = () => {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register-staff" element={<StaffRegisterPage />} />
        <Route element={<RequireStaff />}>
          <Route element={<Layout />}>
            <Route path="/" element={<Navigate to="/students" replace />} />
            <Route path="/students" element={<StudentsPage />} />
            <Route path="/attendance" element={<AttendancePage />} />
            <Route path="/circulars" element={<CircularsPage />} />
            <Route path="/timetable" element={<TimetablePage />} />
            <Route path="/fees" element={<FeesPage />} />
          </Route>
        </Route>
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </AuthProvider>
  );
};

export default App;

