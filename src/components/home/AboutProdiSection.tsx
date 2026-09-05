"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import { ArrowRight, GraduationCap, Award, BookOpen } from "lucide-react";
import { TabType } from "../../types";
import { useLanguage } from "../../context/LanguageContext";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as any },
  },
};

interface AboutProdiSectionProps {
  setActiveTab?: (tab: TabType) => void;
}

export const AboutProdiSection: React.FC<AboutProdiSectionProps> = ({
  setActiveTab,
}) => {
  const { t } = useLanguage();

  const pillars = [
    {
      icon: <GraduationCap className="w-5 h-5 text-primary" />,
      title: t("about.pillar1Title"),
      desc: t("about.pillar1Desc"),
    },
    {
      icon: <BookOpen className="w-5 h-5 text-primary" />,
      title: t("about.pillar2Title"),
      desc: t("about.pillar2Desc"),
    },
    {
      icon: <Award className="w-5 h-5 text-primary" />,
      title: t("about.pillar3Title"),
      desc: t("about.pillar3Desc"),
    },
  ];

  // Definisi ukuran foto responsif untuk Mobile, Tablet, dan Desktop
  const collageItems = [
    {
      src: "/images/hero/hero-1.jpg",
      alt: "1",
      size: "w-[130px] h-[180px] sm:w-[200px] sm:h-[260px] md:w-[260px] md:h-[340px] lg:w-[320px] lg:h-[400px]",
      translateY: "translate-y-3 sm:translate-y-6 md:translate-y-8",
    },
    {
      src: "/images/hero/hero-3.jpg",
      alt: "2",
      size: "w-[130px] h-[180px] sm:w-[200px] sm:h-[260px] md:w-[260px] md:h-[340px] lg:w-[320px] lg:h-[400px]",
      translateY: "-translate-y-3 sm:-translate-y-6 md:-translate-y-8",
    },
  ];

  return (
    <section
      id="about-prodi"
      className="relative overflow-hidden pt-28 sm:pt-32 lg:pt-36 pb-20 sm:pb-24 bg-background transition-colors duration-300 scroll-mt-32"
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="flex flex-col items-center text-center"
        >
          {/* Collage Bar: Ukuran foto berubah secara responsif (Mobile -> Tablet -> Desktop) */}
          <motion.div
            variants={itemVariants}
            className="w-full mb-12 sm:mb-16 py-6"
          >
            <div className="flex items-center justify-center gap-4 sm:gap-6 md:gap-8 px-4">
              {collageItems.map((item, idx) => (
                <div
                  key={idx}
                  className={`${item.size} rounded-3xl overflow-hidden shadow-2xl border-4 border-background bg-surface transform ${item.translateY} hover:scale-105 hover:translate-y-0 transition-all duration-500 shrink-0`}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </motion.div>

          {/* Heading & Subtitle di Tengah */}
          <motion.div
            variants={itemVariants}
            className="max-w-2xl mx-auto space-y-4 mb-16"
          >
            <h2 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-foreground font-display leading-[1.1]">
              <span className="text-primary">{t("about.titleHighlight")}</span>{" "}
              {t("about.titleMain")}
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-muted font-normal leading-relaxed font-display">
              {t("about.description")}
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutProdiSection;
