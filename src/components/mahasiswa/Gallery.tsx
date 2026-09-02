"use client";

import React, { useState } from "react";
import HoverRevealCards, { CardItem } from "../ui/cards";
import { TabType } from "../../types";
import GalleryModal from "./GalleryModal";
import { useLanguage } from "../../context/LanguageContext";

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
  const { t } = useLanguage();

  return (
    <section id="gallery" className="py-16 md:py-24 bg-surface transition-colors duration-300 relative">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Gallery */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-10 sm:mb-14">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-foreground tracking-tight font-display">
            {t("galeri.title")}
          </h2>
          <p className="text-xs sm:text-sm text-muted font-display">
            {t("galeri.desc")}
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
              onClick={() => {
                setActiveTab("mahasiswa");
                setTimeout(() => {
                  const el = document.getElementById("gallery");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }, 100);
              }}
              className="px-7 py-3.5 rounded-full bg-primary/90 text-white text-sm font-bold shadow-lg shadow-primary/20 hover:bg-primary transition-all cursor-pointer inline-flex items-center gap-2 group"
            >
              <span>{t("galeri.btnMore")}</span>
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
