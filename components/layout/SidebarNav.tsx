"use client";

import { useState, useEffect } from "react";
import { Handshake, Database, Hammer, PaintBucket, DollarSign, Menu, X, Network, LayoutDashboard, Globe, Microscope, LogOut } from "lucide-react";
import clsx from "clsx";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useTheme } from "next-themes";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

interface SidebarNavProps {
  onLogout: () => void;
}

export default function SidebarNav({ onLogout }: SidebarNavProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { t, language, setLanguage, dir } = useLanguage();
  const pathname = usePathname();

  // useEffect only runs on the client, so now we can safely show the UI
  useEffect(() => {
    setMounted(true);
  }, []);

  const navItems = [
    { id: "/project-context", label: t('nav.projectContext'), icon: <Handshake className="w-4 h-4" /> },
    { id: "/master-data", label: t('nav.masterData'), icon: <Database className="w-4 h-4" /> },
    { id: "/planning", label: t('nav.planning'), icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: "/paste-phase", label: t('nav.pastePhase'), icon: <Hammer className="w-4 h-4" /> },
    { id: "/final-phase", label: t('nav.finalPhase'), icon: <PaintBucket className="w-4 h-4" /> },
    { id: "/quality", label: t('nav.quality'), icon: <Microscope className="w-4 h-4" /> },
    { id: "/traceability", label: t('nav.traceability'), icon: <Network className="w-4 h-4" /> },
    { id: "/costing", label: t('nav.costing'), icon: <DollarSign className="w-4 h-4" /> },
  ];

  return (
    <>
      {/* Mobile Top Bar */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 px-4 py-3 flex items-center justify-between">
        {/* Language Toggle - Mobile */}
        <button
          onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')}
          className="flex items-center gap-2 px-3 py-2 rounded-lg bg-industrial-600/20 text-industrial-300 hover:bg-industrial-600/30 transition-all font-bold text-sm"
        >
          <Globe className="w-4 h-4" />
          <span>{language === 'ar' ? "EN" : "عربي"}</span>
        </button>

        {/* App Title - Mobile */}
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 relative shrink-0 rounded-lg overflow-hidden">
            <Image src="/images/elblasy.png" alt="elblasy.app" fill className="object-contain p-0.5" />
          </div>
          <span className="text-white font-bold text-sm">Odoo 18</span>
        </Link>

        {/* Menu Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 bg-slate-800 text-white rounded-lg"
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Sidebar Container */}
      <aside className={clsx(
        "fixed h-screen bg-slate-900 border-slate-800 shadow-2xl lg:shadow-none z-40 transition-all duration-300 overflow-y-auto flex flex-col group",
        "w-72 lg:w-20 lg:hover:w-72",
        "top-14 lg:top-0", // Start below mobile header
        dir === 'rtl' ? 'right-0 border-l' : 'left-0 border-r',
        isOpen ? "translate-x-0" : (dir === 'rtl' ? "translate-x-full lg:translate-x-0" : "-translate-x-full lg:translate-x-0")
      )}>
        <div className="p-4 lg:p-4 group-hover:p-8 transition-all pt-6 lg:pt-4">
          <Link href="/" className="flex items-center gap-3 mb-8 overflow-hidden whitespace-nowrap cursor-pointer hover:opacity-80 transition-opacity">
            <div className="w-10 h-10 relative shrink-0 rounded-xl overflow-hidden">
              <Image src="/images/elblasy.png" alt="elblasy.app" fill className="object-contain p-1" />
            </div>
            <div className="opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300">
              <h1 className="text-xl font-bold text-white">{t('app.title')}</h1>
              <p className="text-xs text-slate-400 font-medium truncate">{t('app.subtitle')}</p>
            </div>
          </Link>

          <nav className="space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.id}
                href={item.id}
                className={clsx(
                  "w-full flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-bold transition-all overflow-hidden whitespace-nowrap",
                  pathname === item.id
                    ? "bg-industrial-50 dark:bg-industrial-900/30 text-industrial-700 dark:text-industrial-300 border border-industrial-100 dark:border-industrial-800"
                    : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white"
                )}
                onClick={() => setIsOpen(false)}
              >
                <div className="shrink-0">{item.icon}</div>
                <span className="opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300 delay-75">
                  {item.label}
                </span>
              </Link>
            ))}
          </nav>

          {/* Logout Button - Visible on mobile */}
          <button
            onClick={onLogout}
            className="lg:hidden w-full mt-6 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-red-600/20 text-red-400 hover:bg-red-600/30 transition-all font-bold text-sm border border-red-600/30"
          >
            <LogOut className="w-5 h-5" />
            <span>{language === 'ar' ? "خروج" : "Logout"}</span>
          </button>
        </div>

        {/* Controls - Desktop Only */}
        <div className="hidden lg:block p-4 group-hover:p-6 mt-auto border-t border-slate-800 overflow-hidden">
          <div className="flex flex-col items-center gap-3">
            {/* Language Toggle */}
            <button
              onClick={() => setLanguage(language === 'ar' ? 'en' : 'ar')}
              className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-industrial-600/20 text-industrial-300 hover:bg-industrial-600/30 hover:text-industrial-200 transition-all duration-300 font-bold text-sm border border-industrial-600/30"
              title={language === 'ar' ? "English" : "عربي"}
            >
              <Globe className="w-5 h-5" />
              <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {language === 'ar' ? "English" : "العربية"}
              </span>
            </button>

            {/* Logout Button */}
            <button
              onClick={onLogout}
              className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-red-600/20 text-red-400 hover:bg-red-600/30 hover:text-red-300 transition-all duration-300 font-bold text-sm border border-red-600/30"
              title="Logout"
            >
              <LogOut className="w-5 h-5" />
              <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {language === 'ar' ? "خروج" : "Logout"}
              </span>
            </button>
          </div>
        </div>
      </aside>

      {/* Overlay to close sidebar on mobile */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-30"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
