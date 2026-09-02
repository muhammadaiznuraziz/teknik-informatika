"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { TabType } from "../../types";
import { useLanguage } from "../../context/LanguageContext";

const HERO_IMAGES = [
  "/images/hero/hero-1.jpg",
  "/images/hero/hero-2.jpg",
  "/images/hero/hero-3.jpg",
  "/images/hero/hero-4.jpg",
];

const SLIDE_INTERVAL = 5000;

interface HeroSectionProps {
  setActiveTab?: (tab: TabType) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ setActiveTab }) => {
  const { t } = useLanguage();

  // Carousel state
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1); // 1 = forward, -1 = backward
  const [isPaused, setIsPaused] = useState(false);
  // Touch/swipe state
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);
  const autoPlayRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Auto-play carousel
  const goNext = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % HERO_IMAGES.length);
  }, []);

  const goPrev = useCallback(() => {
    setDirection(-1);
    setCurrentIndex((prev) =>
      prev === 0 ? HERO_IMAGES.length - 1 : prev - 1
    );
  }, []);

  const goTo = useCallback((index: number) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  }, [currentIndex]);

  useEffect(() => {
    if (isPaused) return;
    autoPlayRef.current = setInterval(goNext, SLIDE_INTERVAL);
    return () => {
      if (autoPlayRef.current) clearInterval(autoPlayRef.current);
    };
  }, [goNext, isPaused]);

  // Touch handlers for swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.changedTouches[0].clientX;
    touchEndX.current = null;
    setIsPaused(true);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.changedTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 50) {
      if (diff > 0) goNext();
      else goPrev();
    }
    setIsPaused(false);
    touchStartX.current = null;
    touchEndX.current = null;
  };

  // Slide variants
  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? "100%" : "-100%",
      scale: 1.05,
      opacity: 0,
    }),
    center: {
      x: 0,
      scale: 1,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? "-100%" : "100%",
      scale: 0.98,
      opacity: 0,
    }),
  };

  return (
    <section
      className="relative w-full min-h-[85vh] lg:min-h-[90vh] flex items-center overflow-hidden bg-slate-950 pt-32 sm:pt-40 lg:pt-48 pb-20 sm:pb-24"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Background Carousel */}
      <div className="absolute inset-0 w-full h-full">
        <AnimatePresence initial={false} custom={direction}>
          <motion.img
            key={currentIndex}
            src={HERO_IMAGES[currentIndex]}
            alt={`Hero Background ${currentIndex + 1}`}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "tween", duration: 0.7, ease: [0.25, 1, 0.5, 1] },
              opacity: { duration: 0.5 },
              scale: { duration: 0.8, ease: "easeOut" },
            }}
            className="absolute inset-0 w-full h-full object-cover select-none filter brightness-[0.35] contrast-105"
            draggable={false}
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-transparent to-transparent" />
      </div>

      {/* Content Container */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center lg:items-start text-center lg:text-left">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.12,
                delayChildren: 0.1,
              },
            },
          }}
          className="max-w-3xl flex flex-col items-center lg:items-start gap-4 sm:gap-5"
        >
          {/* 1. Small Label / Badge */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 16 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as any },
              },
            }}
            className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white/95 text-xs sm:text-sm font-bold tracking-wider uppercase font-display shadow-sm"
          >
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span>{t("hero.smallLabel")}</span>
          </motion.div>

          {/* 2. Main Heading (H1) */}
          <motion.h1
            variants={{
              hidden: { opacity: 0, y: 18 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] as any },
              },
            }}
            className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15] font-display"
          >
            {t("hero.tagline")}
          </motion.h1>

          {/* 3. Description */}
          <motion.p
            variants={{
              hidden: { opacity: 0, y: 18 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] as any },
              },
            }}
            className="text-sm sm:text-base lg:text-lg text-slate-300 max-w-2xl font-normal leading-relaxed font-display"
          >
            {t("hero.description")}
          </motion.p>

          {/* 4. CTA Buttons */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 18 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] as any },
              },
            }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2 sm:pt-3"
          >
            <motion.a
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.97 }}
              href="https://pmb.umc.ac.id/signup"
              className="bg-primary hover:bg-primary/90 text-white font-bold text-sm px-7 py-3.5 rounded-full shadow-lg shadow-primary/25 transition-all flex items-center gap-2 group cursor-pointer font-display border-t border-background"
            >
              <span>{t("hero.ctaRegister")}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </motion.a>
            {setActiveTab && (
              <motion.button
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setActiveTab("profil")}
                className="bg-white/10 hover:bg-white/20 text-white font-semibold text-sm px-6 py-3.5 rounded-full backdrop-blur-md border border-background transition-all cursor-pointer font-display"
              >
                {t("hero.ctaExplore")}
              </motion.button>
            )}
          </motion.div>
        </motion.div>
      </div>

      {/* Indicator Dots */}
      <div className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5">
        {HERO_IMAGES.map((_, index) => (
          <button
            key={index}
            onClick={() => goTo(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`transition-all duration-400 rounded-full ${
              index === currentIndex
                ? "bg-white w-7 h-2.5 sm:w-8 sm:h-3"
                : "bg-white/45 hover:bg-white/70 w-2.5 h-2.5 sm:w-3 sm:h-3"
            }`}
          />
        ))}
      </div>

      {/* Progress bar auto-play indicator */}
      {!isPaused && (
        <div className="absolute bottom-0 left-0 z-20 h-0.5 bg-primary/60 w-full">
          <motion.div
            key={currentIndex}
            className="h-full bg-primary"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: SLIDE_INTERVAL / 1000, ease: "linear" }}
          />
        </div>
      )}
    </section>
  );
};

export default HeroSection;
