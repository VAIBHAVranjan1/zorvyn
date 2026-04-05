"use client";
import { useAuth } from "@/context/AuthContext";
import { Shield, Eye } from "lucide-react";

export default function RoleSwitcher() {
  const { userType, changeUserType } = useAuth();
  const isAdmin = userType === "admin";

  return (
    <button
      onClick={changeUserType}
      title={`Switch to ${isAdmin ? "Viewer" : "Admin"}`}
      className={`
        flex items-center gap-2 px-3 py-1.5 rounded-lg
        text-xs font-medium border transition-all duration-200
        ${
          isAdmin
            ? "bg-violet-500/10 border-violet-500/20 text-violet-400 hover:bg-violet-500/20"
            : "bg-white/[0.04] border-white/10 text-white/50 hover:text-white/80 hover:bg-white/[0.07]"
        }
      `}
    >
      {isAdmin ? (
        <Shield size={13} strokeWidth={2} />
      ) : (
        <Eye size={13} strokeWidth={2} />
      )}
      {isAdmin ? "Admin" : "Viewer"}
    </button>
  );
}