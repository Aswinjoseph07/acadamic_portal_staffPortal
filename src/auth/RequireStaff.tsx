import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "./AuthContext";

const RequireStaff: React.FC = () => {
  const { token, role } = useAuth();
  if (!token || role !== "ROLE_STAFF") {
    return <Navigate to="/login" replace />;
  }
  return <Outlet />;
};

export default RequireStaff;

