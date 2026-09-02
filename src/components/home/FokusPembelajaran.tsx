"use client";

import React from "react";
import { motion } from "motion/react";
import { Code2, ShieldAlert, BrainCircuit, Database } from "lucide-react";
import { TabType } from "../../types";
import { useLanguage } from "../../context/LanguageContext";
import { fadeUp, fadeUpSm, staggerContainer, VIEWPORT_ONCE } from "../../lib/motion";

interface FokusPembelajaranProps {
  setActiveTab?: (tab: TabType) => void;
}

export const FokusPembelajaran: React.FC<FokusPembelajaranProps> = () => {
  const { t } = useLanguage();

  const fokusItems = [
    {
      icon: <Code2 className="w-6 h-6 text-primary" />,
      badge: t("focus.track1Badge"),
      title: t("focus.track1Title"),
      description: t("focus.track1Desc"),
      skills: ["React/Next.js", "Flutter", "Node.js", "Docker"],
    },
    {
      icon: <ShieldAlert className="w-6 h-6 text-primary" />,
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
      icon: <BrainCircuit className="w-6 h-6 text-primary" />,
      badge: t("focus.track3Badge"),
      title: t("focus.track3Title"),
      description: t("focus.track3Desc"),
      skills: ["Python", "TensorFlow", "Data Mining", "Computer Vision"],
    },
    {
      icon: <Database className="w-6 h-6 text-primary" />,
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
          <p className="text-xs sm:text-sm md:text-base text-muted font-display leading-relaxed">
            {t("focus.subtitle")}
          </p>
        </motion.div>

        {/* Focus Cards Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8"
        >
          {fokusItems.map((item, index) => (
            <motion.div
              key={index}
              variants={fadeUpSm}
              whileHover={{ y: -5, transition: { duration: 0.25, ease: [0.25, 1, 0.5, 1] } }}
              className="bg-surface border border-border/80 rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-sm hover:shadow-xl hover:border-primary/40 transition-shadow duration-300 group"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-background border border-border flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-inner">
                    {item.icon}
                  </div>
                  <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] sm:text-xs font-bold uppercase tracking-wider border border-primary/20">
                    {item.badge}
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-extrabold text-foreground mb-3 group-hover:text-primary transition-colors font-display">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-muted leading-relaxed font-display mb-6">
                  {item.description}
                </p>
              </div>

              {/* Skills Tags */}
              <div className="pt-4 border-t border-border/50">
                <div className="flex flex-wrap gap-2">
                  {item.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-2.5 py-1 rounded-lg bg-background text-foreground text-[11px] font-medium border border-border shadow-2xs"
                    >
                      {skill}
                    </span>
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
