"use client";
import React from "react";
import { motion } from "motion/react";
import { LayoutGrid } from "../ui/layout-grid";
import { TabType } from "../../types";
import { useLanguage } from "../../context/LanguageContext";
import { fadeUp, VIEWPORT_ONCE, buttonHoverProps } from "../../lib/motion";

interface FasilitasProps {
  setActiveTab?: (tab: TabType) => void;
}

export function Fasilitas({ setActiveTab }: FasilitasProps) {
  const { t } = useLanguage();

  const facilityCards = [
    {
      id: 1,
      content: (
        <div className="font-display">
          <span className="px-3 py-1 bg-amber-500 text-slate-950 text-[10px] sm:text-xs font-bold rounded-xl uppercase tracking-wider shadow-sm">
            {t("fasilitas.labRplBadge")}
          </span>
          <p className="font-extrabold text-base sm:text-xl md:text-3xl text-white mt-3 leading-tight">
            {t("fasilitas.labRplTitle")}
          </p>
          <p className="font-normal text-xs sm:text-sm md:text-base my-2 sm:my-3 max-w-lg text-slate-200 leading-relaxed">
            {t("fasilitas.labRplDesc")}
          </p>
        </div>
      ),
      className: "md:col-span-2",
      thumbnail: "/kegiatan/lab-komputer.jpg",
    },
    {
      id: 2,
      content: (
        <div className="font-display">
          <span className="px-3 py-1 bg-blue-500 text-white text-[10px] sm:text-xs font-bold rounded-xl uppercase tracking-wider shadow-sm">
            {t("fasilitas.labSecBadge")}
          </span>
          <p className="font-extrabold text-base sm:text-xl md:text-3xl text-white mt-3 leading-tight">
            {t("fasilitas.labSecTitle")}
          </p>
          <p className="font-normal text-xs sm:text-sm md:text-base my-2 sm:my-3 max-w-lg text-slate-200 leading-relaxed">
            {t("fasilitas.labSecDesc")}
          </p>
        </div>
      ),
      className: "col-span-1",
      thumbnail:
        "https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=3540&auto=format&fit=crop",
    },
    {
      id: 3,
      content: (
        <div className="font-display">
          <span className="px-3 py-1 bg-emerald-500 text-white text-[10px] sm:text-xs font-bold rounded-xl uppercase tracking-wider shadow-sm">
            {t("fasilitas.coworkBadge")}
          </span>
          <p className="font-extrabold text-base sm:text-xl md:text-3xl text-white mt-3 leading-tight">
            {t("fasilitas.coworkTitle")}
          </p>
          <p className="font-normal text-xs sm:text-sm md:text-base my-2 sm:my-3 max-w-lg text-slate-200 leading-relaxed">
            {t("fasilitas.coworkDesc")}
          </p>
        </div>
      ),
      className: "col-span-1",
      thumbnail:
        "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=3540&auto=format&fit=crop",
    },
    {
      id: 4,
      content: (
        <div className="font-display">
          <span className="px-3 py-1 bg-purple-500 text-white text-[10px] sm:text-xs font-bold rounded-xl uppercase tracking-wider shadow-sm">
            {t("fasilitas.roofBadge")}
          </span>
          <p className="font-extrabold text-base sm:text-xl md:text-3xl text-white mt-3 leading-tight">
            {t("fasilitas.roofTitle")}
          </p>
          <p className="font-normal text-xs sm:text-sm md:text-base my-2 sm:my-3 max-w-lg text-slate-200 leading-relaxed">
            {t("fasilitas.roofDesc")}
          </p>
        </div>
      ),
      className: "md:col-span-2",
      thumbnail:
        "https://images.unsplash.com/photo-1517502884422-41eaead166d4?q=80&w=3540&auto=format&fit=crop",
    },
  ];

  return (
    <section
      id="fasilitas"
      className="py-16 md:py-24 bg-surface w-full scroll-mt-20 relative overflow-hidden transition-colors duration-300"
    >
      {/* Header teks */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 sm:mb-14 text-center"
      >
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground font-display">
          {t("fasilitas.title")}
        </h2>
        <p className="mt-3 text-xs sm:text-sm md:text-base text-muted max-w-2xl mx-auto leading-relaxed font-display">
          {t("fasilitas.subtitle")}
        </p>
      </motion.div>

      {/* Grid container */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-6">
        <div className="min-h-[50vh] sm:min-h-[65vh] md:min-h-[75vh] w-full">
          <LayoutGrid cards={facilityCards} />
        </div>
      </div>

      {setActiveTab && (
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="mt-12 text-center relative z-10"
        >
          <motion.button
            {...buttonHoverProps}
            onClick={() => {
              setActiveTab("profil");
              setTimeout(() => {
                const el = document.getElementById("fasilitas");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }, 100);
            }}
            className="px-7 py-3.5 rounded-full bg-primary/90 text-white text-sm font-bold shadow-lg shadow-primary/20 hover:bg-primary transition-colors cursor-pointer inline-flex items-center gap-2 group"
          >
            <span>{t("fasilitas.btnMore")}</span>
            <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </motion.button>
        </motion.div>
      )}
    </section>
  );
}

export default Fasilitas;
