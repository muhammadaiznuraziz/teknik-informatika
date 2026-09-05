"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, X, ArrowRight, Sparkles } from "lucide-react";
import { TabType } from "../../types";
import { DOSEN_DATA } from "../../data/dosen.data";
import { DesktopNavbar } from "./DesktopNavbar";
import { MobileNavbar } from "./MobileNavbar";
import { CardNavItem } from "./types";
import { useLanguage } from "../../context/LanguageContext";

interface NavbarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ setActiveTab }) => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { t } = useLanguage();

  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchModalRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const handleOpenSearch = useCallback(() => {
    previousFocusRef.current = document.activeElement as HTMLElement;
    setSearchOpen(true);
  }, []);

  // Lock body scroll and handle focus trap / focus restoration
  useEffect(() => {
    if (searchOpen) {
      document.body.style.overflow = "hidden";
      const timer = setTimeout(() => {
        searchInputRef.current?.focus();
      }, 50);
      return () => clearTimeout(timer);
    } else {
      document.body.style.overflow = "unset";
      if (
        previousFocusRef.current &&
        typeof previousFocusRef.current.focus === "function"
      ) {
        previousFocusRef.current.focus();
      }
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [searchOpen]);

  // Handle keyboard shortcut (ESC to close search & TAB focus trap)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!searchOpen) return;

      if (e.key === "Escape") {
        setSearchOpen(false);
        return;
      }

      if (e.key === "Tab" && searchModalRef.current) {
        const focusables = Array.from(
          searchModalRef.current.querySelectorAll<HTMLElement>(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
          ),
        ).filter((el) => !el.hasAttribute("disabled") && el.tabIndex !== -1);

        if (focusables.length === 0) return;

        const firstEl = focusables[0];
        const lastEl = focusables[focusables.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === firstEl) {
            e.preventDefault();
            lastEl.focus();
          }
        } else {
          if (document.activeElement === lastEl) {
            e.preventDefault();
            firstEl.focus();
          }
        }
      }
    };

    if (searchOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [searchOpen]);

  const handleNavClick = (tabId: TabType, sectionId?: string) => {
    setActiveTab(tabId);
    setSearchOpen(false);
    setSearchQuery("");

    if (sectionId) {
      // Delay execution slightly to ensure DOM tab state update complete
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }, 50);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const navItems: CardNavItem[] = [
    {
      label: t("navbar.profileAcademic"),
      links: [
        {
          label: t("navbar.aboutProdi"),
          tab: "profil",
          sectionId: "about-prodi",
        },
        { label: t("navbar.visiMisi"), tab: "profil", sectionId: "visimisi" },
        { label: t("navbar.akreditasi"), tab: "profil", sectionId: "akreditasi" },
        { label: t("navbar.fasilitas"), tab: "profil", sectionId: "fasilitas" },
        { label: t("navbar.dosenDirectory"), tab: "profil", sectionId: "dosen" },
      ],
    },
    {
      label: t("navbar.studentAffairs"),
      links: [
        { label: t("navbar.projectShowcase"), tab: "mahasiswa", sectionId: "showcase" },
        {
          label: t("navbar.studentPrestasi"),
          tab: "mahasiswa",
          sectionId: "prestasi",
        },
        { label: t("navbar.photoGallery"), tab: "mahasiswa", sectionId: "gallery" },
        { label: t("navbar.mbkmProgram"), tab: "mahasiswa", sectionId: "mbkm" },
      ],
    },
  ];

  const searchDatabase = [
    ...navItems.flatMap((cat) =>
      cat.links.map((link) => ({
        title: link.label,
        category: cat.label,
        tab: link.tab,
        sectionId: link.sectionId!,
      })),
    ),
    ...DOSEN_DATA.map((d) => ({
      title: `${d.name} (${d.title})`,
      category: "Direktori Dosen",
      tab: "profil" as TabType,
      sectionId: "dosen",
    })),
  ];

  const searchResults =
    searchQuery.trim() === ""
      ? []
      : searchDatabase.filter((item) =>
          item.title.toLowerCase().includes(searchQuery.toLowerCase()),
        );

  return (
    <header className="font-display">
      {/* Mobile Navbar (Hanya Aktif di < 768px / Below md) */}
      <div className="block md:hidden">
        <MobileNavbar
          items={navItems}
          onNavClick={handleNavClick}
          onOpenSearch={handleOpenSearch}
        />
      </div>

      {/* Desktop & Tablet Navbar (Aktif di >= 768px / md & Up) */}
      <div className="hidden md:block">
        <DesktopNavbar
          items={navItems}
          onNavClick={handleNavClick}
          onOpenSearch={handleOpenSearch}
        />
      </div>

      {/* Global Search Modal */}
      <AnimatePresence>
        {searchOpen && (
          <div
            className="fixed inset-0 z-[100] flex items-start justify-center pt-20 md:pt-28 px-4 bg-background/80 backdrop-blur-xl"
            onClick={() => setSearchOpen(false)}
          >
            <motion.div
              ref={searchModalRef}
              role="dialog"
              aria-modal="true"
              aria-label={t("navbar.searchPlaceholder")}
              initial={{ opacity: 0, scale: 0.96, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -10 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="bg-card w-full max-w-2xl rounded-3xl p-5 shadow-2xl border border-border/80 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Search Input Bar */}
              <div className="flex items-center space-x-3 border-b border-border/60 pb-4">
                <div className="p-2.5 bg-primary/10 rounded-xl text-primary">
                  <Search className="w-5 h-5" />
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t("navbar.searchPlaceholder")}
                  className="flex-1 text-base bg-transparent outline-none text-foreground placeholder:text-muted/60 font-medium"
                  autoFocus
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="text-xs font-semibold px-2.5 py-1 bg-surface rounded-lg text-muted hover:text-foreground transition cursor-pointer"
                  >
                    {t("navbar.searchClear")}
                  </button>
                )}
                <button
                  onClick={() => setSearchOpen(false)}
                  className="p-2 rounded-xl bg-surface/60 hover:bg-surface text-muted hover:text-foreground transition cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Search Suggestions / Results Content */}
              <div className="mt-4 max-h-[380px] overflow-y-auto pr-1 space-y-1.5 custom-scrollbar">
                {searchQuery.trim() === "" ? (
                  <div className="py-10 text-center flex flex-col items-center justify-center gap-2">
                    <div className="w-10 h-10 rounded-full bg-surface flex items-center justify-center text-muted">
                      <Sparkles className="w-5 h-5 text-primary" />
                    </div>
                    <p className="text-sm font-semibold text-foreground">
                      {t("navbar.searchStart")}
                    </p>
                    <p className="text-xs text-muted max-w-xs">
                      {t("navbar.searchStartSub")}
                    </p>
                  </div>
                ) : searchResults.length > 0 ? (
                  searchResults.map((res, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleNavClick(res.tab, res.sectionId)}
                      className="w-full text-left p-3.5 rounded-2xl hover:bg-surface/80 border border-transparent hover:border-border/40 transition flex items-center justify-between group cursor-pointer"
                    >
                      <div className="flex flex-col gap-0.5">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-primary">
                          {res.category}
                        </span>
                        <p className="text-sm font-bold text-foreground group-hover:text-primary transition-colors">
                          {res.title}
                        </p>
                      </div>
                      <div className="w-8 h-8 rounded-xl bg-surface flex items-center justify-center text-muted group-hover:bg-primary group-hover:text-white transition-all">
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </button>
                  ))
                ) : (
                  <div className="py-12 text-center flex flex-col items-center justify-center gap-1">
                    <p className="text-sm font-bold text-foreground">
                      {t("navbar.searchNoResults")} "{searchQuery}"
                    </p>
                    <p className="text-xs text-muted">
                      {t("navbar.searchNoResultsSub")}
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </header>
  );
};
