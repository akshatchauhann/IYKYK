import { API_BASE_URL } from "../config/api";
import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  // ✅ Check if user is logged in on app load
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await fetch(
          `${API_BASE_URL}/users/me`,
          {
            credentials: "include", // 👈 This sends HTTP-only cookie
          }
        );

        if (!res.ok) throw new Error("Not authenticated");

        const data = await res.json();
        setUser(data.user);
      } catch (err) {
        setUser(null); // Not logged in
      } finally {
        setAuthLoading(false);
      }
    };

    checkAuth();
  }, []);

  const login = async () => {
    try {
      const res = await fetch(
        `${API_BASE_URL}/users/me`,
        {
          credentials: "include",
        }
      );
      if (!res.ok) throw new Error("Failed to fetch user");

      const data = await res.json();
      setUser(data.user);
    } catch (err) {
      setUser(null);
      console.error("Login failed while fetching user:", err.message);
    }
  };

  const logout = async () => {
    try {
      await fetch(
        `${API_BASE_URL}/users/logout`,
        {
          method: "POST",
          credentials: "include",
        }
      );
      setUser(null);
    } catch {
      console.log("Could not fetch the logout api");
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoggedIn: !!user,
        authLoading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
