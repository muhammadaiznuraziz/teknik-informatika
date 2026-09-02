"use client";

import React from "react";
import { motion } from "motion/react";
import { Cpu, ShieldCheck, TrendingUp, Users, Award, Zap } from "lucide-react";
import { TabType } from "../../types";
import { useLanguage } from "../../context/LanguageContext";
import {
  fadeUp,
  fadeUpSm,
  staggerContainer,
  VIEWPORT_ONCE,
  buttonHoverProps,
} from "../../lib/motion";

interface WhyInformaticsProps {
  setActiveTab?: (tab: TabType) => void;
}

export const WhyInformatics: React.FC<WhyInformaticsProps> = ({
  setActiveTab,
}) => {
  const { t } = useLanguage();

  const benefits = [
    { icon: <Cpu className="w-6 h-6 text-primary" />, title: t("why.benefit1Title"), description: t("why.benefit1Desc") },
    { icon: <ShieldCheck className="w-6 h-6 text-primary" />, title: t("why.benefit2Title"), description: t("why.benefit2Desc") },
    { icon: <TrendingUp className="w-6 h-6 text-primary" />, title: t("why.benefit3Title"), description: t("why.benefit3Desc") },
    { icon: <Users className="w-6 h-6 text-primary" />, title: t("why.benefit4Title"), description: t("why.benefit4Desc") },
    { icon: <Award className="w-6 h-6 text-primary" />, title: t("why.benefit5Title"), description: t("why.benefit5Desc") },
    { icon: <Zap className="w-6 h-6 text-primary" />, title: t("why.benefit6Title"), description: t("why.benefit6Desc") },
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
            {t("why.title")}
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-muted font-display leading-relaxed">
            {t("why.subtitle")}
          </p>
        </motion.div>

        {/* Benefits Grid with Staggered Animation */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          {benefits.map((item, index) => (
            <motion.div
              key={index}
              variants={fadeUpSm}
              whileHover={{ y: -5, transition: { duration: 0.25, ease: [0.25, 1, 0.5, 1] } }}
              className="bg-surface border border-border/80 rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-sm hover:shadow-xl hover:border-primary/40 transition-shadow duration-300 group"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-background border border-border flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-primary/40 transition-all duration-300 shadow-inner">
                  {item.icon}
                </div>
                <h3 className="text-base sm:text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-200 font-display">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-muted leading-relaxed font-display">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Action Button */}
        {setActiveTab && (
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="mt-12 text-center"
          >
            <motion.button
              {...buttonHoverProps}
              onClick={() => setActiveTab("profil")}
              className="px-7 py-3.5 rounded-full bg-primary/90 text-white text-sm font-bold shadow-lg shadow-primary/20 hover:bg-primary transition-colors cursor-pointer inline-flex items-center gap-2 group"
            >
              <span>{t("why.cta")}</span>
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </motion.button>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default WhyInformatics;

