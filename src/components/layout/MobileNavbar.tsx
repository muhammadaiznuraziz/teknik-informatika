"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, Menu, X, ChevronRight } from "lucide-react";
import { TabType } from "../../types";
import { CardNavItem } from "./types";
import { useLanguage } from "../../context/LanguageContext";

interface MobileNavbarProps {
  items: CardNavItem[];
  onNavClick: (tabId: TabType, sectionId?: string) => void;
  onOpenSearch: () => void;
}

export const MobileNavbar: React.FC<MobileNavbarProps> = ({
  items,
  onNavClick,
  onOpenSearch,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 5);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const handleItemClick = (tab: TabType, sectionId?: string) => {
    setIsOpen(false);
    onNavClick(tab, sectionId);
  };

  return (
    <div className="md:hidden">
      {/* Header Fixed Mobile */}
      <header
        className={`fixed top-0 left-0 right-0 z-[99] w-full font-display transition-colors duration-200 ${
          isScrolled
            ? "bg-background/90 backdrop-blur-md shadow-xs border-b border-border/40"
            : "bg-background/80 backdrop-blur-sm border-b border-border/20"
        }`}
      >
        {/* Top Mini Bar (~29px) */}
        <div className="bg-primary text-white text-[11px] px-4 py-1.5 flex items-center justify-between font-semibold">
          <div className="flex items-center gap-2 font-display overflow-x-auto no-scrollbar whitespace-nowrap">
            <a href="https://umc.ac.id/" className="hover:underline opacity-90">
              UMC
            </a>
            <span className="opacity-50">|</span>
            <a
              href="https://ft.umc.ac.id/"
              className="hover:underline opacity-90"
            >
              {t("navbar.faculty")}
            </a>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              onClick={() => setLanguage("id")}
              className={`px-1.5 py-0.5 rounded text-[10px] font-bold transition-all cursor-pointer ${
                language === "id"
                  ? "bg-white text-primary shadow-2xs"
                  : "text-white/80 hover:text-white"
              }`}
            >
              🇮🇩 ID
            </button>
            <span className="opacity-40 text-[10px]">|</span>
            <button
              onClick={() => setLanguage("en")}
              className={`px-1.5 py-0.5 rounded text-[10px] font-bold transition-all cursor-pointer ${
                language === "en"
                  ? "bg-white text-primary shadow-2xs"
                  : "text-white/80 hover:text-white"
              }`}
            >
              🇬🇧 EN
            </button>
          </div>
        </div>

        {/* Main Nav Bar (64px) */}
        <div className="px-4 h-[64px] flex items-center justify-between">
          <div
            className="flex items-center cursor-pointer overflow-hidden"
            onClick={() => handleItemClick("home")}
          >
            <img
              src="/images/logo-header-TI-UMC-final.svg"
              alt="Logo Teknik Informatika UMC"
              className="h-10 sm:h-11 w-auto max-h-[48px] object-contain flex-shrink-0"
              onError={(e) => {
                (e.target as HTMLElement).style.display = "none";
              }}
            />
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <button
              onClick={onOpenSearch}
              className="p-2 text-foreground hover:bg-surface rounded-xl transition cursor-pointer border border-transparent hover:border-border/40"
              aria-label="Open Search"
            >
              <Search className="w-4 h-4" />
            </button>
            <a
              href="https://pmb.umc.ac.id/signup"
              className="bg-primary text-white text-xs font-bold px-3 py-1.5 rounded-full hover:bg-primary-light transition-colors"
            >
              {t("navbar.register")}
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-1.5 text-foreground hover:bg-surface rounded-xl transition cursor-pointer"
              aria-label="Toggle Menu"
            >
              {isOpen ? (
                <X className="w-5 h-5 text-foreground" />
              ) : (
                <Menu className="w-5 h-5 text-foreground" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Spacer Element untuk mendorong Konten di Bawah Header agar tidak tertutup */}
      <div className="h-[93px] w-full" aria-hidden="true" />

      {/* Overlay Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 top-[93px] h-[calc(100dvh-93px)] z-[98] bg-background/98 backdrop-blur-2xl flex flex-col justify-between overflow-y-auto px-4 py-6 font-display border-t border-border/40 shadow-2xl"
          >
            <div className="flex flex-col gap-5">
              {items.map((cat, idx) => (
                <div
                  key={idx}
                  className="bg-surface/60 border border-primary/20 rounded-2xl p-3.5 shadow-2xs"
                >
                  <div className="flex items-center gap-2 mb-2 px-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <h3 className="text-[11px] font-extrabold uppercase text-primary tracking-widest">
                      {cat.label}
                    </h3>
                  </div>

                  <div className="flex flex-col gap-1">
                    {cat.links.map((link, i) => (
                      <button
                        key={i}
                        onClick={() =>
                          handleItemClick(link.tab, link.sectionId)
                        }
                        className="w-full text-left px-3 py-3 rounded-xl text-sm font-semibold text-foreground hover:text-primary hover:bg-background/80 active:bg-background flex items-center justify-between transition-all cursor-pointer group"
                      >
                        <span className="group-hover:translate-x-0.5 transition-transform">
                          {link.label}
                        </span>
                        <div className="w-6 h-6 rounded-lg bg-background/60 border border-border/40 flex items-center justify-center text-muted group-hover:text-primary group-hover:border-primary/30 transition-colors">
                          <ChevronRight className="w-3.5 h-3.5" />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-5 border-t border-border/60 flex flex-col gap-4">
              {/* Language Selector */}
              <div className="bg-surface/80 border border-primary/20 rounded-xl p-3 flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-primary px-1">
                  {language === "id" ? "Pilih Bahasa" : "Choose Language"}
                </span>
                <div className="flex gap-2">
                  <button
                    onClick={() => setLanguage("id")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                      language === "id"
                        ? "bg-primary text-white shadow-xs"
                        : "bg-background text-muted hover:text-foreground border border-border"
                    }`}
                  >
                    <span>🇮🇩</span>
                    <span>ID</span>
                  </button>
                  <button
                    onClick={() => setLanguage("en")}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                      language === "en"
                        ? "bg-primary text-white shadow-xs"
                        : "bg-background text-muted hover:text-foreground border border-border"
                    }`}
                  >
                    <span>🇬🇧</span>
                    <span>EN</span>
                  </button>
                </div>
              </div>

              {/* Portal Akademik Links (Dibersihkan dari Class Invalid) */}
              <div className="bg-surface/80 border border-primary/20 rounded-xl p-3">
                <p className="text-[10px] font-bold uppercase tracking-wider text-primary mb-2 px-1">
                  {t("navbar.portalLinks")}
                </p>
                <nav className="grid grid-cols-2 gap-2 text-xs font-semibold font-display">
                  <a
                    href="https://umc.ac.id/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-background border border-border/60 text-foreground hover:border-primary hover:text-primary transition-colors flex items-center justify-between"
                  >
                    <span className="truncate">{t("navbar.umcMain")}</span>
                    <span className="text-[10px] text-muted">↗</span>
                  </a>
                  <a
                    href="https://ft.umc.ac.id/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-background border border-border/60 text-foreground hover:border-primary hover:text-primary transition-colors flex items-center justify-between"
                  >
                    <span className="truncate">{t("navbar.faculty")}</span>
                    <span className="text-[10px] text-muted">↗</span>
                  </a>
                  <a
                    href="https://umcirebon.perpustakaan.co.id/view/home.ks"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-background border border-border/60 text-foreground hover:border-primary hover:text-primary transition-colors flex items-center justify-between"
                  >
                    <span className="truncate">{t("navbar.library")}</span>
                    <span className="text-[10px] text-muted">↗</span>
                  </a>
                  <a
                    href="https://simaku.umc.ac.id/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-background border border-border/60 text-foreground hover:border-primary hover:text-primary transition-colors flex items-center justify-between"
                  >
                    <span className="truncate">{t("navbar.simaku")}</span>
                    <span className="text-[10px] text-muted">↗</span>
                  </a>
                  <a
                    href="https://sso.umc.ac.id/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-xl bg-background border border-border/60 text-foreground hover:border-primary hover:text-primary transition-colors flex items-center justify-between"
                  >
                    <span className="truncate">{t("navbar.loginSso")}</span>
                    <span className="text-[10px] text-muted">↗</span>
                  </a>
                </nav>
              </div>

              <p className="text-[11px] text-center text-muted font-medium pt-1">
                {t("navbar.prodiFooter")}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MobileNavbar;
