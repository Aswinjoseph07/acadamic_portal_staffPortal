import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/client";
import { useAuth } from "../auth/AuthContext";

const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await api.post("/auth/login", { username, password });
      const { token, role } = res.data as { token: string; role: string };
      login(token, role as any);
      if (role === "ROLE_STAFF") {
        navigate("/students");
      } else {
        setError("You are not authorized for staff portal.");
      }
    } catch (err) {
      setError("Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
<div >
  <div className="flex items-center bg-cyan-800 ">
  
  <img 
    className="w-20 h-20 object-contain ml-4" 
    src="src/assets/logo1691823053732-removebg-preview.png" 
    alt="logo"
  />

  <div className="flex flex-col items-center justify-center mr-8 w-full">
    <h1 className="font-bold text-xl text-center">
      P.S.V COLLEGE OF ENGINEERING AND TECHNOLOGY
    </h1>
    <h2 className="text-center">(An Autonomous Institution)</h2>
    <h2 className="text-lg text-center">
      COMPUTER SCIENCE DEPARTMENT - STAFF PORTAL
    </h2>
  </div>
</div>

    <div className="mt-20 flex justify-center bg-slate-100">
      <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-8">
        <h1 className="text-2xl font-semibold mb-4 text-center text-slate-800">
          Staff Login
        </h1>
        <p className="text-xs text-center text-slate-500 mb-4">
          New staff?{" "}
          <button
            type="button"
            onClick={() => navigate("/register-staff")}
            className="text-slate-800 underline"
          >
            Register here
          </button>
        </p>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Username
            </label>
            <input
              className="w-full rounded-md border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-500"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Password
            </label>
            <input
              type="password"
              className="w-full rounded-md border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-500"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 rounded-md bg-slate-800 text-white font-medium hover:bg-slate-900 disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </div>
    </div>
  );
};

export default LoginPage;

