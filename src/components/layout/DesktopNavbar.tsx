"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, ChevronDown, ChevronRight } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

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
  const { language, setLanguage, t } = useLanguage();
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);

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
      {/* 1. TOP UTILITY BAR (Tier 1 - Red Top Bar) */}
      <div className="bg-primary/90 text-white text-xs py-2 border-b border-primary/25">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center font-semibold">
          {/* Sisi Kiri: Menu Navigasi Utama Top Bar */}
          <nav className="flex items-center gap-3 md:gap-6 text-[11px] md:text-[12px] lg:text-[13px] font-display overflow-x-auto no-scrollbar whitespace-nowrap">
            <a
              href="https://umc.ac.id/"
              className="hover:underline opacity-90 hover:opacity-100 transition text-white"
            >
              {t("navbar.university")}
            </a>
            <a
              href="https://ft.umc.ac.id/"
              className="hover:underline opacity-90 hover:opacity-100 transition text-white"
            >
              {t("navbar.faculty")}
            </a>
            <a
              href="https://umcirebon.perpustakaan.co.id/view/home.ks"
              className="hover:underline opacity-90 hover:opacity-100 transition text-white"
            >
              {t("navbar.library")}
            </a>
            <a
              href="https://simaku.umc.ac.id/"
              className="hover:underline opacity-90 hover:opacity-100 transition text-white"
            >
              {t("navbar.simaku")}
            </a>
            <a
              href="https://sso.umc.ac.id/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline opacity-90 hover:opacity-100 transition text-white"
            >
              {t("navbar.loginSso")}
            </a>
          </nav>

          {/* Sisi Kanan: Pilihan Bahasa */}
          <div
            className="relative flex items-center shrink-0"
            onMouseEnter={() => setLangDropdownOpen(true)}
            onMouseLeave={() => setLangDropdownOpen(false)}
          >
            <button
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-bold transition-all cursor-pointer font-display whitespace-nowrap text-white hover:bg-white/15"
              aria-label="Pilih Bahasa / Change Language"
            >
              <span className="flex items-center gap-1.5">
                {language === "id" ? (
                  <>
                    <span className="text-base leading-none">🇮🇩</span>
                    <span>ID</span>
                  </>
                ) : (
                  <>
                    <span className="text-base leading-none">🇬🇧</span>
                    <span>EN</span>
                  </>
                )}
              </span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  langDropdownOpen ? "rotate-180" : "opacity-80"
                }`}
              />
            </button>

            <AnimatePresence>
              {langDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.97 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] as any }}
                  className="absolute top-full right-0 w-44 pt-2 z-50"
                >
                  <div className="bg-background text-foreground rounded-2xl shadow-2xl shadow-slate-900/10 border border-slate-100 p-2 space-y-1 overflow-hidden ring-1 ring-slate-900/5">
                    <button
                      onClick={() => {
                        setLanguage("id");
                        setLangDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold hover:text-primary hover:bg-primary/5 transition-all duration-200 flex items-center justify-between cursor-pointer font-display ${
                        language === "id"
                          ? "text-primary bg-primary/10"
                          : "text-slate-700"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span className="text-base leading-none">🇮🇩</span>
                        <span>🇮🇩 ID</span>
                      </span>
                      {language === "id" && (
                        <span className="text-primary text-xs font-bold">✓</span>
                      )}
                    </button>
                    <button
                      onClick={() => {
                        setLanguage("en");
                        setLangDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold hover:text-primary hover:bg-primary/5 transition-all duration-200 flex items-center justify-between cursor-pointer font-display ${
                        language === "en"
                          ? "text-primary bg-primary/10"
                          : "text-slate-700"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span className="text-base leading-none">🇬🇧</span>
                        <span>🇬🇧 EN</span>
                      </span>
                      {language === "en" && (
                        <span className="text-primary text-xs font-bold">✓</span>
                      )}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* 2. PRIMARY NAVIGATION BAR WITH DROPDOWN (Tier 2 - Bottom Navbar) */}
      <nav
        className={`w-full h-[72px] md:h-[80px] lg:h-[89px] border-b transition-colors duration-300 ${
          isScrolled
            ? "bg-background border-border shadow-sm"
            : "bg-background/95 border-slate-100 backdrop-blur-md"
        }`}
      >
        <div className="w-full max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo UMC di Kiri */}
          <div
            className="flex items-center cursor-pointer select-none shrink-0"
            onClick={() => handleLinkClick("home")}
          >
            <img
              src="/images/logo-header-TI-UMC-final.svg"
              alt="Logo Teknik Informatika UMC"
              className="h-12 md:h-14 lg:h-16 w-auto max-h-[64px] object-contain transition-all"
              onError={(e) => {
                (e.target as HTMLElement).style.display = "none";
              }}
            />
          </div>

          {/* Right Container: Menu Utama di Tengah/Kanan + Search & Tombol Daftar di Kanan */}
          <div className="hidden md:flex items-center gap-3 lg:gap-6 h-full">
            {/* Menu Utama Links */}
            <ul className="flex items-center gap-0.5 lg:gap-1 h-full">
              {items.map((item, idx) => (
                <li
                  key={`${item.label}-${idx}`}
                  className="relative h-full flex items-center"
                  onMouseEnter={() => setActiveDropdown(idx)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button
                    className={`flex items-center gap-1.5 px-3 lg:px-4 py-2 rounded-xl text-[16px] md:text-[20px] font-semibold transition-all duration-200 cursor-pointer font-display whitespace-nowrap ${
                      activeDropdown === idx
                        ? "text-primary bg-primary/10"
                        : "text-slate-800 hover:text-primary hover:bg-surface"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 md:w-4 md:h-4 transition-transform duration-200 ${
                        activeDropdown === idx
                          ? "rotate-180 text-primary"
                          : "text-slate-400"
                      }`}
                    />
                  </button>

                  {/* Dropdown Floating Card Flyout Panel */}
                  <AnimatePresence>
                    {activeDropdown === idx && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.97 }}
                        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] as any }}
                        className="absolute top-[calc(100%-2px)] left-0 w-64 lg:w-72 pt-2 z-50"
                      >
                        <div className="bg-background rounded-2xl shadow-2xl shadow-slate-900/10 border border-slate-100 p-2.5 space-y-1 overflow-hidden ring-1 ring-slate-900/5 backdrop-blur-xl">
                          {item.links?.map((lnk, i) => (
                            <button
                              key={`${lnk.label}-${i}`}
                              onClick={() =>
                                handleLinkClick(lnk.tab, lnk.sectionId)
                              }
                              className="w-full text-left px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold text-slate-700 hover:text-primary hover:bg-primary/5 transition-all duration-200 flex items-center justify-between group cursor-pointer font-display"
                            >
                              <span className="group-hover:translate-x-0.5 transition-transform duration-200">
                                {lnk.label}
                              </span>
                              <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-primary group-hover:translate-x-0.5 transition-all duration-200 shrink-0" />
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              ))}
            </ul>

            {/* Action Group: Search & Tombol Daftar */}
            <div className="flex items-center gap-2 md:gap-3 border-l border-slate-200/80 pl-3 md:pl-4">
              {/* Tombol Search */}
              <button
                onClick={onOpenSearch}
                className="p-2 rounded-full hover:bg-surface text-slate-700 hover:text-primary transition cursor-pointer border border-transparent hover:border-slate-200"
                aria-label="Cari"
              >
                <Search className="w-4 h-4 md:w-5 md:h-5" />
              </button>

              {/* Tombol Daftar */}
              <a
                href="https://pmb.umc.ac.id/signup"
                className="bg-primary text-white font-bold rounded-full px-4 lg:px-5 py-2 text-xs md:text-sm hover:bg-primary-light transition-all duration-300 inline-block whitespace-nowrap shadow-xs hover:shadow-md"
              >
                {t("navbar.register")}
              </a>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
};
