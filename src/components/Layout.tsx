import React from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `px-3 py-2 rounded-md text-sm font-medium ${
    isActive ? "bg-slate-900 text-white" : "text-slate-200 hover:bg-slate-700 hover:text-white"
  }`;

const Layout: React.FC = () => {
  const { logout } = useAuth();

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-slate-800 text-white shadow">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/" className="text-lg font-semibold tracking-tight">
            Academic Portal – Staff
          </Link>
          <nav className="flex gap-2">
            <NavLink to="/students" className={navLinkClass}>
              Students
            </NavLink>
            <NavLink to="/attendance" className={navLinkClass}>
              Attendance
            </NavLink>
            <NavLink to="/circulars" className={navLinkClass}>
              Circulars
            </NavLink>
            <NavLink to="/timetable" className={navLinkClass}>
              Timetable
            </NavLink>
            <NavLink to="/fees" className={navLinkClass}>
              Fees
            </NavLink>
            <button
              onClick={logout}
              className="ml-4 px-3 py-2 rounded-md text-sm font-medium bg-red-500 hover:bg-red-600"
            >
              Logout
            </button>
          </nav>
        </div>
      </header>
      <main className="flex-1">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default Layout;

