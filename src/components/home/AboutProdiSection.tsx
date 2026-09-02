"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import { ArrowRight, GraduationCap, Award, BookOpen, Sparkles } from "lucide-react";
import { TabType } from "../../types";
import { useLanguage } from "../../context/LanguageContext";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] as any },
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

  return (
    <section
      id="about-prodi"
      className="relative overflow-hidden py-20 sm:py-28 md:py-32 scroll-mt-20 sm:scroll-mt-24 md:scroll-mt-28 bg-background transition-colors duration-300"
    >
      {/* Decorative background glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none select-none" />

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
        >
          {/* Left Column: Text Hierarchy & Pillars (7 Cols) */}
          <div className="lg:col-span-7 flex flex-col space-y-6 text-left">
            {/* Small Label Badge */}
            <motion.div variants={itemVariants}>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider font-display">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                <span>{t("about.label")}</span>
              </div>
            </motion.div>

            {/* Strong Headline H2 */}
            <motion.h2
              variants={itemVariants}
              className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground font-display leading-[1.2]"
            >
              <span className="text-primary">{t("about.titleHighlight")}</span>{" "}
              {t("about.titleMain")}
            </motion.h2>

            {/* Lead Description */}
            <motion.p
              variants={itemVariants}
              className="text-sm sm:text-base md:text-lg text-muted font-normal leading-relaxed font-display"
            >
              {t("about.description")}
            </motion.p>

            {/* Core Pillars List */}
            <motion.div variants={itemVariants} className="space-y-4 pt-2">
              {pillars.map((p, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-4 p-3.5 sm:p-4 rounded-2xl bg-surface border border-border/80 hover:border-primary/40 transition-all duration-300 group shadow-xs hover:shadow-md"
                >
                  <div className="p-2.5 rounded-xl bg-background border border-border shrink-0 group-hover:scale-105 transition-transform duration-300">
                    {p.icon}
                  </div>
                  <div>
                    <h4 className="text-sm sm:text-base font-bold text-foreground group-hover:text-primary transition-colors font-display">
                      {p.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-muted leading-relaxed font-display mt-0.5">
                      {p.desc}
                    </p>
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Action CTA Button */}
            {setActiveTab && (
              <motion.div variants={itemVariants} className="pt-2">
                <motion.button
                  whileHover={{ scale: 1.02, y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setActiveTab("profil")}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl bg-primary text-white text-xs sm:text-sm font-bold shadow-lg shadow-primary/20 hover:bg-primary-light transition-all cursor-pointer font-display"
                >
                  <span>{t("about.cta")}</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </motion.div>
            )}
          </div>

          {/* Right Column: Visual Anchor Collage (5 Cols) */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-5 relative flex items-center justify-center lg:justify-end"
          >
            {/* Visual Container Card Collage */}
            <div className="relative w-full max-w-lg lg:max-w-none">
              {/* Decorative Dot Pattern Background */}
              <div className="absolute -top-6 -right-6 w-32 h-32 text-primary/20 pointer-events-none select-none z-0 hidden sm:block">
                <svg width="100%" height="100%" fill="currentColor">
                  <pattern
                    id="dots-pattern"
                    x="0"
                    y="0"
                    width="16"
                    height="16"
                    patternUnits="userSpaceOnUse"
                  >
                    <circle cx="3" cy="3" r="3" />
                  </pattern>
                  <rect width="100%" height="100%" fill="url(#dots-pattern)" />
                </svg>
              </div>

              {/* Main Photo Card Anchor */}
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border border-border/80 bg-background group aspect-[4/3]">
                <img
                  src="/images/hero/hero-1.jpg"
                  alt="Teknik Informatika UMC Campus Life"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />

                {/* Subtitle Badge overlay inside main photo */}
                <div className="absolute bottom-4 left-4 right-4 text-white font-display">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-950/80 backdrop-blur-md text-[11px] font-bold tracking-wide border border-white/20 mb-1">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    <span>Inkubator Talenta Digital</span>
                  </div>
                </div>
              </div>

              {/* Secondary Floating Overlapping Card */}
              <div className="absolute -bottom-8 -left-4 sm:-bottom-10 sm:-left-8 z-20 w-44 sm:w-56 rounded-2xl overflow-hidden shadow-2xl border-4 border-background bg-background hidden sm:block group">
                <div className="aspect-[4/3] relative">
                  <img
                    src="/images/hero/hero-3.jpg"
                    alt="Mahasiswa Informatika Lab Komputer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-slate-950/20" />
                </div>
              </div>

              {/* Floating Badge Overlay */}
              <div className="absolute -top-4 -left-4 sm:-top-6 sm:-left-6 z-20 bg-background/95 backdrop-blur-md border border-border/80 px-4 py-3 rounded-2xl shadow-xl flex items-center gap-3">
                <div className="p-2.5 bg-primary/10 text-primary rounded-xl shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div className="text-left font-display">
                  <div className="text-xs font-extrabold text-foreground">
                    S1 Teknik Informatika
                  </div>
                  <div className="text-[10px] text-muted font-semibold">
                    Fakultas Teknik UMC
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutProdiSection;
