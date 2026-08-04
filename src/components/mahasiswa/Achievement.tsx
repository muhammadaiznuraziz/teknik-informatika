"use client";

import React, { useState } from "react";
import { Award, Trophy, Medal, Globe, ArrowUpRight, Search } from "lucide-react";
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

export const Achievement: React.FC<AchievementProps> = ({ previewMode = false, setActiveTab }) => {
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
      description: "Mengembangkan sistem AI pintar untuk deteksi dini bencana alam berbasis citra satelit.",
      image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "2",
      title: "Medali Emas International Web Dev Competition",
      studentName: "Siti Rahmawati",
      category: "Internasional",
      level: "Internasional",
      year: "2025",
      description: "Membangun platform e-commerce hijau yang berfokus pada efisiensi jejak karbon digital.",
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "3",
      title: "Finalis Lomba Inovasi Digital Mahasiswa (LIDM)",
      studentName: "Rizky Pratama",
      category: "Nasional",
      level: "Nasional",
      year: "2024",
      description: "Inovasi aplikasi pendidikan inklusif bagi penyandang disabilitas rungu.",
      image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "4",
      title: "Juara 1 Pekan Kreativitas Mahasiswa (PKM-KC)",
      studentName: "Tim Robotika UM Cirebon",
      category: "Nasional",
      level: "Nasional",
      year: "2024",
      description: "Perancangan robot otonom pembersih sampah permukaan air sungai otomatis.",
      image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "5",
      title: "Best Paper Award IEEE International Conference",
      studentName: "Dewi Lestari",
      category: "Internasional",
      level: "Internasional",
      year: "2024",
      description: "Riset mendalam mengenai keamanan siber pada arsitektur cloud computing modern.",
      image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "6",
      title: "Juara 2 UI/UX Design Competition Regional Jawa",
      studentName: "Fajar Sidik",
      category: "Regional",
      level: "Regional",
      year: "2024",
      description: "Redesign aplikasi layanan publik daerah untuk meningkatkan kemudahan akses warga.",
      image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=80",
    },
  ];

  const filteredAchievements = achievements.filter((item) => {
    const matchesCategory = selectedCategory === "Semua" || item.category === selectedCategory;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.studentName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const displayAchievements = previewMode ? filteredAchievements.slice(0, 3) : filteredAchievements;

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-100 text-[#800000] text-xs font-bold uppercase tracking-wider">
            <Trophy className="w-4 h-4" />
            Prestasi Mahasiswa
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111111] tracking-tight">
            Bukti Nyata <span className="text-[#800000]">Keunggulan</span> Akademik & Inovasi
          </h2>
          <p className="text-gray-600 text-sm sm:text-base">
            Deretan pencapaian gemilang mahasiswa Teknik Informatika UM Cirebon di kancah regional, nasional, hingga internasional.
          </p>
        </div>

        {/* Stats Highlight Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm text-center">
            <div className="text-3xl sm:text-4xl font-black text-[#800000] mb-1">50+</div>
            <div className="text-xs sm:text-sm font-semibold text-gray-500 uppercase tracking-wider">Total Prestasi</div>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm text-center">
            <div className="text-3xl sm:text-4xl font-black text-[#800000] mb-1">15+</div>
            <div className="text-xs sm:text-sm font-semibold text-gray-500 uppercase tracking-wider">Skala Internasional</div>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm text-center">
            <div className="text-3xl sm:text-4xl font-black text-[#800000] mb-1">30+</div>
            <div className="text-xs sm:text-sm font-semibold text-gray-500 uppercase tracking-wider">Juara Nasional</div>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm text-center">
            <div className="text-3xl sm:text-4xl font-black text-[#800000] mb-1">100%</div>
            <div className="text-xs sm:text-sm font-semibold text-gray-500 uppercase tracking-wider">Dukungan Kampus</div>
          </div>
        </div>

        {/* Filter & Search Controls */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            {["Semua", "Internasional", "Nasional", "Regional"].map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 ${
                  selectedCategory === category
                    ? "bg-[#800000] text-white shadow-md shadow-red-900/20"
                    : "bg-white text-gray-600 border border-gray-200 hover:bg-gray-100"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Cari prestasi / mahasiswa..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-gray-200 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-[#800000] transition-colors shadow-sm"
            />
          </div>
        </div>

        {/* Achievement Grid */}
        {displayAchievements.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-gray-100 shadow-sm">
            <Award className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <h3 className="text-base font-bold text-gray-800">Prestasi tidak ditemukan</h3>
            <p className="text-xs text-gray-500 mt-1">Coba gunakan kata kunci atau kategori lain.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayAchievements.map((item) => (
              <div
                key={item.id}
                className="group bg-white rounded-2xl border border-gray-200/80 overflow-hidden shadow-sm hover:shadow-xl hover:border-red-900/30 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Image Thumbnail Container */}
                  <div className="relative h-48 w-full overflow-hidden bg-gray-100">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />
                    
                    {/* Badge on Top of Image */}
                    <div className="absolute top-3 left-3 flex items-center justify-between w-[calc(100%-1.5rem)]">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wider backdrop-blur-md text-white shadow-sm ${
                          item.category === "Internasional"
                            ? "bg-[#004888]/90"
                            : item.category === "Nasional"
                            ? "bg-[#800000]/90"
                            : "bg-amber-700/90"
                        }`}
                      >
                        {item.category === "Internasional" ? <Globe className="w-3.5 h-3.5" /> : <Medal className="w-3.5 h-3.5" />}
                        {item.level}
                      </span>
                      <span className="text-xs font-bold text-white bg-black/40 backdrop-blur-md px-2.5 py-1 rounded-md">
                        {item.year}
                      </span>
                    </div>
                  </div>

                  {/* Content Info */}
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-[#111111] group-hover:text-[#800000] transition-colors mb-2 leading-snug line-clamp-2">
                      {item.title}
                    </h3>
                    <div className="text-xs font-semibold text-[#800000] mb-3">
                      {item.studentName}
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed line-clamp-3 mb-4">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Footer Action Card */}
                <div className="px-6 pb-6 pt-0">
                  <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-gray-500 group-hover:text-[#800000] transition-colors">
                    <span>Teknik Informatika UM Cirebon</span>
                    <div className="w-8 h-8 rounded-full bg-gray-50 group-hover:bg-[#800000] group-hover:text-white flex items-center justify-center transition-all duration-200">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Preview mode Lihat Selengkapnya button */}
        {previewMode && setActiveTab && (
          <div className="mt-12 text-center">
            <button
              onClick={() => setActiveTab("mahasiswa")}
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm font-bold text-slate-900 dark:text-white hover:border-primary dark:hover:border-amber-400 transition-all duration-300 shadow-xs hover:shadow-md cursor-pointer active:scale-98"
            >
              <span>Lihat Selengkapnya</span>
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </button>
          </div>
        )}

      </div>
    </section>
  );
};

export default Achievement;
