"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { TabType } from "../../types";

const HERO_DATA = {
  image:
    "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1600&auto=format&fit=crop",
  titleText: "Unggul, Berkarakter, & Berdaya Saing Global",
  description:
    "Mencetak lulusan profesional di bidang software engineering, artificial intelligence, dan cyber security yang siap menghadapi tantangan industri digital masa kini.",
};

interface HeroSectionProps {
  setActiveTab?: (tab: TabType) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ setActiveTab }) => {
  const [displayedTitle, setDisplayedTitle] = useState("");
  const [isTypingComplete, setIsTypingComplete] = useState(false);

  useEffect(() => {
    let i = 0;
    const fullText = HERO_DATA.titleText;
    setDisplayedTitle("");
    setIsTypingComplete(false);

    const typingInterval = setInterval(() => {
      if (i < fullText.length) {
        setDisplayedTitle((prev) => prev + fullText.charAt(i));
        i++;
      } else {
        clearInterval(typingInterval);
        setIsTypingComplete(true);
      }
    }, 45); // Kecepatan ketikan presisi

    return () => clearInterval(typingInterval);
  }, []);

  return (
    <section className="relative w-full min-h-[85vh] lg:min-h-[90vh] flex items-center overflow-hidden bg-slate-950 pt-32 sm:pt-40 lg:pt-48 pb-20 sm:pb-24">
      {/* Background Image with Dark Overlay */}
      <div className="absolute inset-0 w-full h-full">
        <img
          src={HERO_DATA.image}
          alt="Hero Background"
          className="absolute inset-0 w-full h-full object-cover select-none filter brightness-[0.35] contrast-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-transparent to-transparent" />
      </div>

      {/* Content Container */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center lg:items-start text-center lg:text-left">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="max-w-3xl flex flex-col items-center lg:items-start gap-5"
        >
          {/* Main Heading with Typing Effect */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15] font-display min-h-[3.5rem] sm:min-h-[4.5rem] lg:min-h-[7rem]">
            {displayedTitle}
            {!isTypingComplete && (
              <span className="inline-block w-1.5 h-7 sm:h-10 lg:h-12 bg-primary ml-1.5 animate-pulse align-middle" />
            )}
          </h1>

          {/* Description */}
          <p className="text-sm sm:text-base lg:text-lg text-slate-300 max-w-2xl font-normal leading-relaxed font-display">
            {HERO_DATA.description}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4 ">
            <a
              href="https://pmb.umc.ac.id/signup"
              className="bg-primary hover:bg-primary/90 text-white font-bold text-sm px-7 py-3.5 rounded-full shadow-lg shadow-primary/25 transition-all flex items-center gap-2 group cursor-pointer font-display border-t border-background"
            >
              <span>Daftar Sekarang</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            {setActiveTab && (
              <button
                onClick={() => setActiveTab("profil")}
                className="bg-white/10 hover:bg-white/20 text-white font-semibold text-sm px-6 py-3.5 rounded-full backdrop-blur-md border border-background transition-all cursor-pointer font-display"
              >
                Jelajahi Profil Prodi
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
