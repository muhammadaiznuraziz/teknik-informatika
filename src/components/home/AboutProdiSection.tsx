import React from "react";
import { motion, Variants } from "framer-motion";
import { TabType } from "../../types";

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

interface AboutProdiSectionProps {
  setActiveTab?: (tab: TabType) => void;
}

export const AboutProdiSection: React.FC<AboutProdiSectionProps> = ({
  setActiveTab,
}) => {
  return (
    <section
      id="about-prodi"
      className="relative overflow-hidden py-24 text-foreground sm:py-32 md:py-36 bg-gradient-to-b from-[#f2a900] via-[#f2a900]/30 to-background dark:from-[#f2a900]/20 dark:via-background/50 dark:to-background"
    >
      <div className="relative z-10 mx-auto max-w-full px-6 text-center">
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
            className="text-[60px] font-bold leading-[0.98] tracking-[-0.07em] text-foreground sm:text-[56px] sm:font-extrabold md:text-[72px]"
          >
            tentang.
          </motion.h1>

          {/* Deskripsi Rata Tengah */}
          <motion.p
            variants={itemVariants}
            className="max-w-[620px] text-[18px] font-normal leading-[1.6] text-gray-700 dark:text-gray-300 sm:text-[20px]"
          >
            Program Studi S1 Teknik Informatika Universitas Muhammadiyah Cirebon
            (UMC) adalah institusi pendidikan tinggi yang berdedikasi untuk
            mencetak lulusan unggul, inovatif, dan berakhlak mulia di bidang
            teknologi informasi. Kami membekali mahasiswa dengan keahlian
            praktis dan teoretis yang relevan dengan kebutuhan industri digital
            masa kini.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutProdiSection;
