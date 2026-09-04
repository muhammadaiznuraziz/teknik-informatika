"use client";

import React from "react";
import { motion } from "motion/react";
import { Code2, ShieldAlert, BrainCircuit, Database } from "lucide-react";
import { TabType } from "../../types";
import { useLanguage } from "../../context/LanguageContext";
import {
  fadeUp,
  fadeUpSm,
  staggerContainer,
  VIEWPORT_ONCE,
} from "../../lib/motion";

interface FokusPembelajaranProps {
  setActiveTab?: (tab: TabType) => void;
}

export const FokusPembelajaran: React.FC<FokusPembelajaranProps> = () => {
  const { t } = useLanguage();

  const fokusItems = [
    {
      step: "01",
      icon: <Code2 className="w-5 h-5 text-background" />,
      badge: t("focus.track1Badge"),
      title: t("focus.track1Title"),
      description: t("focus.track1Desc"),
      skills: ["React/Next.js", "Flutter", "Node.js", "Docker"],
    },
    {
      step: "02",
      icon: <ShieldAlert className="w-5 h-5 text-background" />,
      badge: t("focus.track2Badge"),
      title: t("focus.track2Title"),
      description: t("focus.track2Desc"),
      skills: [
        "Penetration Testing",
        "Network Security",
        "Cryptography",
        "Linux Admin",
      ],
    },
    {
      step: "03",
      icon: <BrainCircuit className="w-5 h-5 text-background" />,
      badge: t("focus.track3Badge"),
      title: t("focus.track3Title"),
      description: t("focus.track3Desc"),
      skills: ["Python", "TensorFlow", "Data Mining", "Computer Vision"],
    },
    {
      step: "04",
      icon: <Database className="w-5 h-5 text-background" />,
      badge: t("focus.track4Badge"),
      title: t("focus.track4Title"),
      description: t("focus.track4Desc"),
      skills: ["AWS/GCP", "Kubernetes", "Microservices", "SQL/NoSQL"],
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-background transition-colors duration-300 relative overflow-hidden">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-foreground tracking-tight font-display">
            {t("focus.title")}
          </h2>
        </motion.div>

        {/* Focus Cards Layout dengan Warna Primary Sepenuhnya */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
        >
          {fokusItems.map((item, index) => (
            <motion.div
              key={index}
              variants={fadeUpSm}
              whileHover={{
                y: -6,
                transition: { duration: 0.25, ease: [0.25, 1, 0.5, 1] },
              }}
              className="bg-primary text-background rounded-[2.5rem] p-6 sm:p-8 flex flex-col justify-between shadow-lg transition-transform duration-300 group relative overflow-hidden"
            >
              <div>
                {/* Nomor / Badge Step Melingkar di Atas */}
                <div className="flex items-center justify-between mb-8">
                  <div className="w-12 h-12 rounded-full border-2 border-background/30 flex items-center justify-center font-mono font-black text-base shadow-xs">
                    {item.step}
                  </div>
                  <div className="p-2 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10">
                    {item.icon}
                  </div>
                </div>

                {/* Judul Utama */}
                <h3 className="text-xl sm:text-2xl font-black tracking-tight mb-3 font-display uppercase leading-tight">
                  {item.title}
                </h3>

                {/* Deskripsi Singkat */}
                <p className="text-xs sm:text-sm opacity-90 leading-relaxed font-display mb-8">
                  {item.description}
                </p>
              </div>

              {/* Skills Tags di Bawah */}
              <div className="pt-4 border-t border-background/20">
                <div className="flex flex-col gap-2">
                  {item.skills.map((skill, sIdx) => (
                    <div
                      key={sIdx}
                      className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-bold font-display flex items-center gap-2 transition-colors"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-background" />
                      <span className="truncate">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FokusPembelajaran;
