"use client";

import React from "react";
import { motion } from "motion/react";
import { ArrowRight, GraduationCap } from "lucide-react";
import { TabType } from "../../types";
import { useLanguage } from "../../context/LanguageContext";
import { fadeUp, fadeUpSm, staggerContainerSlow, VIEWPORT_ONCE, buttonHoverProps } from "../../lib/motion";

interface CTAProps {
  setActiveTab?: (tab: TabType) => void;
}

export const CTA: React.FC<CTAProps> = ({ setActiveTab }) => {
  const { t } = useLanguage();

  return (
    <section className="py-16 md:py-24 bg-background transition-colors duration-300 relative overflow-hidden">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-primary via-primary/90 to-primary/80 p-8 sm:p-12 md:p-16 text-white shadow-2xl shadow-primary/30 border border-white/20"
        >
          {/* Background Decorative Elements */}
          <div className="absolute -right-12 -top-12 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -left-12 -bottom-12 w-64 h-64 bg-black/10 rounded-full blur-3xl pointer-events-none" />

          <motion.div
            variants={staggerContainerSlow}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="relative z-10 max-w-3xl mx-auto text-center space-y-6"
          >
            <motion.div variants={fadeUpSm} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md text-white border border-white/20 text-xs font-bold uppercase tracking-wider shadow-inner">
              <span>{t("cta.badge")}</span>
            </motion.div>

            <motion.h2 variants={fadeUpSm} className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight font-display leading-tight">
              {t("cta.title")}{" "}
              <span className="underline decoration-amber-400 decoration-4 underline-offset-8">
                Teknik Informatika UMC
              </span>
            </motion.h2>

            <motion.p variants={fadeUpSm} className="text-xs sm:text-sm md:text-base text-white/90 font-display leading-relaxed max-w-2xl mx-auto">
              {t("cta.desc")}
            </motion.p>

            <motion.div variants={fadeUpSm} className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <motion.a
                {...buttonHoverProps}
                href="https://pmb.umc.ac.id"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white text-primary text-sm font-extrabold shadow-xl hover:bg-slate-100 transition-colors cursor-pointer inline-flex items-center justify-center gap-3 group"
              >
                <GraduationCap className="w-5 h-5 text-primary" />
                <span>{t("cta.btnRegister")}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </motion.a>

              {setActiveTab && (
                <motion.button
                  {...buttonHoverProps}
                  onClick={() => setActiveTab("profil")}
                  className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white text-sm font-bold transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
                >
                  <span>{t("cta.btnExplore")}</span>
                </motion.button>
              )}
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;
