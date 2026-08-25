import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { TabType } from "../../types";

const HERO_SLIDES = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1600&auto=format&fit=crop",
  },
];

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? "100%" : "-100%",
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction < 0 ? "100%" : "-100%",
    opacity: 0,
  }),
};

interface HeroSectionProps {
  setActiveTab?: (tab: TabType) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ setActiveTab }) => {
  const [[currentSlide, direction], setSlideState] = useState<[number, number]>(
    [0, 0],
  );

  useEffect(() => {
    const timer = setInterval(() => {
      paginate(1);
    }, 6000);
    return () => clearInterval(timer);
  }, [currentSlide]);

  const paginate = (newDirection: number) => {
    setSlideState(([prevPage]) => {
      let nextPage = prevPage + newDirection;
      if (nextPage >= HERO_SLIDES.length) nextPage = 0;
      if (nextPage < 0) nextPage = HERO_SLIDES.length - 1;
      return [nextPage, newDirection];
    });
  };

  const goToSlide = (index: number) => {
    const dir = index > currentSlide ? 1 : -1;
    setSlideState([index, dir]);
  };

  return (
    <section className="relative w-full overflow-hidden pt-20 sm:pt-24 bg-[#f2a900]">
      {/* Background Carousel Full Bleed */}
      <div className="absolute inset-0 w-full h-full">
        <AnimatePresence initial={false} custom={direction}>
          <motion.img
            key={HERO_SLIDES[currentSlide].id}
            src={HERO_SLIDES[currentSlide].image}
            alt={`Slide Banner ${HERO_SLIDES[currentSlide].id}`}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.3 },
            }}
            className="absolute inset-0 w-full h-full object-cover select-none filter brightness-50 contrast-110"
          />
        </AnimatePresence>
        {/* Overlay: transparan di atas → amber di bawah */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#f2a900]/40 to-[#f2a900]" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 py-20 sm:py-28 md:py-36 text-center lg:text-left flex flex-col items-center lg:items-start">
        {/* Headline */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white max-w-4xl leading-[1.08]">
          Engineering the{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-amber-200">
            Future
          </span>{" "}
          of Intelligent Systems.
        </h1>

        {/* Subtext */}
        <p className="mt-6 text-base sm:text-lg lg:text-xl text-slate-100 max-w-2xl leading-relaxed font-medium">
          Membentuk talenta digital unggul dalam Rekayasa Perangkat Lunak,
          Kecerdasan Buatan, dan Sistem Terdistribusi melalui standar kurikulum
          industri global.
        </p>

        {/* Carousel Pagination Dots */}
        <div className="mt-16 flex items-center space-x-2 bg-slate-950/60 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 shadow-xl">
          {HERO_SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => goToSlide(idx)}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                idx === currentSlide
                  ? "w-8 bg-amber-400"
                  : "w-2.5 bg-white/40 hover:bg-white"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
