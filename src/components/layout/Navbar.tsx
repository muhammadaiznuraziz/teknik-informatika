import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, X } from "lucide-react";
import { TabType } from "../../types";
import { DOSEN_DATA } from "../../data/dosen.data";
import { DesktopNavbar } from "./DesktopNavbar";
import { MobileNavbar } from "./MobileNavbar";
import { CardNavItem } from "./types";

interface NavbarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ setActiveTab }) => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreen = () => setIsMobile(window.innerWidth < 1024);
    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  const handleNavClick = (tabId: TabType, sectionId?: string) => {
    setActiveTab(tabId);
    setSearchOpen(false);
    if (sectionId) {
      const el = document.getElementById(sectionId);
      el?.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const navItems: CardNavItem[] = [
    {
      label: "Profil & Akademik",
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
      label: "Kemahasiswaan",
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
      category: "Dosen",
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
      {isMobile ? (
        <MobileNavbar
          items={navItems}
          onNavClick={handleNavClick}
          onOpenSearch={() => setSearchOpen(true)}
        />
      ) : (
        <DesktopNavbar
          items={navItems}
          onNavClick={handleNavClick}
          onOpenSearch={() => setSearchOpen(true)}
        />
      )}

      <AnimatePresence>
        {searchOpen && (
          <div className="fixed inset-0 z-[100] flex items-start justify-center pt-24 px-4 bg-slate-950/70 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-card w-full max-w-xl rounded-2xl p-4 shadow-2xl border border-border"
            >
              <div className="flex items-center space-x-3 border-b border-border pb-3">
                <Search className="w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari..."
                  className="flex-1 text-sm bg-transparent outline-none text-foreground"
                  autoFocus
                />
                <button
                  onClick={() => setSearchOpen(false)}
                  className="p-1 rounded text-slate-400 hover:text-muted cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="mt-3 max-h-72 overflow-y-auto">
                {searchResults.map((res, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleNavClick(res.tab, res.sectionId)}
                    className="w-full text-left p-3 rounded-xl hover:bg-surface transition"
                  >
                    <p className="text-sm font-bold text-foreground">
                      {res.title}
                    </p>
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </header>
  );
};
