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
      className="py-12 sm:py-16 md:py-20 bg-gradient-to-b from-[#fefcfa] to-white dark:from-slate-950 dark:to-slate-900 w-full scroll-mt-20 relative overflow-hidden transition-colors duration-200"
    >
      {/* Header teks */}
      <div className="w-full px-4 sm:px-6 md:px-8 mb-8 sm:mb-10 text-center">
        <h2 className="text-[50px] font-bold leading-[0.98] tracking-[-0.07em] text-foreground sm:text-[56px] sm:font-extrabold md:text-[72px]">
          Fasilitas
        </h2>
        <p className="mt-3 text-xs sm:text-sm md:text-base text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Eksplorasi infrastruktur penunjang operasional berbasis interaktif
          modern untuk mendukung ekosistem riset dan praktikum mahasiswa.
        </p>
      </div>

      {/* Grid container */}
      <div className="w-full px-4 sm:px-6 md:px-8 pb-6">
        <div className="min-h-[60vh] sm:min-h-[70vh] md:min-h-[75vh] w-full">
          <LayoutGrid cards={facilityCards} />
        </div>
      </div>

      {setActiveTab && (
        <div className="mt-10 text-center px-4 relative z-10">
          <button
            onClick={() => setActiveTab("profil")}
            className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm font-bold text-slate-900 dark:text-white hover:border-primary dark:hover:border-amber-400 transition-all duration-300 shadow-xs hover:shadow-md cursor-pointer active:scale-98"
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
    <div>
      <span className="px-3 py-1 bg-amber-500 text-slate-950 text-[10px] sm:text-xs font-bold rounded-full uppercase tracking-wider">
        Laboratorium Utama
      </span>
      <p className="font-bold text-base sm:text-xl md:text-3xl text-white mt-2 leading-tight">
        Lab Rekayasa Perangkat Lunak (RPL)
      </p>
      <p className="font-normal text-xs sm:text-sm md:text-base my-2 sm:my-3 max-w-lg text-neutral-200 leading-relaxed">
        Dilengkapi 40 Unit PC Super Workstation (Intel Core i7 13th Gen, 32GB
        RAM DDR5, NVMe 1TB) untuk praktikum Web, Mobile, dan AI.
      </p>
    </div>
  );
};

const SkeletonCyberLab = () => {
  return (
    <div>
      <span className="px-3 py-1 bg-blue-500 text-white text-[10px] sm:text-xs font-bold rounded-full uppercase tracking-wider">
        Riset & Keamanan
      </span>
      <p className="font-bold text-base sm:text-xl md:text-3xl text-white mt-2 leading-tight">
        Lab Cyber Security & Network
      </p>
      <p className="font-normal text-xs sm:text-sm md:text-base my-2 sm:my-3 max-w-lg text-neutral-200 leading-relaxed">
        Pusat simulasi pertahanan jaringan komputer, ethical hacking, dan
        infrastruktur cloud mandiri berkecepatan tinggi.
      </p>
    </div>
  );
};

const SkeletonCoworking = () => {
  return (
    <div>
      <span className="px-3 py-1 bg-emerald-500 text-white text-[10px] sm:text-xs font-bold rounded-full uppercase tracking-wider">
        Kolaborasi Mahasiswa
      </span>
      <p className="font-bold text-base sm:text-xl md:text-3xl text-white mt-2 leading-tight">
        Co-working Space & Lounge
      </p>
      <p className="font-normal text-xs sm:text-sm md:text-base my-2 sm:my-3 max-w-lg text-neutral-200 leading-relaxed">
        Ruang diskusi terbuka bagi mahasiswa untuk membangun startup,
        mengerjakan project kolaboratif, dan mentoring bersama dosen.
      </p>
    </div>
  );
};

const SkeletonRooftop = () => {
  return (
    <div>
      <span className="px-3 py-1 bg-purple-500 text-white text-[10px] sm:text-xs font-bold rounded-full uppercase tracking-wider">
        Area Rekreasi
      </span>
      <p className="font-bold text-base sm:text-xl md:text-3xl text-white mt-2 leading-tight">
        Kantin & Rooftop Garden
      </p>
      <p className="font-normal text-xs sm:text-sm md:text-base my-2 sm:my-3 max-w-lg text-neutral-200 leading-relaxed">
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
