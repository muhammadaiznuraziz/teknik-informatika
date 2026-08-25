"use client";

import React, { useState } from "react";
import HoverRevealCards, { CardItem } from "../ui/cards";
import { Image as ImageIcon } from "lucide-react";
import { TabType } from "../../types";
import GalleryModal from "./GalleryModal";

const galleryItems: CardItem[] = [
  {
    id: 1,
    title: "Laboratorium Komputasi",
    subtitle: "Fasilitas Utama",
    imageUrl: "/kegiatan/lab-komputer.jpg",
  },
  {
    id: 2,
    title: "Pembelajaran Jaringan",
    subtitle: "Kegiatan Akademik",
    imageUrl: "/kegiatan/pembelajaran-jaringan.jpeg",
  },
  {
    id: 3,
    title: "Ujian Tengah Semester",
    subtitle: "Kegiatan Akademik",
    imageUrl: "/kegiatan/uts-mahasiswa.jpg",
  },
  {
    id: 4,
    title: "Seminar Nasional",
    subtitle: "Kegiatan Akademik",
    imageUrl: "/kegiatan/seminar-nasional.jpeg",
  },
  {
    id: 5,
    title: "Seminar Nasional Lanjutan",
    subtitle: "Kegiatan Akademik",
    imageUrl: "/kegiatan/seminar-nasional-2.jpeg",
  },
  {
    id: 6,
    title: "Proses Pembelajaran",
    subtitle: "Kegiatan Akademik",
    imageUrl: "/kegiatan/proses-pembelajaran.jpeg",
  },
  {
    id: 7,
    title: "Pengabdian Desa",
    subtitle: "Kegiatan Akademik",
    imageUrl: "/kegiatan/pengabdian-desa.jpeg",
  },
  {
    id: 8,
    title: "Peta Desa",
    subtitle: "Kegiatan Akademik",
    imageUrl: "/kegiatan/peta-desa.jpeg",
  },
];

interface GalleryProps {
  setActiveTab?: (tab: TabType) => void;
}

export const Gallery: React.FC<GalleryProps> = ({ setActiveTab }) => {
  const [selectedItem, setSelectedItem] = useState<CardItem | null>(null);

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        {/* Header Gallery */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111111] tracking-tight">
            Eksplorasi Lingkungan &{" "}
            <span className="text-[#800000]">Aktivitas Kampus</span>
          </h2>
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
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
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
