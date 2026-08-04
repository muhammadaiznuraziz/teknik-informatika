"use client";

import React, { useState } from "react";
import HoverRevealCards, { CardItem } from "../ui/cards";
import { Image as ImageIcon } from "lucide-react";
import { TabType } from "../../types";
import GalleryModal from "./GalleryModal";

const galleryItems: CardItem[] = [
  {
    id: 1,
    title: "Laboratorium Komputasi & Jaringan",
    subtitle: "Fasilitas Utama",
    imageUrl: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=2000&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Workshop Pemrograman & AI",
    subtitle: "Kegiatan Akademik",
    imageUrl: "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=2000&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Showcase Capstone Project Mahasiswa",
    subtitle: "Karya Inovasi",
    imageUrl: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2000&auto=format&fit=crop",
  },
  {
    id: 4,
    title: "Kolaborasi Riset & Pengabdian",
    subtitle: "Kemahasiswaan",
    imageUrl: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?q=80&w=2000&auto=format&fit=crop",
  },
];

interface GalleryProps {
  setActiveTab?: (tab: TabType) => void;
}

export const Gallery: React.FC<GalleryProps> = ({ setActiveTab }) => {
  const [selectedItem, setSelectedItem] = useState<CardItem | null>(null);

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Gallery */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-100 text-[#800000] text-xs font-bold uppercase tracking-wider">
            <ImageIcon className="w-4 h-4" />
            Galeri & Dokumentasi
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111111] tracking-tight">
            Eksplorasi Lingkungan & <span className="text-[#800000]">Aktivitas Kampus</span>
          </h2>
          <p className="text-gray-600 text-sm sm:text-base">
            Saksikan atmosfer belajar, fasilitas modern, serta karya kreatif mahasiswa Teknik Informatika UM Cirebon.
          </p>
        </div>

        {/* Hover Reveal Cards Component Integration */}
        <HoverRevealCards
          items={galleryItems}
          onCardClick={(item) => setSelectedItem(item)}
        />

        {setActiveTab && (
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

        {/* Gallery Item Modal */}
        <GalleryModal
          item={selectedItem}
          isOpen={!!selectedItem}
          onClose={() => setSelectedItem(null)}
        />

      </div>
    </section>
  );
};

export default Gallery;
