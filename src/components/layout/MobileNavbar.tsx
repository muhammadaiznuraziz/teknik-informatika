import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, Globe, Menu, X, ChevronDown } from "lucide-react";
import { TabType } from "../../types";
import { CardNavItem } from "./types";
import { gsap } from "gsap";

interface MobileNavbarProps {
  items: CardNavItem[];
  onNavClick: (tabId: TabType, sectionId?: string) => void;
  onOpenSearch: () => void;
}

export const MobileNavbar: React.FC<MobileNavbarProps> = ({ items, onNavClick, onOpenSearch }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "unset";
  }, [isOpen]);

  const handleItemClick = (tab: TabType, sectionId?: string) => {
    setIsOpen(false);
    onNavClick(tab, sectionId);
  };

  return (
    <>
      <div className={`fixed top-0 left-0 right-0 z-[99] w-full font-display transition-all duration-300 ${isScrolled ? "bg-background/70 backdrop-blur-2xl border-b border-border/50" : "bg-transparent"}`}>
        <div className="bg-primary/90 backdrop-blur-md text-white text-[11px] px-4 py-1.5 flex items-center justify-between font-semibold">
          <div className="flex items-center gap-2">
            <a href="https://umc.ac.id/" className="hover:underline">UMC</a>
            <span className="opacity-50">|</span>
            <a href="https://ft.umc.ac.id/" className="hover:underline">Fakultas Teknik</a>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={onOpenSearch} className="p-1 hover:bg-white/20 rounded cursor-pointer"><Search className="w-3.5 h-3.5" /></button>
          </div>
        </div>
        <div className="px-4 h-[64px] flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => handleItemClick("home")}>
            <img src="/images/logo.png" alt="Logo" className="h-8 w-auto" />
            <span className="font-bold text-foreground text-sm tracking-tight font-display">Informatika</span>
          </div>
          
          <div className="flex items-center gap-3">
             <a href="https://pmb.umc.ac.id/signup" className="bg-primary text-white text-xs font-bold px-4 py-2 rounded-full">Daftar</a>
             <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-foreground hover:bg-surface/50 backdrop-blur-sm rounded-xl transition cursor-pointer">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 top-[102px] z-[98] bg-background/80 backdrop-blur-2xl overflow-y-auto px-6 py-6 flex flex-col gap-6"
          >
            {items.map((cat, idx) => (
              <div key={idx} className="flex flex-col gap-2">
                <h3 className="text-xs font-extrabold uppercase text-primary tracking-wider font-display">{cat.label}</h3>
                <div className="flex flex-col gap-1 pl-2">
                  {cat.links.map((link, i) => (
                    <button key={i} onClick={() => handleItemClick(link.tab, link.sectionId)} className="text-left py-2 text-sm font-medium text-foreground hover:text-primary border-b border-surface flex items-center justify-between">
                      <span>{link.label}</span>
                      <span className="text-xs text-muted">→</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};