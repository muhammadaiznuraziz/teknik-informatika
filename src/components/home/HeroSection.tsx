import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, ChevronLeft } from "lucide-react";

// Data Gambar Slide Carousel (Full Bleed)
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

export const HeroSection: React.FC = () => {
  const [[currentSlide, direction], setSlideState] = useState<[number, number]>(
    [0, 0],
  );

  useEffect(() => {
    const timer = setInterval(() => {
      paginate(1);
    }, 5000);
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
    <section className="relative w-full bg-slate-950 overflow-hidden border-b border-slate-800/80">
      {/* Edge-to-Edge Full Bleed Viewport Window */}
      <div className="relative w-full h-[50vh] sm:h-[65vh] md:h-[75vh] lg:h-[85vh] bg-slate-950">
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
              opacity: { duration: 0.25 },
            }}
            className="absolute inset-0 w-full h-full object-cover select-none"
          />
        </AnimatePresence>

        {/* Floating Glassmorphism Pagination Dots */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center space-x-2 bg-slate-950/50 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 shadow-xl">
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
