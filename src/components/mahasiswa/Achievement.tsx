"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ArrowUpRight } from "lucide-react";
import { TabType } from "../../types";
import { useLanguage } from "../../context/LanguageContext";
import { fadeUp, staggerContainer, VIEWPORT_ONCE } from "../../lib/motion";

interface AchievementItem {
  id: string;
  title: string;
  studentName: string;
  category: string;
  level: string;
  year: string;
  description: string;
  image: string;
}

interface AchievementProps {
  previewMode?: boolean;
  setActiveTab?: (tab: TabType) => void;
}

export const Achievement: React.FC<AchievementProps> = ({
  previewMode = false,
  setActiveTab,
}) => {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");
  const [searchQuery] = useState<string>("");
  const [activeModalItem, setActiveModalItem] =
    useState<AchievementItem | null>(null);

  // State untuk melacak card mana yang sedang "expanded" (efek interaktif seperti di referensi gambar)
  const [expandedCardId, setExpandedCardId] = useState<string | null>(null);

  const achievements: AchievementItem[] = [
    {
      id: "1",
      title: "Juara 1 Hackathon Nasional Gemastik",
      studentName: "Ahmad Fauzi & Tim",
      category: "Nasional",
      level: "Nasional",
      year: "2021",
      description:
        "Mengembangkan sistem AI pintar untuk deteksi dini bencana alam berbasis citra satelit dengan akurasi tinggi.",
      image:
        "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "2",
      title: "Medali Emas International Web Dev Competition",
      studentName: "Siti Rahmawati",
      category: "Internasional",
      level: "Internasional",
      year: "2022",
      description:
        "Membangun platform e-commerce hijau yang berfokus pada efisiensi jejak karbon digital bagi pelaku UMKM global.",
      image:
        "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "3",
      title: "Finalis Lomba Inovasi Digital Mahasiswa (LIDM)",
      studentName: "Rizky Pratama",
      category: "Nasional",
      level: "Nasional",
      year: "2023",
      description:
        "Inovasi aplikasi pendidikan inklusif berbasis kecerdasan buatan bagi penyandang disabilitas rungu.",
      image:
        "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "4",
      title: "Juara 1 Pekan Kreativitas Mahasiswa (PKM-KC)",
      studentName: "Tim Robotika UM Cirebon",
      category: "Nasional",
      level: "Nasional",
      year: "2024",
      description:
        "Perancangan robot otonom berbasis IoT untuk pembersihan sampah permukaan air sungai secara otomatis.",
      image:
        "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "5",
      title: "Best Paper Award IEEE International Conference",
      studentName: "Dewi Lestari",
      category: "Internasional",
      level: "Internasional",
      year: "2025",
      description:
        "Riset mendalam mengenai keamanan siber dan mitigasi ancaman pada arsitektur cloud computing modern.",
      image:
        "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=800&q=80",
    },
  ];

  const categoryValues = {
    Semua: t("prestasi.catAll"),
    Internasional: t("prestasi.catInt"),
    Nasional: t("prestasi.catNas"),
    Regional: t("prestasi.catReg"),
  };

  const filteredAchievements = achievements.filter((item) => {
    const matchesCategory =
      selectedCategory === "Semua" || item.category === selectedCategory;
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.studentName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const displayAchievements = previewMode
    ? filteredAchievements.slice(0, 4)
    : filteredAchievements;

  const categoryKeys = ["Semua", "Internasional", "Nasional", "Regional"];

  return (
    <section className="py-20 md:py-32 bg-background transition-colors duration-300 relative overflow-hidden">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Section */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 border-b border-foreground/15 pb-8"
        >
          <div className="max-w-xl">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-foreground tracking-tight font-display uppercase leading-[1.1]">
              {t("prestasi.title")}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-muted font-display">
              {t("prestasi.subtitle")}
            </p>
          </div>

          {/* Filter Controls */}
          {!previewMode && (
            <div className="flex flex-wrap items-center gap-2">
              {categoryKeys.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? "bg-primary text-background shadow-md"
                      : "bg-surface text-muted hover:text-foreground border border-foreground/10"
                  }`}
                >
                  {categoryValues[cat as keyof typeof categoryValues]}
                </button>
              ))}
            </div>
          )}
        </motion.div>

        {/* Achievement Interactive Cards Grid (Sesuai Referensi Gambar) */}
        {displayAchievements.length === 0 ? (
          <div className="text-center py-20 bg-surface rounded-3xl border border-foreground/15">
            <h3 className="text-sm font-bold text-foreground font-display">
              {t("prestasi.empty")}
            </h3>
          </div>
        ) : (
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-start"
          >
            {displayAchievements.map((item) => {
              const isExpanded = expandedCardId === item.id;

              return (
                <motion.div
                  key={item.id}
                  layout
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => setExpandedCardId(isExpanded ? null : item.id)}
                  className="group relative rounded-[2.5rem] bg-surface border-2 border-foreground/15 shadow-md hover:border-primary transition-all cursor-pointer overflow-hidden p-3"
                >
                  {/* Container Gambar Atas dengan Lengkungan Khas Referensi */}
                  <div className="relative h-48 sm:h-56 w-full rounded-[2rem] overflow-hidden bg-background">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                    {/* Tombol Aksi Bulat di Pojok Kanan Atas Gambar */}
                    <div
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveModalItem(item);
                      }}
                      className="absolute top-4 right-4 w-10 h-10 rounded-full bg-background/90 backdrop-blur-md text-foreground flex items-center justify-center shadow-lg hover:bg-primary hover:text-background transition-all"
                      title="Detail Prestasi"
                    >
                      <ArrowUpRight className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Bagian Konten Kartu Bawah */}
                  <div className="p-5 sm:p-6 space-y-4">
                    {/* Meta info status & waktu */}
                    <div className="flex items-center gap-2 text-xs font-semibold text-muted font-mono">
                      <span>{item.year}</span>
                      <span>•</span>
                      <span className="px-2.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 text-[10px] font-bold uppercase tracking-wider">
                        {item.category}
                      </span>
                    </div>

                    {/* Judul Utama */}
                    <h3 className="text-lg sm:text-xl font-extrabold text-foreground font-display leading-snug group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>

                    {/* Transisi Animasi Deskripsi Ketika Card Diklik/Di-expand */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{
                            duration: 0.3,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="overflow-hidden space-y-3 pt-1 border-t border-foreground/10"
                        >
                          <p className="text-xs sm:text-sm text-muted leading-relaxed font-display">
                            {item.description}
                          </p>
                          <div className="pt-1">
                            <span className="text-xs font-bold text-foreground block">
                              Perwakilan:
                            </span>
                            <span className="text-xs text-primary font-semibold">
                              {item.studentName}
                            </span>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Footer Kartu (Nama Mahasiswa / Indikator) */}
                    <div className="pt-2 flex items-center justify-between text-xs font-semibold text-foreground">
                      <span className="truncate max-w-[200px] text-muted">
                        {item.studentName}
                      </span>
                      <span className="text-[11px] font-mono text-primary font-bold underline underline-offset-4">
                        {isExpanded ? "Tutup" : "Lihat Detail"}
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        )}

        {/* Preview mode button */}
        {previewMode && setActiveTab && (
          <div className="mt-12 text-center">
            <button
              onClick={() => setActiveTab("mahasiswa")}
              className="px-7 py-3.5 rounded-full bg-primary text-background text-sm font-black tracking-widest uppercase shadow-lg hover:opacity-90 transition-all cursor-pointer font-display"
            >
              {t("prestasi.btnMore")}
            </button>
          </div>
        )}
      </div>

      {/* MODAL POPUP DETAIL PRESTASI */}
      {activeModalItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/80 backdrop-blur-md animate-fadeIn"
          onClick={() => setActiveModalItem(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-2xl bg-background border border-foreground/15 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header Image */}
            <div className="relative h-56 sm:h-64 w-full bg-surface">
              <img
                src={activeModalItem.image}
                alt={activeModalItem.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-transparent to-transparent" />

              {/* Close Button */}
              <button
                onClick={() => setActiveModalItem(null)}
                className="absolute top-4 right-4 p-2 rounded-xl bg-background text-foreground hover:bg-primary hover:text-background transition-colors cursor-pointer border border-foreground/10 shadow-md"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Badge on Image */}
              <div className="absolute bottom-4 left-6">
                <span className="px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider bg-primary text-background shadow-md font-mono">
                  {activeModalItem.category} • {activeModalItem.year}
                </span>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8 overflow-y-auto space-y-4">
              <div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-foreground font-display">
                  {activeModalItem.title}
                </h3>
                <p className="mt-1.5 text-sm font-semibold text-primary font-display">
                  {activeModalItem.studentName}
                </p>
              </div>

              <div className="border-t border-foreground/10 pt-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-muted mb-2 font-display">
                  {t("prestasi.modalDesc")}
                </h4>
                <p className="text-sm text-foreground/90 leading-relaxed font-display">
                  {activeModalItem.description}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
};

export default Achievement;
