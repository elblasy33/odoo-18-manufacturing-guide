"use client";

import { useState, useEffect } from "react";
import SidebarNav from "./SidebarNav";
import LoginPage from "@/components/LoginPage";
import { useLanguage } from "@/components/providers/LanguageProvider";
import clsx from "clsx";

export default function MainLayout({ children }: { children: React.ReactNode }) {
  const { dir } = useLanguage();
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
    // Check if user is logged in on every render
    const authStatus = localStorage.getItem("odoo_mfg_auth");
    setIsAuthenticated(authStatus === "true");
  }, []);

  const handleLogin = () => {
    localStorage.setItem("odoo_mfg_auth", "true");
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem("odoo_mfg_auth");
    setIsAuthenticated(false);
  };

  // Show nothing while checking auth status
  if (isAuthenticated === null) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-industrial-500/30 border-t-industrial-500 rounded-full animate-spin"></div>
      </div>
    );
  }

  // Show login page if not authenticated - blocks ALL paths
  if (!isAuthenticated) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="flex min-h-screen bg-slate-900 transition-colors duration-300">
      <SidebarNav onLogout={handleLogout} />
      <main className={clsx(
        "flex-1 w-full transition-all duration-300",
        "pt-14 lg:pt-0",
        dir === 'rtl' ? 'lg:mr-20' : 'lg:ml-20'
      )}>
        {children}
      </main>
    </div>
  );
}
