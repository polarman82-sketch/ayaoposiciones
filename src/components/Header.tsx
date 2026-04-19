"use client";

import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { LogOut, GraduationCap, Shield } from "lucide-react";

export default function Header() {
  const { user, isAdmin, logout } = useAuth();

  return (
    <header className="sticky top-0 bg-white/80 backdrop-blur-lg border-b border-slate-100 z-40 safe-top">
      <div className="max-w-lg mx-auto flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center">
            <GraduationCap size={20} className="text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-slate-900 leading-tight">
              AYA Oposiciones
            </h1>
          </div>
        </div>

        {user && (
          <div className="flex items-center gap-3">
            {isAdmin && (
              <Link
                href="/admin"
                className="w-9 h-9 flex items-center justify-center rounded-xl bg-primary-50 text-primary-600 hover:bg-primary-100 transition-colors"
                title="Panel de administración"
              >
                <Shield size={18} />
              </Link>
            )}
            <span className="text-sm text-slate-500 hidden sm:block">
              {user.name}
            </span>
            <button
              onClick={logout}
              className="w-9 h-9 flex items-center justify-center rounded-xl bg-slate-100 text-slate-500 hover:bg-red-50 hover:text-red-500 transition-colors"
              title="Cerrar sesión"
            >
              <LogOut size={18} />
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
