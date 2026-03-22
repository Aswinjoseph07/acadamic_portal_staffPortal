import React, { createContext, useContext, useEffect, useState } from "react";

type Role = "ROLE_STAFF" | "ROLE_STUDENT" | null;

interface AuthContextValue {
  token: string | null;
  role: Role;
  login: (token: string, role: Role) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string | null>(null);
  const [role, setRole] = useState<Role>(null);

  useEffect(() => {
    setToken(localStorage.getItem("token"));
    setRole((localStorage.getItem("role") as Role) ?? null);
  }, []);

  const login = (newToken: string, newRole: Role) => {
    setToken(newToken);
    setRole(newRole);
    localStorage.setItem("token", newToken);
    if (newRole) {
      localStorage.setItem("role", newRole);
    }
  };

  const logout = () => {
    setToken(null);
    setRole(null);
    localStorage.removeItem("token");
    localStorage.removeItem("role");
  };

  return (
    <AuthContext.Provider value={{ token, role, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextValue => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
};

