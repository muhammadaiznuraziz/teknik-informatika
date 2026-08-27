"use client";
import React from "react";
import { LayoutGrid } from "../ui/layout-grid";
import { TabType } from "../../types";

interface FasilitasProps {
  setActiveTab?: (tab: TabType) => void;
}

export function Fasilitas({ setActiveTab }: FasilitasProps) {
  return (
    <section
      id="fasilitas"
      className="py-16 md:py-24 bg-surface w-full scroll-mt-20 relative overflow-hidden transition-colors duration-300"
    >
      {/* Header teks */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 sm:mb-14 text-center">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground font-display">
          Fasilitas & <span className="text-primary/90">Infrastruktur</span>
        </h2>
        <p className="mt-3 text-xs sm:text-sm md:text-base text-muted max-w-2xl mx-auto leading-relaxed font-display">
          Eksplorasi infrastruktur penunjang operasional berbasis interaktif
          modern untuk mendukung ekosistem riset dan praktikum mahasiswa.
        </p>
      </div>

      {/* Grid container */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-6">
        <div className="min-h-[50vh] sm:min-h-[65vh] md:min-h-[75vh] w-full">
          <LayoutGrid cards={facilityCards} />
        </div>
      </div>

      {setActiveTab && (
        <div className="mt-12 text-center relative z-10">
          <button
            onClick={() => setActiveTab("fasilitas")}
            className="px-7 py-3.5 rounded-full bg-primary/90 text-white text-sm font-bold shadow-lg shadow-primary/20 hover:bg-primary transition-all cursor-pointer inline-flex items-center gap-2 group"
          >
            <span>Lihat Selengkapnya</span>
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </button>
        </div>
      )}
    </section>
  );
}

const SkeletonLabRPL = () => {
  return (
    <div className="font-display">
      <span className="px-3 py-1 bg-amber-500 text-slate-950 text-[10px] sm:text-xs font-bold rounded-xl uppercase tracking-wider shadow-sm">
        Laboratorium Utama
      </span>
      <p className="font-extrabold text-base sm:text-xl md:text-3xl text-white mt-3 leading-tight">
        Lab Rekayasa Perangkat Lunak (RPL)
      </p>
      <p className="font-normal text-xs sm:text-sm md:text-base my-2 sm:my-3 max-w-lg text-slate-200 leading-relaxed">
        Dilengkapi 40 Unit PC Super Workstation (Intel Core i7 13th Gen, 32GB
        RAM DDR5, NVMe 1TB) untuk praktikum Web, Mobile, dan AI.
      </p>
    </div>
  );
};

const SkeletonCyberLab = () => {
  return (
    <div className="font-display">
      <span className="px-3 py-1 bg-blue-500 text-white text-[10px] sm:text-xs font-bold rounded-xl uppercase tracking-wider shadow-sm">
        Riset & Keamanan
      </span>
      <p className="font-extrabold text-base sm:text-xl md:text-3xl text-white mt-3 leading-tight">
        Lab Cyber Security & Network
      </p>
      <p className="font-normal text-xs sm:text-sm md:text-base my-2 sm:my-3 max-w-lg text-slate-200 leading-relaxed">
        Pusat simulasi pertahanan jaringan komputer, ethical hacking, dan
        infrastruktur cloud mandiri berkecepatan tinggi.
      </p>
    </div>
  );
};

const SkeletonCoworking = () => {
  return (
    <div className="font-display">
      <span className="px-3 py-1 bg-emerald-500 text-white text-[10px] sm:text-xs font-bold rounded-xl uppercase tracking-wider shadow-sm">
        Kolaborasi Mahasiswa
      </span>
      <p className="font-extrabold text-base sm:text-xl md:text-3xl text-white mt-3 leading-tight">
        Co-working Space & Lounge
      </p>
      <p className="font-normal text-xs sm:text-sm md:text-base my-2 sm:my-3 max-w-lg text-slate-200 leading-relaxed">
        Ruang diskusi terbuka bagi mahasiswa untuk membangun startup,
        mengerjakan project kolaboratif, dan mentoring bersama dosen.
      </p>
    </div>
  );
};

const SkeletonRooftop = () => {
  return (
    <div className="font-display">
      <span className="px-3 py-1 bg-purple-500 text-white text-[10px] sm:text-xs font-bold rounded-xl uppercase tracking-wider shadow-sm">
        Area Rekreasi
      </span>
      <p className="font-extrabold text-base sm:text-xl md:text-3xl text-white mt-3 leading-tight">
        Kantin & Rooftop Garden
      </p>
      <p className="font-normal text-xs sm:text-sm md:text-base my-2 sm:my-3 max-w-lg text-slate-200 leading-relaxed">
        Tempat bersantai yang nyaman dengan pemandangan terbuka untuk
        menyegarkan pikiran di sela-sela jadwal kuliah yang padat.
      </p>
    </div>
  );
};

const facilityCards = [
  {
    id: 1,
    content: <SkeletonLabRPL />,
    className: "md:col-span-2",
    thumbnail: "/kegiatan/lab-komputer.jpg",
  },
  {
    id: 2,
    content: <SkeletonCyberLab />,
    className: "col-span-1",
    thumbnail:
      "https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=3540&auto=format&fit=crop",
  },
  {
    id: 3,
    content: <SkeletonCoworking />,
    className: "col-span-1",
    thumbnail:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=3540&auto=format&fit=crop",
  },
  {
    id: 4,
    content: <SkeletonRooftop />,
    className: "md:col-span-2",
    thumbnail:
      "https://images.unsplash.com/photo-1517502884422-41eaead166d4?q=80&w=3540&auto=format&fit=crop",
  },
];

export default Fasilitas;
