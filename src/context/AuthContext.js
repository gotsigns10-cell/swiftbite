import React, { createContext, useContext, useState, useCallback } from "react";
import dummyAccounts from "../data/dummyAccounts";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const login = useCallback((email, password, role) => {
    const account = dummyAccounts[role];
    if (!account) {
      return { success: false, error: "Invalid role selected." };
    }
    if (account.email === email && account.password === password) {
      setUser(account);
      setIsAuthenticated(true);
      return { success: true };
    }
    return { success: false, error: "Invalid email or password." };
  }, []);

  const demoLogin = useCallback((role) => {
    const account = dummyAccounts[role];
    if (!account) {
      return { success: false, error: "Invalid role." };
    }
    setUser(account);
    setIsAuthenticated(true);
    return { success: true };
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setIsAuthenticated(false);
  }, []);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, demoLogin, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
