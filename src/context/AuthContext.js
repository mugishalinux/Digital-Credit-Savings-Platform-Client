import React, { createContext, useState, useEffect } from "react";
import {
  useSignIn,
  useSignOut,
  useAuthUser,
  useIsAuthenticated,
} from "react-auth-kit";

export const AuthContext = createContext();

export const AuthContextProvider = ({ children }) => {
  const signIn = useSignIn();
  const signOut = useSignOut();
  const authUser = useAuthUser();
  const isAuthenticated = useIsAuthenticated();

  const [user, setUser] = useState(null);

  useEffect(() => {
    if (isAuthenticated()) {
      setUser(authUser());
    } else {
      setUser(null);
    }
  }, [isAuthenticated, authUser]);

  const login = (token, userData) => {
    const success = signIn({
      token,
      expiresIn: 3600, // 1 hour
      tokenType: "Bearer",
      authState: userData,
    });
    if (success) setUser(userData);
  };

  const logout = () => {
    signOut();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
};
