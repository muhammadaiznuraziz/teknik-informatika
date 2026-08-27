"use client";

import React from "react";
import { motion } from "motion/react";
import { Cpu, ShieldCheck, TrendingUp, Users, Award, Zap } from "lucide-react";
import { TabType } from "../../types";

interface WhyInformaticsProps {
  setActiveTab?: (tab: TabType) => void;
}

export const WhyInformatics: React.FC<WhyInformaticsProps> = ({
  setActiveTab,
}) => {
  const benefits = [
    {
      icon: <Cpu className="w-6 h-6 text-primary" />,
      title: "Kurikulum Berbasis Industri & AI",
      description:
        "Materi perkuliahan dirancang adaptif mengikuti perkembangan teknologi mutakhir, mencakup Software Engineering, Artificial Intelligence, dan Cloud Computing.",
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-primary" />,
      title: "Fasilitas Lab Super Workstation",
      description:
        "Akses penuh ke laboratorium komputer berperforma tinggi dengan spesifikasi GPU dan RAM besar untuk mendukung riset praktikum secara maksimal.",
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-primary" />,
      title: "Peluang Karir Global & Tinggi",
      description:
        "Lulusan dibekali sertifikasi kompetensi industri dan portofolio nyata untuk langsung bersaing di pasar kerja nasional maupun multinasional.",
    },
    {
      icon: <Users className="w-6 h-6 text-primary" />,
      title: "Ekosistem Kolaborasi & Startup",
      description:
        "Wadah inkubator bisnis, komunitas riset mahasiswa (HIMASANTIK), serta mentoring langsung bersama praktisi IT berpengalaman.",
    },
    {
      icon: <Award className="w-6 h-6 text-primary" />,
      title: "Akreditasi Unggul & Prestasi",
      description:
        "Program studi dengan rekam jejak juara kompetisi tingkat nasional serta standar mutu akademik yang terakreditasi resmi.",
    },
    {
      icon: <Zap className="w-6 h-6 text-primary" />,
      title: "Program MBKM & Magang Industri",
      description:
        "Fasilitas konversi SKS melalui program Merdeka Belajar Kampus Merdeka di perusahaan teknologi ternama sebelum lulus.",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-background transition-colors duration-300 relative overflow-hidden">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-3"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-foreground tracking-tight font-display">
            Mengapa Memilih{" "}
            <span className="text-primary">Teknik Informatika UMC</span>?
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-muted font-display leading-relaxed">
            Investasi masa depan terbaik untuk membangun karier profesional di
            era transformasi digital dan kecerdasan buatan.
          </p>
        </motion.div>

        {/* Benefits Grid with Staggered Animation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {benefits.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-surface border border-border/80 rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-sm hover:shadow-xl hover:border-primary/50 transition-all duration-300 group"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-background border border-border flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-inner">
                  {item.icon}
                </div>
                <h3 className="text-base sm:text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors font-display">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-muted leading-relaxed font-display">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Action Button */}
        {setActiveTab && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-12 text-center"
          >
            <button
              onClick={() => setActiveTab("profil")}
              className="px-7 py-3.5 rounded-full bg-primary/90 text-white text-sm font-bold shadow-lg shadow-primary/20 hover:bg-primary transition-all cursor-pointer inline-flex items-center gap-2 group"
            >
              <span>Pelajari Profil Selengkapnya</span>
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default WhyInformatics;
