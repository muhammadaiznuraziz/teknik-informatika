"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import { TabType } from "../../types";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

interface AboutProdiSectionProps {
  setActiveTab?: (tab: TabType) => void;
}

export const AboutProdiSection: React.FC<AboutProdiSectionProps> = ({
  setActiveTab,
}) => {
  return (
    <section
      id="about-prodi"
      className="relative overflow-hidden pt-28 sm:pt-36 md:pt-44 pb-20 sm:pb-28 md:pb-36 scroll-mt-20 sm:scroll-mt-24 md:scroll-mt-28 bg-background transition-colors"
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="flex flex-col items-center space-y-6 max-w-3xl"
        >
          {/* Headline Utama */}
          <motion.h2
            variants={itemVariants}
            className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-foreground font-display"
          >
            tentang<span className="text-primary">.</span>
          </motion.h2>

          {/* Deskripsi Rata Tengah */}
          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg md:text-xl font-normal leading-relaxed text-muted max-w-2xl font-display"
          >
            Program Studi S1 Teknik Informatika{" "}
            <span className="text-foreground font-semibold">
              Universitas Muhammadiyah Cirebon (UMC)
            </span>{" "}
            adalah institusi pendidikan tinggi yang berdedikasi untuk mencetak
            lulusan unggul, inovatif, dan berakhlak mulia di bidang teknologi
            informasi. Kami membekali mahasiswa dengan keahlian praktis dan
            teoretis yang relevan dengan kebutuhan industri digital masa kini.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutProdiSection;
