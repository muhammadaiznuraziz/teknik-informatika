import React, { useState, useRef, useLayoutEffect, useEffect } from "react";
import { gsap } from "gsap";
import { GoArrowUpRight } from "react-icons/go";
import { motion, AnimatePresence } from "motion/react";
import { Search, X } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import { TabType } from "../../types";
import { DOSEN_DATA } from "../../data/dosen.data";

// ==========================================
// 1. TYPES & INTERFACES
// ==========================================
export type CardNavLink = {
  label: string;
  tab: TabType;
  sectionId?: string;
  ariaLabel?: string;
};

export type CardNavItem = {
  label: string;
  cardClassName: string;
  links: CardNavLink[];
};

interface NavbarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
}

interface CardNavInternalProps {
  items: CardNavItem[];
  baseColorClass: string;
  buttonBgColorClass: string;
  buttonTextColorClass: string;
  onNavClick: (tabId: TabType, sectionId?: string) => void;
  onOpenSearch: () => void;
  onToggleTheme: () => void;
  isDark: boolean;
}

// ==========================================
// 2. INTERNAL CARDNAV COMPONENT
// ==========================================
const CardNavInternal: React.FC<CardNavInternalProps> = ({
  items,
  baseColorClass,
  buttonBgColorClass,
  buttonTextColorClass,
  onNavClick,
  onOpenSearch,
  onToggleTheme,
  isDark,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const navRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useLayoutEffect(() => {
    const navEl = navRef.current;
    const contentEl = contentRef.current;
    if (!navEl || !contentEl) return;

    gsap.set(navEl, { height: 64 });
    gsap.set(cardsRef.current, { y: 15, autoAlpha: 0 });

    const tl = gsap.timeline({ paused: true });

    const getTargetHeight = () => {
      const isMobile = window.matchMedia("(max-width: 768px)").matches;
      const contentHeight = contentEl.scrollHeight;
      const topBar = 64;
      const padding = isMobile ? 32 : 48;
      return topBar + contentHeight + padding;
    };

    tl.to(navEl, {
      height: getTargetHeight,
      duration: 0.25,
      ease: "power2.out",
    }).to(
      cardsRef.current,
      { y: 0, autoAlpha: 1, duration: 0.2, ease: "power2.out", stagger: 0.03 },
      "-=0.15",
    );

    tlRef.current = tl;

    return () => {
      tl.kill();
      tlRef.current = null;
    };
  }, [items]);

  const toggleMenu = () => {
    const tl = tlRef.current;
    if (!tl) return;

    if (!isExpanded) {
      setIsExpanded(true);
      tl.play();
    } else {
      tl.eventCallback("onReverseComplete", () => setIsExpanded(false));
      tl.reverse();
    }
  };

  const setCardRef = (i: number) => (el: HTMLDivElement | null) => {
    if (el) cardsRef.current[i] = el;
  };

  const handleLinkClick = (tab: TabType, sectionId?: string) => {
    const tl = tlRef.current;
    const navEl = navRef.current;

    if (tl) {
      tl.progress(0).pause(0);
    }
    if (navEl) {
      gsap.set(navEl, { height: 64 });
    }

    setIsExpanded(false);
    onNavClick(tab, sectionId);
  };

  const showSolidBackground = isScrolled || isExpanded;

  return (
    <div className="fixed top-0 left-0 right-0 z-[99] w-full px-4 sm:px-6 lg:px-8 pt-4 font-sans">
      <nav
        ref={navRef}
        className={`relative h-[64px] w-full max-w-7xl mx-auto overflow-hidden rounded-3xl border transition-all duration-300 shadow-xl ${
          showSolidBackground
            ? `border-slate-200/60 dark:border-slate-800/80 shadow-2xl backdrop-blur-xl ${baseColorClass}`
            : "border-transparent bg-transparent shadow-none"
        }`}
      >
        <div className="w-full h-full px-4 sm:px-6">
          {/* Top Header Bar */}
          <div className="absolute inset-x-0 top-0 h-[64px] flex items-center justify-between px-4 sm:px-6 z-[2]">
            <div
              className="flex items-center gap-3 cursor-pointer select-none group"
              onClick={() => handleLinkClick("home")}
            >
              {/* Logo diperbesar menjadi w-16 h-16 (atau w-20 h-20 jika ingin lebih besar lagi) */}
              <div className="w-13 h-13 flex items-center justify-center p-0.5 overflow-hidden transition-transform group-hover:scale-105">
                <img
                  src="/images/logo.png"
                  alt="Logo Informatika UMC"
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    (e.target as HTMLElement).style.display = "none";
                  }}
                />
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={onOpenSearch}
                className="p-2.5 rounded-2xl text-slate-700 dark:text-slate-200 hover:bg-slate-100/80 dark:hover:bg-slate-800/80 transition cursor-pointer backdrop-blur-sm"
                aria-label="Cari"
              >
                <Search className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={toggleMenu}
                className={`group h-[40px] w-[40px] flex flex-col items-center justify-center cursor-pointer gap-[5px] rounded-2xl transition hover:bg-slate-100/80 dark:hover:bg-slate-800/80 backdrop-blur-sm ${
                  isDark ? "text-white" : "text-black"
                }`}
                aria-label={isExpanded ? "Tutup menu" : "Buka menu"}
                aria-expanded={isExpanded}
              >
                <div
                  className={`w-[20px] h-[2px] bg-current rounded-full transition-all duration-300 ease-in-out ${
                    isExpanded ? "translate-y-[7px] rotate-45" : ""
                  }`}
                />
                <div
                  className={`w-[20px] h-[2px] bg-current rounded-full transition-all duration-300 ease-in-out ${
                    isExpanded ? "opacity-0 scale-x-0" : "opacity-100"
                  }`}
                />
                <div
                  className={`w-[20px] h-[2px] bg-current rounded-full transition-all duration-300 ease-in-out ${
                    isExpanded ? "-translate-y-[7px] -rotate-45" : ""
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Expanded Content Panel with Frosted Glassmorphism */}
          <div
            ref={contentRef}
            className="absolute left-0 right-0 top-[64px] p-4 sm:p-6 w-full flex flex-col items-stretch gap-3 justify-start z-[1] md:flex-row md:items-end md:gap-4"
          >
            {items.map((item, idx) => (
              <div
                key={`${item.label}-${idx}`}
                className="select-none relative flex flex-col gap-3 p-5 rounded-2xl min-w-0 flex-[1_1_auto] h-auto min-h-[60px] md:h-[260px] md:flex-[1_1_0%] backdrop-blur-2xl bg-white/10 dark:bg-slate-900/40 border border-white/20 dark:border-white/10 shadow-xl transition-all duration-300 hover:bg-white/15 dark:hover:bg-slate-900/60 group/card"
                ref={setCardRef(idx)}
              >
                <div className="font-bold tracking-tight text-[15px] md:text-[17px] uppercase text-slate-900 dark:text-white drop-shadow-sm">
                  {item.label}
                </div>
                <div className="mt-auto flex flex-col gap-2">
                  {item.links?.map((lnk, i) => (
                    <button
                      key={`${lnk.label}-${i}`}
                      onClick={() => handleLinkClick(lnk.tab, lnk.sectionId)}
                      className="inline-flex items-center gap-2 text-left cursor-pointer transition-all duration-200 hover:translate-x-1 text-[13px] md:text-[14px] bg-transparent border-0 p-0 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white font-medium"
                      aria-label={lnk.ariaLabel || lnk.label}
                    >
                      <GoArrowUpRight
                        className="shrink-0 text-base text-primary dark:text-rose-400"
                        aria-hidden="true"
                      />
                      {lnk.label}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </nav>
    </div>
  );
};

// ==========================================
// 3. MAIN NAVBAR COMPONENT
// ==========================================
export const Navbar: React.FC<NavbarProps> = ({ setActiveTab }) => {
  const { theme, toggleTheme } = useTheme();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const isDark = theme === "dark";

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
      if (e.key === "Escape" && searchOpen) {
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [searchOpen]);

  const handleNavClick = (tabId: TabType, sectionId?: string) => {
    setActiveTab(tabId);
    setSearchOpen(false);

    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const navItems: CardNavItem[] = [
    {
      label: "Profil Prodi",
      cardClassName: "",
      links: [
        {
          label: "Tentang Prodi",
          tab: "profil",
          sectionId: "AboutProdiSection",
        },
        { label: "Visi & Misi", tab: "profil", sectionId: "visimisi" },
        { label: "Akreditasi", tab: "profil", sectionId: "akreditasi" },
        { label: "Fasilitas", tab: "profil", sectionId: "fasilitas" },
        { label: "Direktori Dosen", tab: "profil", sectionId: "dosen" },
      ],
    },
    {
      label: "Informasi",
      cardClassName: "",
      links: [
        { label: "Showcase Proyek", tab: "mahasiswa", sectionId: "showcase" },
        {
          label: "Prestasi Mahasiswa",
          tab: "mahasiswa",
          sectionId: "Prestasi",
        },
        { label: "Galeri Foto", tab: "mahasiswa", sectionId: "gallery" },
        { label: "Program MBKM", tab: "mahasiswa", sectionId: "mbkm" },
      ],
    },
  ];

  interface SearchItem {
    title: string;
    category: string;
    tab: TabType;
    sectionId: string;
    subtitle?: string;
  }

  const searchDatabase: SearchItem[] = [
    {
      title: "Tentang Program Studi",
      category: "Profil",
      tab: "profil" as TabType,
      sectionId: "AboutProdiSection",
    },
    {
      title: "Visi & Misi",
      category: "Profil",
      tab: "profil" as TabType,
      sectionId: "visimisi",
    },
    {
      title: "Akreditasi BAN-PT",
      category: "Profil",
      tab: "profil" as TabType,
      sectionId: "akreditasi",
    },
    {
      title: "Fasilitas & Laboratorium",
      category: "Infrastruktur",
      tab: "profil" as TabType,
      sectionId: "fasilitas",
    },
    {
      title: "Direktori Dosen",
      category: "Akademik",
      tab: "profil" as TabType,
      sectionId: "dosen",
    },
    {
      title: "Showcase Proyek Mahasiswa",
      category: "Mahasiswa",
      tab: "mahasiswa" as TabType,
      sectionId: "showcase",
    },
    {
      title: "Prestasi Mahasiswa",
      category: "Mahasiswa",
      tab: "mahasiswa" as TabType,
      sectionId: "Prestasi",
    },
    {
      title: "Galeri & Dokumentasi",
      category: "Mahasiswa",
      tab: "mahasiswa" as TabType,
      sectionId: "gallery",
    },
    {
      title: "Program MBKM (Merdeka Belajar)",
      category: "Mahasiswa",
      tab: "mahasiswa" as TabType,
      sectionId: "mbkm",
    },
    ...DOSEN_DATA.map((d) => ({
      title: `${d.name} (${d.title})`,
      category: "Dosen",
      tab: "profil" as TabType,
      sectionId: "dosen",
      subtitle: d.expertise?.join(", "),
    })),
  ];

  const searchResults =
    searchQuery.trim() === ""
      ? []
      : searchDatabase.filter(
          (item) =>
            item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
            (item.subtitle &&
              item.subtitle.toLowerCase().includes(searchQuery.toLowerCase())),
        );

  return (
    <header className="font-sans">
      <CardNavInternal
        items={navItems}
        baseColorClass={isDark ? "bg-[#0a0a0a]/80" : "bg-white/80"}
        buttonBgColorClass="bg-primary"
        buttonTextColorClass="text-white"
        onNavClick={handleNavClick}
        onOpenSearch={() => setSearchOpen(true)}
        onToggleTheme={toggleTheme}
        isDark={isDark}
      />

      {/* Search Modal */}
      <AnimatePresence>
        {searchOpen && (
          <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 bg-slate-950/70 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-2xl w-full max-w-xl rounded-2xl p-4 shadow-2xl border border-white/20 dark:border-slate-800/80"
            >
              <div className="flex items-center space-x-3 border-b border-slate-200/60 dark:border-slate-800/60 pb-3">
                <Search className="w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari kurikulum, fasilitas, dosen, prestasi..."
                  className="flex-1 text-sm bg-transparent outline-none text-slate-900 dark:text-white placeholder-slate-400"
                  autoFocus
                />
                <button
                  onClick={() => setSearchOpen(false)}
                  className="p-1 rounded text-slate-400 hover:text-slate-600 dark:hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Search Results List */}
              <div className="mt-3 max-h-72 overflow-y-auto space-y-1">
                {searchQuery.trim() !== "" && searchResults.length === 0 && (
                  <div className="py-8 text-center text-xs text-slate-500">
                    Tidak ditemukan hasil untuk &quot;{searchQuery}&quot;
                  </div>
                )}
                {searchResults.map((res, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleNavClick(res.tab, res.sectionId)}
                    className="w-full text-left p-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition flex items-center justify-between group cursor-pointer"
                  >
                    <div>
                      <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-primary/10 text-primary dark:text-rose-400 mb-1">
                        {res.category}
                      </span>
                      <p className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-primary transition">
                        {res.title}
                      </p>
                      {res.subtitle && (
                        <p className="text-xs text-slate-500 truncate max-w-md mt-0.5">
                          {res.subtitle}
                        </p>
                      )}
                    </div>
                    <span className="text-xs text-slate-400 group-hover:translate-x-1 transition-transform">
                      →
                    </span>
                  </button>
                ))}
                {searchQuery.trim() === "" && (
                  <div className="py-6 text-center text-xs text-slate-400">
                    Ketik kata kunci untuk mencari halaman, fasilitas, dosen,
                    atau informasi prodi...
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
