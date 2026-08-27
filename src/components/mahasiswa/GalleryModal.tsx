"use client";

import React from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  Calendar,
  MapPin,
  Download,
  Image as ImageIcon,
} from "lucide-react";
import { CardItem } from "../ui/cards";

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
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="w-full max-w-4xl max-h-[90vh] bg-background border border-border rounded-3xl shadow-2xl flex flex-col overflow-hidden text-foreground my-auto relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header & Close Button */}
            <div className="absolute top-4 right-4 z-20">
              <button
                onClick={onClose}
                className="p-2 sm:p-2.5 rounded-full bg-slate-950/70 text-white hover:bg-slate-950 transition-colors backdrop-blur-md cursor-pointer shadow-md"
                aria-label="Tutup modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Image Preview Container */}
            <div className="relative w-full h-[45vh] sm:h-[55vh] bg-slate-950 overflow-hidden flex items-center justify-center shrink-0">
              <img
                src={item.imageUrl}
                alt={item.title}
                className="w-full h-full object-cover select-none"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />
            </div>

            {/* Modal Content Info */}
            <div className="p-5 sm:p-8 space-y-4 bg-background overflow-y-auto flex-grow font-display">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-xl bg-primary/10 text-primary border border-primary/20 text-xs font-bold uppercase tracking-wider flex items-center space-x-1.5">
                    <ImageIcon className="w-3.5 h-3.5" />
                    <span>{item.subtitle}</span>
                  </span>
                  <span className="text-xs text-muted flex items-center space-x-1">
                    <Calendar className="w-3.5 h-3.5 text-primary" />
                    <span>Dokumentasi Resmi 2025/2026</span>
                  </span>
                </div>

                <div className="flex items-center">
                  <a
                    href={item.imageUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-surface border border-border text-xs font-bold text-foreground hover:bg-border/50 transition-all cursor-pointer shadow-sm"
                  >
                    <Download className="w-3.5 h-3.5 text-primary" />
                    <span>Unduh Foto</span>
                  </a>
                </div>
              </div>

              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-foreground tracking-tight">
                  {item.title}
                </h2>
                <p className="mt-2 text-xs sm:text-sm text-muted leading-relaxed max-w-3xl">
                  Dokumentasi kegiatan dan fasilitas unggulan Program Studi S1
                  Teknik Informatika UM Cirebon. Menunjukkan komitmen dalam
                  penyediaan lingkungan pembelajaran modern, riset mutakhir,
                  serta inkubator karya mahasiswa.
                </p>
              </div>

              <div className="pt-4 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-muted">
                <span className="flex items-center space-x-1.5">
                  <MapPin className="w-3.5 h-3.5 text-primary shrink-0" />
                  <span>
                    Kampus Utama UM Cirebon • Gedung Fakultas Ilmu Komputer
                  </span>
                </span>
                <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-surface border border-border">
                  ID: GALLERY-{item.id}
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
