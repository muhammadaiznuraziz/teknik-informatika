"use client";
import React, { JSX, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Card = {
  id: number;
  content: JSX.Element | React.ReactNode | string;
  className: string;
  thumbnail: string;
};

export const LayoutGrid = ({ cards }: { cards: Card[] }) => {
  const [selected, setSelected] = useState<Card | null>(null);

  const handleClick = (card: Card) => {
    setSelected((prev) => (prev?.id === card.id ? null : card));
  };

  const handleOutsideClick = () => {
    setSelected(null);
  };

  return (
    <div className="w-full h-full p-3 sm:p-4 md:p-6 grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 md:gap-5 relative">
      {cards.map((card, i) => (
        <div key={i} className={`${card.className} relative overflow-hidden`}>
          <motion.div
            layoutId={`card-${card.id}`}
            onClick={() => handleClick(card)}
            className={`relative cursor-pointer overflow-hidden rounded-2xl transition-all duration-300 ${
              selected?.id === card.id
                ? "z-50 shadow-2xl ring-2 ring-primary/50 m-0 w-full"
                : "bg-background shadow-md border border-border/50 hover:shadow-lg hover:-translate-y-1"
            }`}
            style={{
              height: selected?.id === card.id ? "100%" : "100%",
              minHeight: selected?.id === card.id ? "400px" : "250px",
            }}
          >
            {selected?.id === card.id && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 z-20 flex flex-col justify-end p-6 sm:p-8 overflow-y-auto custom-scrollbar"
              >
                {/* Gradien Gelap untuk Kontras Mutlak */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-black/10 pointer-events-none rounded-2xl" />

                <div className="relative z-30 text-white mt-auto">
                  {selected.content}
                </div>
              </motion.div>
            )}

            <ImageComponent card={card} expanded={selected?.id === card.id} />

            {/* Indikator Hover (Hanya Muncul Saat Tidak Dipilih) */}
            {selected?.id !== card.id && (
              <div className="absolute inset-0 bg-black/0 hover:bg-black/20 transition-colors duration-300 z-10 flex items-center justify-center">
                <span className="opacity-0 hover:opacity-100 text-white font-bold tracking-wide bg-black/50 px-4 py-2 rounded-full backdrop-blur-sm transition-opacity duration-300">
                  Lihat Detail
                </span>
              </div>
            )}
          </motion.div>
        </div>
      ))}
      <AnimatePresence>
        {selected?.id && (
          <motion.div
            onClick={handleOutsideClick}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-md z-40 cursor-zoom-out"
          />
        )}
      </AnimatePresence>
    </div>
  );
};

const ImageComponent = ({
  card,
  expanded,
}: {
  card: Card;
  expanded: boolean;
}) => {
  return (
    <motion.img
      layoutId={`image-${card.id}`}
      src={card.thumbnail}
      className={`absolute inset-0 object-cover object-center w-full h-full transition-transform duration-700 ${
        expanded ? "scale-105" : "scale-100"
      }`}
      alt="Fasilitas Kampus UMC"
    />
  );
};

export default LayoutGrid;
