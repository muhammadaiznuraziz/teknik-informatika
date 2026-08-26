import React, { useState } from "react";
import { Award, Medal, Globe, ArrowUpRight, Search, X } from "lucide-react";
import { TabType } from "../../types";

interface AchievementItem {
  id: string;
  title: string;
  studentName: string;
  category: "Internasional" | "Nasional" | "Regional";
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
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const achievements: AchievementItem[] = [
    {
      id: "1",
      title: "Juara 1 Hackathon Nasional Gemastik",
      studentName: "Ahmad Fauzi & Tim",
      category: "Nasional",
      level: "Nasional",
      year: "2025",
      description:
        "Mengembangkan sistem AI pintar untuk deteksi dini bencana alam berbasis citra satelit.",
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
        "Membangun platform e-commerce hijau yang berfokus pada efisiensi jejak karbon digital.",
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
        "Inovasi aplikasi pendidikan inklusif bagi penyandang disabilitas rungu.",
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
        "Perancangan robot otonom pembersih sampah permukaan air sungai otomatis.",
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
        "Riset mendalam mengenai keamanan siber pada arsitektur cloud computing modern.",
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
        "Redesign aplikasi layanan publik daerah untuk meningkatkan kemudahan akses warga.",
      image:
        "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=80",
    },
  ];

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

  const categories = ["Semua", "Internasional", "Nasional", "Regional"];

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-8">
        {/* Header Section */}
        <div className="flex flex-col mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold text-foreground tracking-tight">
            Bukti Nyata Keunggulan Akademik & Inovasi
          </h2>
          <p className="mt-2 text-muted max-w-lg">
            Prestasi mahasiswa Teknik Informatika UMC di berbagai tingkat.
          </p>
        </div>

        {/* Filter Controls */}
        {!previewMode && (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? "bg-primary/90 text-white"
                      : "bg-surface text-muted hover:bg-slate-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Achievement Grid */}
        {displayAchievements.length === 0 ? (
          <div className="text-center py-20 bg-surface rounded-2xl border border-slate-100">
            <h3 className="text-sm font-bold text-foreground">
              Prestasi tidak ditemukan
            </h3>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayAchievements.map((item) => (
              <div
                key={item.id}
                className="relative rounded-2xl overflow-hidden h-[320px] sm:h-[400px] flex flex-col justify-end cursor-pointer group"
              >
                {/* Background Image */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Solid Overlay */}
                <div className="absolute inset-0 bg-slate-900/70" />

                {/* Content */}
                <div className="relative z-10 p-6 text-white flex flex-col">
                  <div className="mb-3">
                    <span
                      className={`inline-block px-3 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${
                        item.category === "Internasional"
                          ? "bg-secondary"
                          : item.category === "Nasional"
                            ? "bg-primary/90"
                            : "bg-accent"
                      }`}
                    >
                      {item.level}
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold leading-snug mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xs font-medium text-white/90">
                    {item.studentName}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Preview mode button */}
        {previewMode && setActiveTab && (
          <div className="mt-12 text-center">
            <button
              onClick={() => setActiveTab("mahasiswa")}
              className="px-6 py-3 rounded-lg bg-primary/90 text-white text-sm font-bold hover:bg-primary-light transition cursor-pointer"
            >
              Lihat Selengkapnya
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Achievement;

