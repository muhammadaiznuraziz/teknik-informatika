"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Calendar, ArrowRight, X } from "lucide-react";
import { useSupabaseFetch } from "../../hooks/useSupabaseFetch";
import { NewsItem, TabType } from "../../types";
import { useLanguage } from "../../context/LanguageContext";

interface NewsGridProps {
  setActiveTab?: (tab: TabType) => void;
}

export const NewsGrid: React.FC<NewsGridProps> = ({ setActiveTab }) => {
  const { language, t } = useLanguage();
  const { data: newsItems, loading } = useSupabaseFetch<NewsItem>("news");
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);

  return (
    <section className="py-16 md:py-24 bg-surface transition-colors duration-300 relative">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] as any }}
          className="flex flex-col mb-10 sm:mb-12"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-foreground tracking-tight font-display">
            {t("news.title")}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-muted max-w-2xl font-display">
            {t("news.subtitle")}
          </p>
        </motion.div>

        {/* Loading State / Skeleton */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="bg-background rounded-3xl border border-border h-80 animate-pulse"
              />
            ))}
          </div>
        ) : (
          /* News Cards Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {(newsItems || []).slice(0, 3).map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.1,
                  ease: [0.16, 1, 0.3, 1] as any,
                }}
                className="bg-background rounded-3xl border border-border/80 overflow-hidden hover:border-primary/50 transition-all duration-300 flex flex-col cursor-pointer group shadow-sm hover:shadow-xl"
                onClick={() => setSelectedNews(item)}
              >
                {/* Image */}
                <div className="relative h-48 sm:h-52 overflow-hidden bg-surface">
                  <img
                    src={item.image_url}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-xl bg-slate-950/80 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wider">
                    {item.category}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center space-x-2 text-xs text-muted mb-3 font-display">
                    <Calendar className="w-3.5 h-3.5 text-primary" />
                    <span>
                      {new Date(item.published_date).toLocaleDateString(
                        language === "en" ? "en-US" : "id-ID",
                        {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        },
                      )}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-foreground line-clamp-2 mb-2 group-hover:text-primary transition-colors font-display">
                    {item.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-muted line-clamp-3 leading-relaxed font-display">
                    {item.excerpt}
                  </p>
                </div>

                {/* Footer */}
                <div className="px-6 pb-6 pt-0">
                  <div className="pt-4 border-t border-border flex items-center justify-between text-xs font-bold text-foreground group-hover:text-primary transition-colors font-display">
                    <span>{t("news.readMore")}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* See More Button */}
        {setActiveTab && (
          <div className="mt-12 text-center">
            <button
              onClick={() => {
                setActiveTab("home");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="px-7 py-3.5 rounded-full bg-primary/90 text-white text-sm font-bold shadow-lg shadow-primary/20 hover:bg-primary transition-all cursor-pointer"
            >
              {t("news.seeMore")}
            </button>
          </div>
        )}
      </div>

      {/* Detail News Modal */}
      <AnimatePresence>
        {selectedNews && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="bg-background rounded-3xl max-w-2xl w-full max-h-[90vh] border border-border shadow-2xl overflow-hidden my-auto flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative h-56 sm:h-64 shrink-0">
                <img
                  src={selectedNews.image_url}
                  alt={selectedNews.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                <button
                  onClick={() => setSelectedNews(null)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-slate-950/70 text-white hover:bg-slate-950 transition-colors shadow-md cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="absolute bottom-4 left-6">
                  <span className="px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider bg-primary/90 text-white shadow-md">
                    {selectedNews.category}
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-8 overflow-y-auto space-y-4">
                <div className="flex items-center space-x-2 text-xs text-muted font-display">
                  <Calendar className="w-3.5 h-3.5 text-primary" />
                  <span>
                    {new Date(selectedNews.published_date).toLocaleDateString(
                      language === "en" ? "en-US" : "id-ID",
                      {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      },
                    )}
                  </span>
                </div>

                <h2 className="text-xl sm:text-2xl font-extrabold text-foreground leading-snug font-display">
                  {selectedNews.title}
                </h2>

                <div className="text-xs sm:text-sm text-muted leading-relaxed space-y-4 border-t border-border pt-4 font-display">
                  <p className="font-semibold text-foreground">
                    {selectedNews.excerpt}
                  </p>
                  <p>{selectedNews.content || selectedNews.excerpt}</p>
                </div>

                <div className="pt-4 border-t border-border flex justify-end"></div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default NewsGrid;
