import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Newspaper, Calendar, ArrowRight, X } from "lucide-react";
import { useSupabaseFetch } from "../../hooks/useSupabaseFetch";
import { NewsItem, TabType } from "../../types";
import Folder from "../ui/Folder";

interface NewsGridProps {
  setActiveTab?: (tab: TabType) => void;
}

export const NewsGrid: React.FC<NewsGridProps> = ({ setActiveTab }) => {
  const { data: newsItems, loading } = useSupabaseFetch<NewsItem>("news");
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);
  const [folderSize, setFolderSize] = useState<number>(0.85);

  // Responsifkan ukuran fisik Folder sesuai lebar viewport
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 480) {
        setFolderSize(0.68); // Ukuran ringkas untuk HP kecil
      } else if (window.innerWidth < 768) {
        setFolderSize(0.75); // Ukuran medium untuk HP besar/Tablet
      } else {
        setFolderSize(0.85); // Ukuran standar Desktop
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Kertas preview di dalam folder
  const folderPreviewItems = (newsItems || []).slice(0, 3).map((item) => (
    <div
      key={item.id}
      className="w-full h-full p-1 sm:p-1.5 bg-white text-slate-900 rounded border border-slate-200 shadow-2xs flex flex-col justify-between text-[7px] sm:text-[8px] leading-tight select-none pointer-events-none"
    >
      <img
        src={item.image_url}
        alt={item.title}
        className="w-full h-1/2 object-cover rounded-[2px]"
      />
      <p className="font-bold line-clamp-2 text-slate-800 dark:text-slate-900 mt-0.5">
        {item.title}
      </p>
    </div>
  ));

  return (
    <section className="py-8 sm:py-12 md:py-16 bg-slate-50 dark:bg-slate-950 transition-colors duration-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Interactive Folder Widget */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 sm:mb-10 pb-6 border-b border-slate-200 dark:border-slate-800 gap-6">
          <div className="text-left">
            <div className="flex items-center space-x-2">
              <Newspaper className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                Publikasi & Pengumuman
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-1">
              Kabar Prodi S1 Teknik Informatika UMC
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-md">
              Informasi resmi seputar agenda akademik, pencapaian akreditasi,
              dan kegiatan riset mahasiswa.
            </p>
          </div>

          {/* Widget Folder Responsif */}
          <div className="w-full md:w-auto flex items-center justify-between sm:justify-start space-x-3 sm:space-x-4 bg-white dark:bg-slate-900 p-3 sm:p-4 rounded-xl sm:rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
            <div className="relative w-[90px] sm:w-[110px] h-[75px] sm:h-[90px] flex items-center justify-center pt-2 sm:pt-3">
              <Folder
                color="#d97706"
                size={folderSize}
                items={folderPreviewItems}
                className="select-none"
              />
            </div>
            <div className="text-left flex-1 sm:flex-none">
              <span className="text-[9px] sm:text-[10px] font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider block">
                Arsip Digital
              </span>
              <p className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white leading-tight mt-0.5">
                Koleksi Berkas
              </p>
              <p className="text-[10px] sm:text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 sm:mt-1">
                Klik folder untuk melihat preview
              </p>
            </div>
          </div>
        </div>

        {/* Loading State / Skeleton */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="bg-white dark:bg-slate-900 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 h-80 animate-pulse flex flex-col justify-between p-4"
              >
                <div className="w-full h-40 bg-slate-200 dark:bg-slate-800 rounded-lg" />
                <div className="space-y-2 mt-4">
                  <div className="w-1/3 h-3 bg-slate-200 dark:bg-slate-800 rounded" />
                  <div className="w-full h-4 bg-slate-200 dark:bg-slate-800 rounded" />
                  <div className="w-2/3 h-4 bg-slate-200 dark:bg-slate-800 rounded" />
                </div>
                <div className="w-full h-8 bg-slate-100 dark:bg-slate-800 rounded mt-4" />
              </div>
            ))}
          </div>
        ) : (
          /* News Cards Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {(newsItems || []).slice(0, 3).map((item) => (
              <div
                key={item.id}
                className="bg-white dark:bg-slate-900 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-2xs hover:border-amber-500/50 dark:hover:border-amber-400/50 transition flex flex-col cursor-pointer group"
                onClick={() => setSelectedNews(item)}
              >
                <div className="relative h-40 sm:h-48 overflow-hidden bg-slate-100 dark:bg-slate-800">
                  <img
                    src={item.image_url}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded bg-slate-900/90 text-amber-400 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider border border-slate-700/50 backdrop-blur-xs">
                    {item.category}
                  </div>
                </div>

                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center space-x-2 text-xs text-slate-500 dark:text-slate-400 mb-2">
                      <Calendar className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                      <span>
                        {new Date(item.published_date).toLocaleDateString(
                          "id-ID",
                          {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          },
                        )}
                      </span>
                    </div>

                    <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white line-clamp-2 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-xs text-slate-600 dark:text-slate-400 line-clamp-2 sm:line-clamp-3 leading-relaxed">
                      {item.excerpt}
                    </p>
                  </div>

                  <div className="mt-4 sm:mt-5 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-slate-900 dark:text-amber-400 group-hover:translate-x-0.5 transition-transform">
                    <span>Baca Selengkapnya</span>
                    <ArrowRight className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {setActiveTab && (
          <div className="mt-12 text-center">
            <button
              onClick={() => setActiveTab("home")}
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm font-bold text-slate-900 dark:text-white hover:border-primary dark:hover:border-amber-400 transition-all duration-300 shadow-xs hover:shadow-md cursor-pointer active:scale-98"
            >
              <span>Lihat Selengkapnya</span>
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </button>
          </div>
        )}
      </div>

      {/* Detail News Modal */}
      <AnimatePresence>
        {selectedNews && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 pt-20 sm:pt-24 bg-slate-950/75 backdrop-blur-xs overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.15 }}
              className="bg-white dark:bg-slate-900 rounded-xl max-w-2xl w-full max-h-[85vh] overflow-y-auto border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden my-auto"
            >
              <div className="relative h-48 sm:h-60">
                <img
                  src={selectedNews.image_url}
                  alt={selectedNews.title}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => setSelectedNews(null)}
                  className="absolute top-3 right-3 sm:top-4 sm:right-4 p-1.5 sm:p-2 rounded-full bg-slate-900/80 text-white hover:bg-slate-900 transition"
                >
                  <X className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
                <div className="absolute bottom-3 left-3 sm:bottom-4 sm:left-4 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded bg-slate-900/90 text-amber-400 font-bold text-[10px] sm:text-xs border border-slate-700/50">
                  {selectedNews.category}
                </div>
              </div>

              <div className="p-4 sm:p-6">
                <div className="flex items-center space-x-2 text-xs text-slate-500 dark:text-slate-400 mb-2">
                  <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-600 dark:text-amber-400" />
                  <span>
                    {new Date(selectedNews.published_date).toLocaleDateString(
                      "id-ID",
                      {
                        weekday: "long",
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      },
                    )}
                  </span>
                </div>

                <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white leading-snug">
                  {selectedNews.title}
                </h2>

                <div className="mt-3 sm:mt-4 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed space-y-3 border-t border-slate-200 dark:border-slate-800 pt-3 sm:pt-4">
                  <p className="font-medium text-slate-800 dark:text-slate-200">
                    {selectedNews.excerpt}
                  </p>
                  <p>{selectedNews.content || selectedNews.excerpt}</p>
                </div>

                <div className="mt-5 sm:mt-6 pt-3 sm:pt-4 border-t border-slate-200 dark:border-slate-800 flex justify-end">
                  <button
                    onClick={() => setSelectedNews(null)}
                    className="w-full sm:w-auto px-4 py-2 rounded bg-amber-600 hover:bg-amber-700 text-white font-semibold text-xs transition cursor-pointer"
                  >
                    Tutup
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default NewsGrid;
