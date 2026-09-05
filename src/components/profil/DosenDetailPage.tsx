"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Clock, Wrench, GraduationCap } from "lucide-react";
import { ChromaItem } from "../ui/ChromaGrid";
import { useLanguage } from "../../context/LanguageContext";

interface DosenDetailPageProps {
  dosen: ChromaItem | null;
  onBack: () => void;
}

export const DosenDetailPage: React.FC<DosenDetailPageProps> = ({
  dosen,
  onBack,
}) => {
  const { t } = useLanguage();
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Top back button bar */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 pt-8 pb-4">
        <motion.button
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] as any }}
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-foreground hover:text-primary border border-border hover:border-primary/40 bg-surface hover:bg-primary/5 transition-all duration-200 cursor-pointer font-display shadow-xs"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t("dosen.backToDirectory")}</span>
        </motion.button>
      </div>

      {/* Main placeholder content */}
      <div className="flex-1 flex items-center justify-center px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] as any }}
          className="w-full max-w-lg text-center"
        >
          {/* Avatar preview */}
          {dosen?.avatarUrl && (
            <div className="flex justify-center mb-8">
              <div className="relative">
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border-4 border-background shadow-2xl">
                  <img
                    src={dosen.avatarUrl}
                    alt={dosen.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="absolute -bottom-2 -right-2 px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-600 text-[10px] font-bold uppercase tracking-wider">
                  {dosen.status || t("dosen.activeStatus")}
                </span>
              </div>
            </div>
          )}

          {/* Dosen name & title */}
          <p className="text-xs font-bold uppercase tracking-widest text-primary font-display mb-1">
            {t("dosen.detailTag")}
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground font-display leading-tight mb-1">
            {dosen?.name || t("dosen.defaultName")}
          </h1>
          {dosen?.title && (
            <p className="text-sm text-muted font-medium font-display mb-8">
              {dosen.title}
            </p>
          )}

          {/* Accent divider */}
          <div className="w-12 h-1 bg-primary rounded-full mx-auto mb-10" />

          {/* Under construction card */}
          <div className="bg-surface border border-border rounded-3xl p-8 sm:p-10 shadow-lg">
            <div className="flex items-center justify-center gap-3 mb-6">
              <div className="p-3 bg-primary/10 rounded-2xl border border-primary/20">
                <Wrench className="w-6 h-6 text-primary" />
              </div>
              <div className="p-3 bg-amber-500/10 rounded-2xl border border-amber-500/20">
                <Clock className="w-6 h-6 text-amber-500" />
              </div>
              <div className="p-3 bg-sky-500/10 rounded-2xl border border-sky-500/20">
                <GraduationCap className="w-6 h-6 text-sky-500" />
              </div>
            </div>

            <h2 className="text-xl sm:text-2xl font-extrabold text-foreground font-display mb-3">
              {t("dosen.underDevTitle1")}
              <span className="text-primary">{t("dosen.underDevTitle2")}</span>
            </h2>
            <p className="text-sm sm:text-base text-muted font-display leading-relaxed">
              {t("dosen.underDevDesc")}
            </p>

            <div className="mt-6 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-center gap-3 text-xs text-muted font-display">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                {t("dosen.comingSoon")}
              </span>
              <span className="hidden sm:block text-border">·</span>
              <span>{t("dosen.prodiName")}</span>
            </div>
          </div>

          {/* Alternative links */}
          {(dosen?.sintaUrl || dosen?.scholarUrl) && (
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
              {dosen.sintaUrl && (
                <a
                  href={dosen.sintaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-primary border border-primary/30 hover:bg-primary/5 transition-all duration-200 cursor-pointer font-display"
                >
                  {t("dosen.viewSinta")}
                </a>
              )}
              {dosen.scholarUrl && (
                <a
                  href={dosen.scholarUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-sky-600 border border-sky-500/30 hover:bg-sky-500/5 transition-all duration-200 cursor-pointer font-display"
                >
                  {t("dosen.viewScholar")}
                </a>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default DosenDetailPage;
