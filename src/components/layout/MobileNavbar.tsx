"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, Menu, X, ChevronRight } from "lucide-react";
import { TabType } from "../../types";
import { CardNavItem } from "./types";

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
      <header
        className={`fixed top-0 left-0 right-0 z-[99] w-full font-display transition-colors duration-200 ${
          isScrolled
            ? "bg-background/90 backdrop-blur-md shadow-sm border-b border-border/40"
            : "bg-background/80 backdrop-blur-sm border-b border-border/20"
        }`}
      >
        {/* Top Mini Bar */}
        <div className="bg-primary text-white text-[11px] px-4 py-1.5 flex items-center justify-between font-semibold">
          <div className="flex items-center gap-2 font-display">
            <a href="https://umc.ac.id/" className="hover:underline opacity-90">
              UMC
            </a>
            <span className="opacity-50">|</span>
            <a
              href="https://ft.umc.ac.id/"
              className="hover:underline opacity-90"
            >
              Fakultas Teknik
            </a>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={onOpenSearch}
              className="p-1 hover:bg-white/20 rounded cursor-pointer transition-colors"
              aria-label="Open Search"
            >
              <Search className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Main Nav Bar */}
        <div className="px-4 h-[64px] flex items-center justify-between">
          <div
            className="flex items-center gap-2.5 cursor-pointer overflow-hidden"
            onClick={() => handleItemClick("home")}
          >
            <img
              src="/images/logo.png"
              alt="Logo"
              className="h-8 w-auto flex-shrink-0"
            />
            <div className="h-7 w-[2px] bg-foreground flex-shrink-0"></div>
            <h1 className="font-extrabold text-foreground text-xs sm:text-sm tracking-tight leading-tight truncate font-display">
              Teknik Informatika
            </h1>
          </div>

          <div className="flex items-center gap-2.5 flex-shrink-0">
            <a
              href="https://pmb.umc.ac.id/signup"
              className="bg-primary text-white text-xs font-bold px-3.5 py-1.5 rounded-full hover:bg-primary-light transition-colors"
            >
              Daftar
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-foreground hover:bg-surface rounded-xl transition cursor-pointer"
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

      {/* Overlay Menu Drawer PRO Level */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 top-[93px] h-[calc(100dvh-93px)] z-[98] bg-background/98 backdrop-blur-2xl flex flex-col justify-between overflow-y-auto px-4 py-6 font-display border-t border-border/40 shadow-2xl"
          >
            {/* Category Groups as Modern Cards */}
            <div className="flex flex-col gap-5">
              {items.map((cat, idx) => (
                <div
                  key={idx}
                  className="bg-surface/60 border border-border/60 rounded-2xl p-3.5 shadow-2xs"
                >
                  {/* Category Header */}
                  <div className="flex items-center gap-2 mb-2 px-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <h3 className="text-[11px] font-extrabold uppercase text-primary tracking-widest">
                      {cat.label}
                    </h3>
                  </div>

                  {/* Link List */}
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

            {/* Drawer Bottom CTA & Portal Links Section */}
            <div className="mt-8 pt-5 border-t border-border/60 flex flex-col gap-4">
              {/* Main CTA Button */}
              <a
                href="https://pmb.umc.ac.id/signup"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 rounded-xl bg-primary text-white font-extrabold text-sm text-center shadow-lg shadow-primary/20 hover:bg-primary-light active:scale-[0.98] transition-all flex items-center justify-center gap-2"
              >
                <span>Daftar Mahasiswa Baru</span>
                <span className="text-xs">→</span>
              </a>

              {/* Portal Akademik Quick Links */}
              <div className="bg-surface/80 border border-border/60 rounded-xl p-3">
                <p className="text-[10px] font-bold uppercase tracking-wider text-muted mb-2 px-1">
                  Portal Kampus & Layanan
                </p>
                <nav className="grid grid-cols-2 gap-2 text-xs font-semibold font-display">
                  <a
                    href="https://umc.ac.id/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-background border border-border/40 text-foreground hover:text-primary hover:border-primary/30 transition-colors flex items-center justify-between"
                  >
                    <span className="truncate">UMC Utama</span>
                    <span className="text-[10px] text-muted">↗</span>
                  </a>
                  <a
                    href="https://ft.umc.ac.id/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-background border border-border/40 text-foreground hover:text-primary hover:border-primary/30 transition-colors flex items-center justify-between"
                  >
                    <span className="truncate">Fakultas Teknik</span>
                    <span className="text-[10px] text-muted">↗</span>
                  </a>
                  <a
                    href="https://umcirebon.perpustakaan.co.id/view/home.ks"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-background border border-border/40 text-foreground hover:text-primary hover:border-primary/30 transition-colors flex items-center justify-between"
                  >
                    <span className="truncate">Perpustakaan</span>
                    <span className="text-[10px] text-muted">↗</span>
                  </a>
                  <a
                    href="https://simaku.umc.ac.id/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-background border border-border/40 text-foreground hover:text-primary hover:border-primary/30 transition-colors flex items-center justify-between"
                  >
                    <span className="truncate">SIMAKU</span>
                    <span className="text-[10px] text-muted">↗</span>
                  </a>
                </nav>
              </div>

              <p className="text-[11px] text-center text-muted font-medium pt-1">
                Program Studi S1 Teknik Informatika UM Cirebon
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MobileNavbar;
