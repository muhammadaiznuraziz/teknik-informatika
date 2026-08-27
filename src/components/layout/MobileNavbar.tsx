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

      {/* Overlay Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed inset-0 top-[93px] z-[98] bg-background/98 backdrop-blur-2xl overflow-y-auto px-5 py-6 flex flex-col gap-6"
          >
            {items.map((cat, idx) => (
              <div key={idx} className="flex flex-col gap-1.5">
                <h3 className="text-[11px] font-extrabold uppercase text-primary tracking-wider font-display px-2">
                  {cat.label}
                </h3>
                <div className="flex flex-col gap-0.5">
                  {cat.links.map((link, i) => (
                    <button
                      key={i}
                      onClick={() => handleItemClick(link.tab, link.sectionId)}
                      className="text-left px-3 py-2.5 rounded-xl text-sm font-medium text-foreground hover:text-primary hover:bg-surface flex items-center justify-between transition-all cursor-pointer font-display"
                    >
                      <span>{link.label}</span>
                      <ChevronRight className="w-4 h-4 text-muted shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MobileNavbar;
