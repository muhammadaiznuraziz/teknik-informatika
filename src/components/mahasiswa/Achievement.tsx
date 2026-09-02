"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { X, Award } from "lucide-react";
import { TabType } from "../../types";
import { useLanguage } from "../../context/LanguageContext";
import { fadeUp, fadeUpSm, staggerContainer, VIEWPORT_ONCE } from "../../lib/motion";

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

  const achievements: AchievementItem[] = [
    {
      id: "1",
      title: "Juara 1 Hackathon Nasional Gemastik",
      studentName: "Ahmad Fauzi & Tim",
      category: "Nasional",
      level: "Nasional",
      year: "2025",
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
      year: "2025",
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
      year: "2024",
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
      year: "2024",
      description:
        "Riset mendalam mengenai keamanan siber dan mitigasi ancaman pada arsitektur cloud computing modern.",
      image:
        "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "6",
      title: "Juara 2 UI/UX Design Competition Regional Jawa",
      studentName: "Fajar Sidik",
      category: "Regional",
      level: "Regional",
      year: "2024",
      description:
        "Redesign total aplikasi layanan publik daerah untuk meningkatkan kemudahan akses informasi warga.",
      image:
        "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=80",
    },
  ];

  // Category keys mapping for filter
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
    <section className="py-16 md:py-24 bg-surface transition-colors duration-300 relative">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="flex flex-col mb-10 sm:mb-12"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-foreground tracking-tight font-display">
            {t("prestasi.title")}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-muted max-w-2xl font-display">
            {t("prestasi.subtitle")}
          </p>
        </motion.div>

        {/* Filter Controls */}
        {!previewMode && (
          <div className="flex flex-wrap items-center gap-2 mb-8 sm:mb-10">
            {categoryKeys.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-primary/90 text-white shadow-md shadow-primary/20"
                    : "bg-background text-muted hover:text-foreground border border-border"
                }`}
              >
                {categoryValues[cat as keyof typeof categoryValues]}
              </button>
            ))}
          </div>
        )}

        {/* Achievement Grid */}
        {displayAchievements.length === 0 ? (
          <div className="text-center py-20 bg-background rounded-3xl border border-border">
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
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {displayAchievements.map((item) => (
              <motion.div
                key={item.id}
                variants={fadeUpSm}
                whileHover={{ y: -6, scale: 1.01, transition: { duration: 0.22, ease: [0.25, 1, 0.5, 1] } }}
                onClick={() => setActiveModalItem(item)}
                className="relative rounded-3xl overflow-hidden min-h-[350px] sm:min-h-[400px] flex flex-col justify-end cursor-pointer group shadow-lg border border-border/40 transition-shadow"
              >
                {/* Background Image */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Clean Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-slate-950/20" />

                {/* Content */}
                <div className="relative z-10 p-6 sm:p-7 flex flex-col">
                  <div className="mb-3">
                    <span
                      className={`inline-block px-3 py-1 rounded-lg text-[10px] sm:text-xs font-bold uppercase tracking-wider ${
                        item.category === "Internasional"
                          ? "bg-secondary text-slate-950"
                          : item.category === "Nasional"
                            ? "bg-primary/90 text-white"
                            : "bg-accent text-slate-950"
                      }`}
                    >
                      {item.level} • {item.year}
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold leading-snug mb-1 text-white font-display">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm font-medium text-slate-300 font-display">
                    {item.studentName}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Preview mode button */}
        {previewMode && setActiveTab && (
          <div className="mt-12 text-center">
            <button
              onClick={() => setActiveTab("mahasiswa")}
              className="px-7 py-3.5 rounded-full bg-primary/90 text-white text-sm font-bold shadow-lg shadow-primary/20 hover:bg-primary transition-all cursor-pointer"
            >
              {t("prestasi.btnMore")}
            </button>
          </div>
        )}
      </div>

      {/* MODAL POPUP DETAIL PRESTASI */}
      {activeModalItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
          <div
            className="relative w-full max-w-2xl bg-background border border-border rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header Image */}
            <div className="relative h-56 sm:h-64 w-full">
              <img
                src={activeModalItem.image}
                alt={activeModalItem.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent" />

              {/* Close Button */}
              <button
                onClick={() => setActiveModalItem(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-950/60 text-white hover:bg-slate-950 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Badge on Image */}
              <div className="absolute bottom-4 left-6">
                <span className="px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider bg-primary/90 text-white shadow-md">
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
                <p className="mt-1.5 text-sm font-semibold text-primary">
                  {activeModalItem.studentName}
                </p>
              </div>

              <div className="border-t border-border pt-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-muted mb-2">
                  {t("prestasi.modalDesc")}
                </h4>
                <p className="text-sm text-foreground/90 leading-relaxed font-display">
                  {activeModalItem.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Achievement;
