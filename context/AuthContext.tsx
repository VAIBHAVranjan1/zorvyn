"use client"
import { createContext, useState, ReactNode, useContext } from "react";
import { AuthContextType } from "@/types";
const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};


const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [userType, setUserType] = useState<"admin" | 'viewer'>("viewer");

    const changeUserType = () => {
        setUserType(prev => (prev === "admin" ? "viewer" : "admin"));
    }

    return (
    <AuthContext.Provider value={{userType, changeUserType}}>
        {children}
    </AuthContext.Provider>)
}

export default AuthProvider;
