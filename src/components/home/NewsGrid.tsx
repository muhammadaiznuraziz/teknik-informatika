"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Calendar, ArrowRight, X } from "lucide-react";
import { useSupabaseFetch } from "../../hooks/useSupabaseFetch";
import { NewsItem, TabType } from "../../types";

interface NewsGridProps {
  setActiveTab?: (tab: TabType) => void;
}

export const NewsGrid: React.FC<NewsGridProps> = ({ setActiveTab }) => {
  const { data: newsItems, loading } = useSupabaseFetch<NewsItem>("news");
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container-custom">
        {/* Section Header */}
        <div className="flex flex-col mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground tracking-tight">
            Kabar S1 Teknik Informatika UMC
          </h2>
          <p className="mt-2 text-muted max-w-lg">
            Informasi resmi seputar agenda akademik, pencapaian akreditasi, dan
            kegiatan riset mahasiswa.
          </p>
        </div>

        {/* Loading State / Skeleton */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="bg-background rounded-xl border border-border h-80 animate-pulse"
              />
            ))}
          </div>
        ) : (
          /* News Cards Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {(newsItems || []).slice(0, 3).map((item) => (
              <div
                key={item.id}
                className="bg-background rounded-2xl border border-border overflow-hidden hover:border-slate-300 transition flex flex-col cursor-pointer group"
                onClick={() => setSelectedNews(item)}
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden bg-surface">
                  <img
                    src={item.image_url}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-background/90 text-foreground text-[10px] font-bold uppercase tracking-wider">
                    {item.category}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center space-x-2 text-[11px] text-muted mb-3">
                    <Calendar className="w-3.5 h-3.5" />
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

                  <h3 className="text-lg font-bold text-foreground line-clamp-2 mb-2 group-hover:text-primary transition">
                    {item.title}
                  </h3>

                  <p className="text-sm text-muted line-clamp-3 leading-relaxed">
                    {item.excerpt}
                  </p>
                </div>

                {/* Footer */}
                <div className="px-6 pb-6 pt-0">
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-foreground group-hover:text-primary transition">
                    <span>Baca Selengkapnya</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* See More Button */}
        {setActiveTab && (
          <div className="mt-12 text-center">
            <button
              onClick={() => setActiveTab("home")}
              className="px-6 py-3 rounded-lg bg-primary/90 text-white text-sm font-bold hover:bg-primary-light transition cursor-pointer"
            >
              Lihat Selengkapnya
            </button>
          </div>
        )}
      </div>

      {/* Detail News Modal */}
      <AnimatePresence>
        {selectedNews && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="bg-background rounded-2xl max-w-2xl w-full max-h-[85vh] border border-border shadow-2xl overflow-hidden my-auto"
            >
              <div className="relative h-60">
                <img
                  src={selectedNews.image_url}
                  alt={selectedNews.title}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => setSelectedNews(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-background/90 text-foreground hover:bg-background transition shadow-sm cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-8">
                <div className="text-[11px] font-bold text-muted uppercase tracking-wider mb-2">
                  {selectedNews.category} •{" "}
                  {new Date(selectedNews.published_date).toLocaleDateString(
                    "id-ID",
                  )}
                </div>
                <h2 className="text-2xl font-extrabold text-foreground leading-snug">
                  {selectedNews.title}
                </h2>
                <div className="mt-6 text-sm text-muted leading-relaxed space-y-4 border-t border-slate-100 pt-6">
                  <p className="font-semibold text-foreground">
                    {selectedNews.excerpt}
                  </p>
                  <p>{selectedNews.content || selectedNews.excerpt}</p>
                </div>
                <div className="mt-8">
                  <button
                    onClick={() => setSelectedNews(null)}
                    className="w-full py-3 rounded-lg bg-slate-900 text-white font-bold text-xs hover:bg-slate-800 transition cursor-pointer"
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
