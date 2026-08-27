"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, ChevronDown } from "lucide-react";

export type TabType =
  | "home"
  | "profil"
  | "akademik"
  | "kemahasiswaan"
  | "kontak"
  | string;

export interface NavLinkItem {
  label: string;
  tab: TabType;
  sectionId?: string;
}

export interface CardNavItem {
  label: string;
  links: NavLinkItem[];
}

interface DesktopNavbarProps {
  items: CardNavItem[];
  onNavClick: (tabId: TabType, sectionId?: string) => void;
  onOpenSearch: () => void;
}

export const DesktopNavbar: React.FC<DesktopNavbarProps> = ({
  items,
  onNavClick,
  onOpenSearch,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = useCallback(
    (tab: TabType, sectionId?: string) => {
      setActiveDropdown(null);
      onNavClick(tab, sectionId);
    },
    [onNavClick],
  );

  return (
    <div
      className={`fixed top-0 left-0 right-0 z-[99] w-full font-display transition-all duration-300 ${
        isScrolled
          ? "bg-background/70 backdrop-blur-2xl border-b border-border/50"
          : "bg-transparent"
      }`}
    >
      {/* 1. TOP UTILITY BAR (Tier 1) */}
      <div className="bg-primary/90 text-white text-xs py-2 border-b border-primary/25">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-end items-center gap-3 md:gap-6 font-semibold">
          <nav className="flex items-center gap-3 md:gap-6 text-[11px] md:text-[12px] lg:text-[13px] font-display overflow-x-auto no-scrollbar whitespace-nowrap">
            <a
              href="https://umc.ac.id/"
              className="hover:underline opacity-90 hover:opacity-100 transition text-white"
            >
              Universitas Muhammadiyah Cirebon
            </a>
            <a
              href="https://ft.umc.ac.id/"
              className="hover:underline opacity-90 hover:opacity-100 transition text-white"
            >
              Fakultas Teknik
            </a>
            <a
              href="https://umcirebon.perpustakaan.co.id/view/home.ks"
              className="hover:underline opacity-90 hover:opacity-100 transition text-white"
            >
              Perpustakaan Digital
            </a>
            <a
              href="https://simaku.umc.ac.id/"
              className="hover:underline opacity-90 hover:opacity-100 transition text-white"
            >
              Simaku
            </a>
          </nav>

          <div className="flex items-center gap-3 border-l border-white/30 pl-3 md:pl-6 shrink-0">
            <button
              onClick={onOpenSearch}
              className="p-1.5 rounded-full hover:bg-white/20 transition cursor-pointer"
              aria-label="Cari"
            >
              <Search className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* 2. PRIMARY NAVIGATION BAR WITH DROPDOWN (Tier 2) */}
      <nav
        className={`w-full h-[72px] md:h-[80px] lg:h-[89px] border-b transition-colors duration-300 ${
          isScrolled
            ? "bg-background border-border shadow-sm"
            : "bg-background/95 border-slate-100 backdrop-blur-md"
        }`}
      >
        <div className="w-full max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo & Identity */}
          <div
            className="flex items-center gap-2.5 md:gap-4 cursor-pointer select-none shrink-0"
            onClick={() => handleLinkClick("home")}
          >
            <img
              src="/images/logo.png"
              alt="Logo Universitas"
              className="h-10 md:h-12 lg:h-15 w-auto object-contain"
              onError={(e) => {
                (e.target as HTMLElement).style.display = "none";
              }}
            />
            <div className="h-6 md:h-8 w-[3px] md:w-[5px] bg-black"></div>
            <h1 className="w-auto font-extrabold text-foreground text-xs md:text-sm lg:text-base tracking-tight font-display leading-tight">
              Teknik Informatika
            </h1>
          </div>

          {/* Center Navigation Links (Diaktifkan mulai breakpoint md/iPad) */}
          <ul className="hidden md:flex items-center gap-0.5 lg:gap-1 h-full">
            {items.map((item, idx) => (
              <li
                key={`${item.label}-${idx}`}
                className="relative h-full flex items-center"
                onMouseEnter={() => setActiveDropdown(idx)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button
                  className={`flex items-center gap-1 md:gap-1.5 px-2.5 md:px-3 lg:px-4 py-2 rounded-lg text-xs md:text-sm font-bold transition-colors cursor-pointer font-display whitespace-nowrap ${
                    activeDropdown === idx
                      ? "text-amber-600 bg-amber-50/60"
                      : "text-slate-800 hover:text-amber-600 hover:bg-surface"
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 md:w-4 md:h-4 transition-transform duration-200 ${
                      activeDropdown === idx
                        ? "rotate-180 text-amber-600"
                        : "text-slate-400"
                    }`}
                  />
                </button>

                {/* Dropdown Flyout Panel */}
                <AnimatePresence>
                  {activeDropdown === idx && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 4, scale: 0.98 }}
                      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute top-[calc(100%-4px)] left-0 w-56 lg:w-64 pt-2 z-50"
                    >
                      <div className="bg-background rounded-2xl shadow-xl border border-slate-100 p-2 overflow-hidden ring-1 ring-slate-900/5">
                        {item.links?.map((lnk, i) => (
                          <button
                            key={`${lnk.label}-${i}`}
                            onClick={() =>
                              handleLinkClick(lnk.tab, lnk.sectionId)
                            }
                            className="w-full text-left px-3.5 lg:px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-700 hover:text-amber-600 hover:bg-amber-50/85 transition-colors flex items-center justify-between group cursor-pointer font-display"
                          >
                            <span>{lnk.label}</span>
                            <span className="opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all text-amber-600">
                              →
                            </span>
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            ))}

            {/* Tombol Daftar */}
            <li>
              <a
                href="https://pmb.umc.ac.id/signup"
                className="ml-2 lg:ml-4 bg-primary text-white font-bold rounded-full px-4 lg:px-5 py-1.5 md:py-2 text-xs md:text-sm hover:bg-primary-light transition-all duration-300 inline-block whitespace-nowrap"
              >
                Daftar
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </div>
  );
};
