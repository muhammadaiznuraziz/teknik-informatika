"use client";
import React, { JSX, useState } from "react";
import { motion } from "framer-motion";

type Card = {
  id: number;
  content: JSX.Element | React.ReactNode | string;
  className: string;
  thumbnail: string;
};

export const LayoutGrid = ({ cards }: { cards: Card[] }) => {
  const [selected, setSelected] = useState<Card | null>(null);
  const [lastSelected, setLastSelected] = useState<Card | null>(null);

  const handleClick = (card: Card) => {
    setLastSelected(selected);
    setSelected(card);
  };

  const handleOutsideClick = () => {
    setLastSelected(selected);
    setSelected(null);
  };

  return (
    <div className="w-full h-full p-6 md:p-10 grid grid-cols-1 md:grid-cols-3 max-w-7xl mx-auto gap-4 relative">
      {cards.map((card, i) => (
        <div key={i} className={`${card.className} relative overflow-hidden`}>
          <motion.div
            onClick={() => handleClick(card)}
            className={`${card.className} relative overflow-hidden cursor-pointer ${
              selected?.id === card.id
                ? "rounded-2xl absolute inset-0 h-[85%] md:h-3/5 w-[92%] md:w-1/2 m-auto z-50 flex justify-center items-center flex-wrap flex-col shadow-2xl bg-white dark:bg-slate-900 overflow-y-auto"
                : "bg-white dark:bg-slate-900 rounded-2xl h-[280px] sm:h-[350px] w-full shadow-md"
            }`}
            layoutId={`card-${card.id}`}
          >
            {selected?.id === card.id && <SelectedCard selected={selected} />}
            <ImageComponent card={card} />
          </motion.div>
        </div>
      ))}
      <motion.div
        onClick={handleOutsideClick}
        className={`absolute h-full w-full left-0 top-0 bg-black/50 backdrop-blur-sm z-10 transition-opacity ${
          selected?.id
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        animate={{ opacity: selected?.id ? 0.6 : 0 }}
      />
    </div>
  );
};

const ImageComponent = ({ card }: { card: Card }) => {
  return (
    <motion.img
      layoutId={`image-${card.id}-image`}
      src={card.thumbnail}
      className="object-cover object-center absolute inset-0 h-full w-full transition duration-300 hover:scale-105"
      alt="Fasilitas Kampus UMC"
    />
  );
};

const SelectedCard = ({ selected }: { selected: Card | null }) => {
  return (
    <div className="bg-transparent h-full w-full flex flex-col justify-end rounded-2xl shadow-2xl relative z-[60] p-4 sm:p-6 overflow-y-auto">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.8 }}
        className="absolute inset-0 h-full w-full bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent z-10 rounded-xl"
      />
      <motion.div
        layoutId={`content-${selected?.id}`}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 50 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="relative z-[70]"
      >
        {selected?.content}
      </motion.div>
    </div>
  );
};

export default LayoutGrid;
