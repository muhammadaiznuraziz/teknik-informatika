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
            layout
            onClick={() => handleClick(card)}
            className={`relative cursor-pointer overflow-hidden rounded-2xl ${
              selected?.id === card.id
                ? "z-50 shadow-2xl bg-white dark:bg-slate-900 border border-white/20 dark:border-slate-700/50 m-0"
                : "bg-white dark:bg-slate-900 shadow-md border border-slate-200/50 dark:border-slate-800/50"
            }`}
            style={{
              height: selected?.id === card.id ? "auto" : undefined,
            }}
          >
            {selected?.id === card.id && (
              <motion.div
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="absolute inset-0 z-10 flex flex-col justify-end p-4 sm:p-6 md:p-8 overflow-y-auto rounded-2xl"
              >
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.85 }}
                  className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent rounded-2xl"
                />
                <div className="relative z-10 text-white">
                  {selected.content}
                </div>
              </motion.div>
            )}
            <ImageComponent card={card} expanded={selected?.id === card.id} />
          </motion.div>
        </div>
      ))}
      <AnimatePresence>
        {selected?.id && (
          <motion.div
            onClick={handleOutsideClick}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm z-40"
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
      layout
      src={card.thumbnail}
      className={`object-cover object-center w-full h-full transition-transform duration-500 ${
        expanded ? "scale-110" : "scale-100"
      }`}
      alt="Fasilitas Kampus UMC"
      style={{
        aspectRatio: expanded ? "auto" : "16/10",
        objectFit: "cover",
      }}
    />
  );
};

export default LayoutGrid;
