"use client";
import React from "react";
import { motion } from "framer-motion";
import { useSupabaseFetch } from "../../hooks/useSupabaseFetch";
import { MBKMPartner, TabType } from "../../types";
import { useLanguage } from "../../context/LanguageContext";

interface MBKMHubProps {
  setActiveTab?: (tab: TabType) => void;
}

export const MBKMHub: React.FC<MBKMHubProps> = () => {
  const { t } = useLanguage();
  const {
    data: partners = [],
    loading,
    error,
  } = useSupabaseFetch<MBKMPartner>("mbkm_partners");

  return (
    <section
      id="mitra"
      className="py-16 bg-background border-t border-slate-100 font-sans overflow-hidden scroll-mt-32 sm:scroll-mt-36"
    >
      <div className="w-full">
        {/* Header Section */}
        <div className="text-center max-w-2xl mx-auto mb-12 px-4">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
            {t("mbkm.title")}
          </h2>
        </div>

        {/* Error State Handler */}
        {error && (
          <div className="mb-8 p-4 text-center rounded-2xl bg-red-50 border border-red-200 text-primary/90 text-xs font-semibold">
            {t("mbkm.error")}
          </div>
        )}

        {/* Scrolling Logo Perusahaan Mitra */}
        {loading ? (
          <div className="flex justify-center gap-8 animate-pulse">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="w-24 h-24 rounded-2xl bg-surface border border-border"
              />
            ))}
          </div>
        ) : partners.length > 0 ? (
          <motion.div
            className="flex gap-12"
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 30, ease: "linear", repeat: Infinity }}
          >
            {[...partners, ...partners].map((partner, index) => (
              <div
                key={`${partner.id}-${index}`}
                className="w-32 h-32 flex items-center justify-center shrink-0"
              >
                <img
                  src={partner.logo_url}
                  alt={partner.name}
                  className="w-full h-full object-contain filter grayscale hover:grayscale-0 transition-all duration-300"
                />
              </div>
            ))}
          </motion.div>
        ) : (
          <div className="text-center text-slate-400 text-sm">
            {t("mbkm.empty")}
          </div>
        )}
      </div>
    </section>
  );
};

export default MBKMHub;
