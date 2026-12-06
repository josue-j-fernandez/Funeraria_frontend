// src/context/AuthProvider.tsx
import React, { useState, type ReactNode } from "react";
import { AuthContext } from "./AuthContext";
import { AuthService } from "../services/authService";

interface AuthProviderProps {
  children: ReactNode;
}

const TOKEN_KEY = "jwtToken";

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(
    () => Boolean(localStorage.getItem(TOKEN_KEY))
  );

  const login = async (usuario: string, password: string) => {
    try {
      const data = await AuthService.login(usuario, password);

      localStorage.setItem(TOKEN_KEY, data.token);
      setIsAuthenticated(true);

      return true;
    } catch (error) {
      console.error("Fallo de autenticación en la API:", error);

      localStorage.removeItem(TOKEN_KEY);
      setIsAuthenticated(false);

      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};