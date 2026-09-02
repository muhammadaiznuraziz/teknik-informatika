"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus } from "lucide-react";
import { TabType } from "../../types";
import { useLanguage } from "../../context/LanguageContext";

interface FAQItem {
  id: string;
  number: string;
  question: string;
  answer: string;
}

interface FAQProps {
  setActiveTab?: (tab: TabType) => void;
}

export const FAQ: React.FC<FAQProps> = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { t } = useLanguage();

  const faqItems: FAQItem[] = [
    {
      id: "01",
      number: "01",
      question: t("faq.q1"),
      answer: t("faq.a1"),
    },
    {
      id: "02",
      number: "02",
      question: t("faq.q2"),
      answer: t("faq.a2"),
    },
    {
      id: "03",
      number: "03",
      question: t("faq.q3"),
      answer: t("faq.a3"),
    },
    {
      id: "04",
      number: "04",
      question: t("faq.q4"),
      answer: t("faq.a4"),
    },
  ];

  return (
    <section className="py-20 md:py-32 bg-white text-zinc-900 transition-colors duration-300 relative overflow-hidden">
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Title Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 md:mb-24"
        >
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-primary tracking-tight font-display flex flex-col lg:flex-row lg:items-center gap-3 lg:gap-4">
            <span>{t("faq.title")}</span>
            <span className="hidden lg:inline text-primary/40">—</span>
            <span className="bg-primary text-white px-4 py-2 border-2 border-primary rounded-2xl text-xl sm:text-2xl md:text-3xl font-bold tracking-normal shadow-lg font-display">
              {t("faq.subtitle")}
            </span>
          </h2>
        </motion.div>

        {/* Editorial Full-Width Accordion List */}
        <div className="w-full border-t border-zinc-200 divide-y divide-zinc-200">
          {faqItems.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div
                key={faq.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.07,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="border-b border-zinc-200 relative group"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                  className="w-full py-8 md:py-12 flex items-center justify-between text-left gap-4 cursor-pointer focus:outline-none"
                >
                  <div className="flex items-baseline gap-6 sm:gap-12 md:gap-20 w-full overflow-hidden">
                    {/* Number Index */}
                    <span className="text-xs sm:text-sm font-display font-bold tracking-wider text-zinc-400 shrink-0 pt-2">
                      {faq.number}
                    </span>

                    {/* Oversized Typography with Clipping Effect */}
                    <div className="overflow-hidden py-1 w-full">
                      <span
                        className={`block font-display font-extrabold tracking-tight uppercase transition-colors duration-500 ${
                          isOpen
                            ? "text-zinc-900"
                            : "text-[#D0D0D0] group-hover:text-primary"
                        }`}
                        style={{
                          fontSize: "clamp(2.2rem, 6.5vw, 6.5rem)",
                          lineHeight: 0.85,
                          letterSpacing: "-0.06em",
                        }}
                      >
                        {faq.question}
                      </span>
                    </div>
                  </div>

                  {/* Plus / Times Icon Indicator */}
                  <div className="shrink-0 pl-4 flex items-center justify-center">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isOpen
                          ? "rotate-45 text-zinc-900 bg-zinc-100"
                          : "text-zinc-400 group-hover:translate-x-1 group-hover:text-zinc-700"
                      }`}
                    >
                      <Plus className="w-5 h-5" />
                    </div>
                  </div>
                </button>

                {/* Smooth Editorial Accordion Answer Container */}
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      id={`faq-answer-${index}`}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{
                        duration: 0.6,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="overflow-hidden"
                    >
                      <div className="pb-12 pt-2 pl-12 sm:pl-20 md:pl-32 pr-12 sm:pr-20 max-w-4xl">
                        <motion.p
                          initial={{ opacity: 0, y: 15 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: 0.5,
                            delay: 0.1,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="text-sm sm:text-base md:text-lg text-zinc-600 leading-relaxed font-display font-normal"
                        >
                          {faq.answer}
                        </motion.p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
