"use client";

import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ArrowUpRight, Calendar, MapPin, Download } from "lucide-react";
import { CardItem } from "../ui/cards";
import { useLanguage } from "../../context/LanguageContext";

interface GalleryModalProps {
  item: CardItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export const GalleryModal: React.FC<GalleryModalProps> = ({
  item,
  isOpen,
  onClose,
}) => {
  const { t } = useLanguage();
  if (!item) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-md overflow-y-auto"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-xl max-h-[95vh] bg-background border-2 border-foreground/15 rounded-[2.5rem] shadow-2xl flex flex-col overflow-hidden text-foreground my-auto relative p-3 sm:p-4"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Close Button (Absolute di dalam card container seperti referensi) */}
            <div className="absolute top-6 right-6 z-20">
              <button
                onClick={onClose}
                className="p-2.5 rounded-full bg-slate-950/70 text-white hover:bg-slate-950 transition-colors backdrop-blur-md cursor-pointer shadow-md flex items-center justify-center"
                aria-label="Tutup modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Image Preview Container (Lengkungan besar di atas ala Card Referensi) */}
            <div className="relative w-full h-64 sm:h-72 rounded-[2rem] overflow-hidden bg-slate-950 shrink-0">
              <img
                src={item.imageUrl}
                alt={item.title}
                className="w-full h-full object-cover select-none"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
            </div>

            {/* Modal Content Info (Clean & Minimalist Layout) */}
            <div className="p-5 sm:p-6 space-y-5 bg-background overflow-y-auto flex-grow font-display">
              {/* Badge & Action Row */}
              <div className="flex items-center justify-between gap-3">
                <span className="px-3.5 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs font-bold uppercase tracking-wider">
                  {item.subtitle}
                </span>

                <a
                  href={item.imageUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-surface border border-foreground/15 text-xs font-bold text-foreground hover:bg-primary hover:text-background transition-all cursor-pointer shadow-2xs"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>{t("galeri.modalDownload")}</span>
                </a>
              </div>

              {/* Title & Description Section */}
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-4">
                  <h2 className="text-xl sm:text-2xl font-black text-foreground tracking-tight leading-tight">
                    {item.title}
                  </h2>
                  <div className="p-2 rounded-xl bg-surface border border-foreground/15 text-foreground shrink-0 shadow-2xs">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-muted leading-relaxed font-display">
                  {t("galeri.modalDesc")}
                </p>
              </div>

              <div className="w-full h-px bg-foreground/10" />

              {/* Footer Author & Meta Info (Mirip Card Profile di Bawah Referensi) */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-1">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden bg-primary/20 border border-primary/30 flex items-center justify-center text-primary font-bold text-xs uppercase shrink-0">
                    UMC
                  </div>
                  <div>
                    <span className="text-xs font-extrabold text-foreground block">
                      Informatika UMC
                    </span>
                    <span className="text-[11px] text-muted flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-primary" />
                      <span>{t("galeri.modalDate")}</span>
                    </span>
                  </div>
                </div>

                <span className="flex items-center gap-1 text-xs text-muted">
                  <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
                  <span className="truncate max-w-[200px]">
                    {t("galeri.modalLocation")}
                  </span>
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default GalleryModal;
