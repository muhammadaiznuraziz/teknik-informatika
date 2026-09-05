"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useLanguage } from "../../context/LanguageContext";
import { TabType } from "../../types";
import { X, Calendar, MapPin, Download, ImageIcon } from "lucide-react";


interface GalleryItemData {
  id: number;
  titleKey: string;
  subtitleKey: string;
  imageUrl: string;
}

const galleryItems: GalleryItemData[] = [
  {
    id: 1,
    titleKey: "galeri.item1Title",
    subtitleKey: "galeri.item1Sub",
    imageUrl: "/kegiatan/lab-komputer.jpg",
  },
  {
    id: 2,
    titleKey: "galeri.item2Title",
    subtitleKey: "galeri.item2Sub",
    imageUrl: "/kegiatan/pembelajaran-jaringan.jpeg",
  },
  {
    id: 3,
    titleKey: "galeri.item3Title",
    subtitleKey: "galeri.item3Sub",
    imageUrl: "/kegiatan/uts-mahasiswa.jpg",
  },
  {
    id: 4,
    titleKey: "galeri.item4Title",
    subtitleKey: "galeri.item4Sub",
    imageUrl: "/kegiatan/seminar-nasional.jpeg",
  },
  {
    id: 5,
    titleKey: "galeri.item5Title",
    subtitleKey: "galeri.item5Sub",
    imageUrl: "/kegiatan/seminar-nasional-2.jpeg",
  },
  {
    id: 6,
    titleKey: "galeri.item6Title",
    subtitleKey: "galeri.item6Sub",
    imageUrl: "/kegiatan/suasana-kelas.jpg",
  },
];


interface GalleryProps {
  setActiveTab?: (tab: TabType) => void;
}

export const Gallery: React.FC<GalleryProps> = ({ setActiveTab }) => {
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const { t } = useLanguage();

  const activeItem = galleryItems.find((i) => i.id === expandedId);

  return (
    <section
      id="gallery"
      className="py-20 md:py-32 bg-background transition-colors duration-300 relative overflow-hidden scroll-mt-32 sm:scroll-mt-36"
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Gallery */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-foreground tracking-tight font-display">
            {t("galeri.title")}
          </h2>
          <p className="text-sm sm:text-base text-muted font-display leading-relaxed">
            {t("galeri.desc")}
          </p>
        </div>

        {/* Accordion Flex Layout yang Konsisten di Semua Device (Mobile, Tablet, Desktop) */}
        <div
          onMouseLeave={() => setHoveredId(null)}
          className="flex flex-col md:flex-row gap-4 h-auto md:h-[550px] w-full"
        >
          {galleryItems.slice(0, 6).map((item) => {
            const isHovered = hoveredId === item.id;
            const hasActiveHover = hoveredId !== null;

            return (
              <motion.div
                key={item.id}
                onMouseEnter={() => setHoveredId(item.id)}
                onClick={() => setExpandedId(item.id)}
                layout
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className={`relative rounded-[2.5rem] overflow-hidden cursor-pointer shadow-lg border-2 border-foreground/15 flex flex-col justify-end p-6 sm:p-8 transition-all h-[360px] md:h-full group ${
                  hasActiveHover
                    ? isHovered
                      ? "md:flex-[2.5]"
                      : "md:flex-[0.6]"
                    : "md:flex-1"
                }`}
              >
                {/* Background Image */}
                <div className="absolute inset-0 z-0">
                  <img
                    src={item.imageUrl}
                    alt={t(item.titleKey)}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent" />
                </div>

                {/* Konten Text di dalam Card */}
                <div className="relative z-10 space-y-2">
                  <span className="px-3 py-1 rounded-full bg-background/20 backdrop-blur-md text-white border border-white/25 text-[11px] font-bold uppercase tracking-wider w-fit inline-block font-mono">
                    {t(item.subtitleKey)}
                  </span>

                  <h3
                    className={`font-black text-white font-display leading-tight transition-all duration-300 ${
                      isHovered
                        ? "text-xl sm:text-2xl md:text-3xl"
                        : "text-base sm:text-lg line-clamp-1"
                    }`}
                  >
                    {t(item.titleKey)}
                  </h3>
                </div>
              </motion.div>
            );
          })}
        </div>

        {setActiveTab && (
          <div className="mt-16 text-center">
            <button
              onClick={() => {
                setActiveTab("mahasiswa");
                setTimeout(() => {
                  const el = document.getElementById("gallery");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }, 100);
              }}
              className="px-8 py-4 rounded-full bg-primary text-background text-sm font-black tracking-widest uppercase shadow-xl hover:opacity-90 transition-all cursor-pointer inline-flex items-center gap-2.5 group font-display"
            >
              <span>{t("galeri.btnMore")}</span>
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </button>
          </div>
        )}

        {/* Inline Smooth Reveal Transition Card Detail */}
        <AnimatePresence>
          {activeItem && (
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.98 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="mt-12 bg-surface border-2 border-foreground/15 rounded-[2.5rem] shadow-2xl p-6 sm:p-8 flex flex-col lg:flex-row gap-8 items-center relative overflow-hidden"
            >
              <button
                onClick={() => setExpandedId(null)}
                className="absolute top-6 right-6 z-20 p-2.5 rounded-full bg-background/90 text-foreground hover:bg-primary hover:text-background transition-colors cursor-pointer border border-foreground/15 shadow-md"
                aria-label="Tutup detail"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="w-full lg:w-1/2 h-72 sm:h-80 rounded-[2rem] overflow-hidden border border-foreground/15 relative bg-slate-950 shrink-0">
                <img
                  src={activeItem.imageUrl}
                  alt={t(activeItem.titleKey)}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="w-full lg:w-1/2 flex flex-col justify-between space-y-6 font-display">
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-xl bg-primary/10 text-primary border border-primary/20 text-xs font-bold uppercase tracking-wider flex items-center space-x-1.5">
                      <ImageIcon className="w-3.5 h-3.5" />
                      <span>{t(activeItem.subtitleKey)}</span>
                    </span>
                    <span className="text-xs text-muted flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-primary" />
                      <span>{t("galeri.modalDate")}</span>
                    </span>
                  </div>

                  <div>
                    <h3 className="text-2xl sm:text-3xl font-black text-foreground tracking-tight">
                      {t(activeItem.titleKey)}
                    </h3>
                    <p className="mt-3 text-xs sm:text-sm text-muted leading-relaxed font-display">
                      {t("galeri.modalDesc")}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-foreground/10 flex items-center justify-between">
                  <span className="flex items-center gap-1 text-xs text-muted">
                    <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
                    <span>{t("galeri.modalLocation")}</span>
                  </span>

                  <a
                    href={activeItem.imageUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-primary text-background text-xs font-bold hover:opacity-90 transition-all cursor-pointer shadow-md"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>{t("galeri.modalDownload")}</span>
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Gallery;
