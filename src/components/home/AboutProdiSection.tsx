import React from "react";
import { motion, Variants } from "framer-motion";
import { TabType } from "../../types";

// Framer Motion Variants untuk Fade-In dan TranslateY halus
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

interface AboutProdiSectionProps {
  setActiveTab?: (tab: TabType) => void;
}

export const AboutProdiSection: React.FC<AboutProdiSectionProps> = ({ setActiveTab }) => {
  return (
    <section
      id="about-prodi"
      className="relative overflow-hidden bg-background py-24 text-foreground sm:py-32 md:py-36"
    >
      <div className="relative z-10 mx-auto max-w-[700px] px-6 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="flex flex-col items-center space-y-6"
        >
          {/* Headline Utama dengan Spesifikasi Tipografi Geist */}
          <motion.h1
            variants={itemVariants}
            className="text-[40px] font-bold leading-[0.98] tracking-[-0.07em] text-foreground sm:text-[56px] sm:font-extrabold md:text-[72px]"
          >
            Code. Create. Innovate.
          </motion.h1>

          {/* Deskripsi Rata Tengah */}
          <motion.p
            variants={itemVariants}
            className="max-w-[620px] text-[18px] font-normal leading-[1.6] text-gray-500 sm:text-[20px]"
          >
            Program Studi Teknik Informatika membentuk talenta digital yang
            inovatif, adaptif, dan siap menghadapi tantangan industri melalui
            pendidikan, riset, dan kolaborasi.
          </motion.p>

          {/* Tombol Lihat Selengkapnya → */}
          {setActiveTab && (
            <motion.div variants={itemVariants} className="pt-4">
              <button
                onClick={() => setActiveTab("profil")}
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm font-bold text-slate-900 dark:text-white hover:border-primary dark:hover:border-amber-400 transition-all duration-300 shadow-xs hover:shadow-md cursor-pointer active:scale-98"
              >
                <span>Lihat Selengkapnya</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </button>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default AboutProdiSection;
