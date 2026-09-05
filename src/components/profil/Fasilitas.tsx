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
          <p className="font-extrabold text-base sm:text-xl md:text-3xl text-white mt-3 leading-tight">
            {t("fasilitas.labRplTitle")}
          </p>
          <p className="font-normal text-xs sm:text-sm md:text-base my-2 sm:my-3 max-w-lg text-slate-200 leading-relaxed">
            {t("fasilitas.labRplDesc")}
          </p>
        </div>
      ),
      className: "md:col-span-2",
      thumbnail: "/fasilitas/lab-komputer.jpg",
    },
    {
      id: 2,
      content: (
        <div className="font-display">
          <p className="font-extrabold text-base sm:text-xl md:text-3xl text-white mt-3 leading-tight">
            {t("fasilitas.coworkTitle")}
          </p>
          <p className="font-normal text-xs sm:text-sm md:text-base my-2 sm:my-3 max-w-lg text-slate-200 leading-relaxed">
            {t("fasilitas.coworkDesc")}
          </p>
        </div>
      ),
      className: "col-span-1",
      thumbnail: "/fasilitas/perpustakaan.jpg",
    },
    {
      id: 3,
      content: (
        <div className="font-display">
          <p className="font-extrabold text-base sm:text-xl md:text-3xl text-white mt-3 leading-tight">
            {t("fasilitas.roofTitle")}
          </p>
          <p className="font-normal text-xs sm:text-sm md:text-base my-2 sm:my-3 max-w-lg text-slate-200 leading-relaxed">
            {t("fasilitas.roofDesc")}
          </p>
        </div>
      ),
      className: "col-span-1",
      thumbnail: "/fasilitas/ch.jpg",
    },
    {
      id: 4,
      content: (
        <div className="font-display">
          <p className="font-extrabold text-base sm:text-xl md:text-3xl text-white mt-3 leading-tight">
            {t("fasilitas.labSecTitle")}
          </p>
          <p className="font-normal text-xs sm:text-sm md:text-base my-2 sm:my-3 max-w-lg text-slate-200 leading-relaxed">
            {t("fasilitas.labSecDesc")}
          </p>
        </div>
      ),
      className: "md:col-span-2",
      thumbnail: "/fasilitas/kelas.jpg",
    },
  ];

  return (
    <section
      id="fasilitas"
      className="py-16 md:py-24 bg-surface w-full scroll-mt-32 sm:scroll-mt-36 relative overflow-hidden transition-colors duration-300"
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
          </motion.button>
        </motion.div>
      )}
    </section>
  );
}

export default Fasilitas;
