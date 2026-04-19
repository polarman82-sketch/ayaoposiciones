"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface User {
  id: string;
  name: string;
  email: string;
  isAdmin: boolean;
}

const ADMIN_EMAIL = "admin@aya.com";
const ADMIN_PASSWORD = "admin123";

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAdmin: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem("aya-user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    // TODO: Conectar con backend real de autenticación
    // Por ahora, login simulado para desarrollo
    if (email && password) {
      const isAdminUser = email.toLowerCase() === ADMIN_EMAIL && password === ADMIN_PASSWORD;
      const mockUser: User = {
        id: isAdminUser ? "admin" : "1",
        name: isAdminUser ? "Administrador" : email.split("@")[0],
        email,
        isAdmin: isAdminUser,
      };
      setUser(mockUser);
      localStorage.setItem("aya-user", JSON.stringify(mockUser));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("aya-user");
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, isAdmin: user?.isAdmin || false, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth debe usarse dentro de un AuthProvider");
  }
  return context;
}
