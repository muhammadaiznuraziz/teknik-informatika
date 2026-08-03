import React from "react";
import { motion, Variants } from "framer-motion";

// Framer Motion Variants untuk Fade-In dan TranslateY halus
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

export const AboutProdiSection: React.FC = () => {
  return (
    <section
      id="about-prodi"
      className="relative overflow-hidden bg-background py-28 text-foreground sm:py-36 md:py-40"
    >
      <div className="relative z-10 mx-auto max-w-[700px] px-6 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="flex flex-col items-center space-y-6"
        >
          {/* Headline Utama dengan Spesifikasi Tipografi Geist */}
          <motion.h1
            variants={itemVariants}
            className="text-[40px] font-bold leading-[0.98] tracking-[-0.07em] text-foreground sm:text-[56px] sm:font-extrabold md:text-[72px]"
          >
            Code. Create. Innovate.
          </motion.h1>

          {/* Deskripsi Rata Tengah */}
          <motion.p
            variants={itemVariants}
            className="max-w-[620px] text-[18px] font-normal leading-[1.6] text-gray-500 sm:text-[20px]"
          >
            Program Studi Teknik Informatika membentuk talenta digital yang
            inovatif, adaptif, dan siap menghadapi tantangan industri melalui
            pendidikan, riset, dan kolaborasi.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};
