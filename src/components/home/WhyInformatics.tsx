"use client";

import React from "react";
import { motion } from "motion/react";
import { Cpu, ShieldCheck, TrendingUp, Users, Zap } from "lucide-react";
import { TabType } from "../../types";
import { useLanguage } from "../../context/LanguageContext";
import { fadeUpSm, staggerContainer, VIEWPORT_ONCE } from "../../lib/motion";

interface WhyInformaticsProps {
  setActiveTab?: (tab: TabType) => void;
}

export const WhyInformatics: React.FC<WhyInformaticsProps> = ({
  setActiveTab,
}) => {
  const { t } = useLanguage();

  const benefits = [
    {
      icon: <Cpu className="w-5 h-5 text-primary" />,
      title: t("why.benefit1Title"),
      description: t("why.benefit1Desc"),
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-primary" />,
      title: t("why.benefit2Title"),
      description: t("why.benefit2Desc"),
    },
    {
      icon: <TrendingUp className="w-5 h-5 text-primary" />,
      title: t("why.benefit3Title"),
      description: t("why.benefit3Desc"),
    },
    {
      icon: <Users className="w-5 h-5 text-primary" />,
      title: t("why.benefit4Title"),
      description: t("why.benefit4Desc"),
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-background transition-colors duration-300 relative overflow-hidden">
      <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Bento Box Container Utama */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="flex flex-col gap-4 sm:gap-5"
        >
          {/* Card 1: Header / Title Box (Solid Primary #df1a22 dengan kontras putih bersih) */}
          <motion.div
            variants={fadeUpSm}
            className="bg-primary text-background rounded-[2rem] p-8 sm:p-10 flex items-center justify-between shadow-lg relative overflow-hidden border-2 border-primary"
          >
            <div className="max-w-xl space-y-2">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-background tracking-tight font-display leading-[1.1]">
                {t("why.title")}
              </h2>
            </div>
            <div className="hidden sm:flex w-14 h-14 rounded-2xl bg-background text-primary items-center justify-center shadow-md shrink-0">
              <Zap className="w-7 h-7 fill-primary" />
            </div>
          </motion.div>

          {/* Grid Card 3-6: 4 Benefit Boxes (Surface Card dengan Border Tipis & Hover Primary) */}
          <motion.div
            variants={staggerContainer}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5"
          >
            {benefits.map((item, index) => (
              <motion.div
                key={index}
                variants={fadeUpSm}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="bg-surface border-2 border-foreground/10 rounded-[2rem] p-6 sm:p-8 flex flex-col justify-between shadow-sm hover:border-primary transition-all duration-300 group"
              >
                <div>
                  <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-5 group-hover:scale-110 group-hover:bg-primary group-hover:text-background transition-all duration-300">
                    {React.cloneElement(item.icon, {
                      className:
                        "w-5 h-5 text-primary group-hover:text-background transition-colors",
                    })}
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-foreground mb-2 font-display group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted leading-relaxed font-display">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Card 7: Footer CTA Box (Solid Primary berbingkai tegas untuk konversi maksimal) */}
          {setActiveTab && (
            <motion.div
              variants={fadeUpSm}
              className="bg-surface border-2 border-primary rounded-[2rem] p-6 sm:p-8 text-center shadow-md hover:bg-primary hover:text-background transition-all cursor-pointer group"
              onClick={() => setActiveTab("profil")}
            >
              <span className="text-xs sm:text-sm font-black tracking-[0.2em] uppercase text-primary group-hover:text-background transition-colors font-display inline-flex items-center gap-2">
                {t("why.cta")}{" "}
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </span>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default WhyInformatics;
