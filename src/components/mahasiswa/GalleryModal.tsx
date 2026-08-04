import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, MapPin, Share2, Download, Image as ImageIcon } from 'lucide-react';
import { CardItem } from '../ui/cards';

interface GalleryModalProps {
  item: CardItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export const GalleryModal: React.FC<GalleryModalProps> = ({ item, isOpen, onClose }) => {
  if (!item) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 pt-20 sm:pt-24 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="w-full max-w-4xl max-h-[90vh] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl flex flex-col overflow-hidden text-slate-900 dark:text-slate-100"
          >
            {/* Modal Header & Close */}
            <div className="absolute top-4 right-4 z-10">
              <button
                onClick={onClose}
                className="p-2.5 rounded-full bg-slate-900/60 text-white hover:bg-slate-900 transition backdrop-blur-md cursor-pointer"
                aria-label="Tutup modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Image Preview Container */}
            <div className="relative w-full h-[50vh] sm:h-[60vh] bg-slate-950 overflow-hidden flex items-center justify-center">
              <img
                src={item.imageUrl}
                alt={item.title}
                className="w-full h-full object-cover select-none"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
            </div>

            {/* Modal Content Info */}
            <div className="p-6 sm:p-8 space-y-4 bg-white dark:bg-slate-900">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center space-x-2">
                  <span className="px-3 py-1 rounded-full bg-amber-500/10 dark:bg-amber-500/20 text-amber-600 dark:text-amber-400 border border-amber-500/30 text-xs font-bold uppercase tracking-wider flex items-center space-x-1.5">
                    <ImageIcon className="w-3.5 h-3.5" />
                    <span>{item.subtitle}</span>
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400 flex items-center space-x-1">
                    <Calendar className="w-3.5 h-3.5 ml-2" />
                    <span>Dokumentasi Resmi 2025/2026</span>
                  </span>
                </div>

                <div className="flex items-center space-x-2">
                  <a
                    href={item.imageUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Unduh Foto</span>
                  </a>
                </div>
              </div>

              <div>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
                  {item.title}
                </h2>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
                  Dokumentasi kegiatan dan fasilitas unggulan Program Studi S1 Teknik Informatika UM Cirebon. Menunjukkan komitmen dalam penyediaan lingkungan pembelajaran modern, riset mutakhir, serta inkubator karya mahasiswa.
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span className="flex items-center space-x-1">
                  <MapPin className="w-3.5 h-3.5 text-primary" />
                  <span>Kampus Utama UM Cirebon • Gedung Fakultas Ilmu Komputer</span>
                </span>
                <span className="font-mono">ID: GALLERY-{item.id}</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default GalleryModal;
