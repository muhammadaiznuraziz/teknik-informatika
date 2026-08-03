"use client";
import React from "react";
import { LayoutGrid } from "../ui/layout-grid";

export function Fasilitas() {
  return (
    <section className="py-20 bg-slate-50 dark:bg-slate-950 w-full">
      <div className="max-w-7xl mx-auto px-4 md:px-8 mb-10 text-center">
        <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Fasilitas
        </h2>
        <p className="mt-4 text-base md:text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
          Eksplorasi infrastruktur penunjang operasional berbasis interaktif
          modern untuk mendukung ekosistem riset dan praktikum mahasiswa.
        </p>
      </div>
      <div className="h-[800px] md:h-[900px] w-full">
        <LayoutGrid cards={facilityCards} />
      </div>
    </section>
  );
}

const SkeletonLabRPL = () => {
  return (
    <div>
      <span className="px-3 py-1 bg-amber-500 text-slate-950 text-xs font-bold rounded-full uppercase tracking-wider">
        Laboratorium Utama
      </span>
      <p className="font-bold md:text-4xl text-xl text-white mt-2">
        Lab Rekayasa Perangkat Lunak (RPL)
      </p>
      <p className="font-normal text-base my-4 max-w-lg text-neutral-200">
        Dilengkapi 40 Unit PC Super Workstation (Intel Core i7 13th Gen, 32GB
        RAM DDR5, NVMe 1TB) untuk praktikum Web, Mobile, dan AI.
      </p>
    </div>
  );
};

const SkeletonCyberLab = () => {
  return (
    <div>
      <span className="px-3 py-1 bg-blue-500 text-white text-xs font-bold rounded-full uppercase tracking-wider">
        Riset & Keamanan
      </span>
      <p className="font-bold md:text-4xl text-xl text-white mt-2">
        Lab Cyber Security & Network
      </p>
      <p className="font-normal text-base my-4 max-w-lg text-neutral-200">
        Pusat simulasi pertahanan jaringan komputer, ethical hacking, dan
        infrastruktur cloud mandiri berkecepatan tinggi.
      </p>
    </div>
  );
};

const SkeletonCoworking = () => {
  return (
    <div>
      <span className="px-3 py-1 bg-emerald-500 text-white text-xs font-bold rounded-full uppercase tracking-wider">
        Kolaborasi Mahasiswa
      </span>
      <p className="font-bold md:text-4xl text-xl text-white mt-2">
        Co-working Space & Lounge
      </p>
      <p className="font-normal text-base my-4 max-w-lg text-neutral-200">
        Ruang diskusi terbuka bagi mahasiswa untuk membangun startup,
        mengerjakan project kolaboratif, dan mentoring bersama dosen.
      </p>
    </div>
  );
};

const SkeletonRooftop = () => {
  return (
    <div>
      <span className="px-3 py-1 bg-purple-500 text-white text-xs font-bold rounded-full uppercase tracking-wider">
        Area Rekreasi
      </span>
      <p className="font-bold md:text-4xl text-xl text-white mt-2">
        Kantin & Rooftop Garden
      </p>
      <p className="font-normal text-base my-4 max-w-lg text-neutral-200">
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
    thumbnail:
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=3540&auto=format&fit=crop",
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

// Pastikan ekspor komponen bernilai eksplisit agar sesuai dengan App.tsx
export default Fasilitas;
