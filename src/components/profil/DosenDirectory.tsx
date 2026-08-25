import React, { useState, useMemo } from "react";
import ChromaGrid, { ChromaItem } from "../ui/ChromaGrid";
import { DOSEN_DATA } from "../../data/dosen.data";
import DosenModal from "./DosenModal";
import { TabType } from "../../types";

interface DosenDirectoryProps {
  previewMode?: boolean;
  setActiveTab?: (tab: TabType) => void;
}

export const DosenDirectory: React.FC<DosenDirectoryProps> = ({
  previewMode = false,
  setActiveTab,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDosen, setSelectedDosen] = useState<ChromaItem | null>(null);

  const displayData = useMemo(() => {
    let list = DOSEN_DATA;
    if (previewMode) {
      list = list.slice(0, 4); // 4 dosen unggulan preview
    }
    const query = searchTerm.trim().toLowerCase();
    if (!query) return list;

    return list.filter((dosen) => {
      const name = dosen.name?.toLowerCase() || "";
      const title = dosen.title?.toLowerCase() || "";
      const identifier = (
        dosen.handle ||
        (dosen as any).nidn ||
        ""
      ).toLowerCase();

      return (
        name.includes(query) ||
        title.includes(query) ||
        identifier.includes(query)
      );
    });
  }, [searchTerm, previewMode]);

  return (
    <section
      id="dosen"
      className="py-8 sm:py-12 md:py-16 w-full font-sans scroll-mt-20 overflow-hidden"
    >
      {/* Bagian Teks Header & Search Bar diberi padding horizontal agar tidak menempel ke tepi layar */}
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-10 gap-6">
          <div className="space-y-2">
            <h1 className="text-[40px] font-bold leading-[0.98] tracking-[-0.07em] text-foreground sm:text-[56px] sm:font-extrabold md:text-[72px]">
              Direktori Dosen
            </h1>
            <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 max-w-md">
              Dosen Teknik Informatika UMC.
              <span className="block mt-1 font-semibold text-primary">
                Klik kartu untuk detail profil.
              </span>
            </p>
          </div>

          {!previewMode && (
            <div className="relative w-full md:w-96">
              <label htmlFor="search-dosen" className="sr-only">
                Cari dosen
              </label>
              <input
                id="search-dosen"
                type="text"
                placeholder="Cari nama, jabatan, NIDN..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-3.5 py-2.5 pl-10 pr-9 text-xs sm:text-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary text-slate-900 dark:text-white transition-all shadow-2xs"
              />
              <svg
                className="w-4 h-4 absolute left-3.5 top-3 text-slate-400 pointer-events-none"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm("")}
                  className="absolute right-3 top-3 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-xs font-bold p-0.5 cursor-pointer"
                  aria-label="Clear search"
                >
                  ✕
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Grid Dosen - Memaksa 2 kolom di mobile via class wrapper */}
      {displayData.length > 0 ? (
        <div className="w-full px-2 sm:px-4 md:px-6 mt-6 [&_.grid]:grid-cols-2 sm:[&_.grid]:grid-cols-2 md:[&_.grid]:grid-cols-3 lg:[&_.grid]:grid-cols-4">
          <ChromaGrid
            items={displayData}
            onItemClick={(item) => setSelectedDosen(item)}
          />
        </div>
      ) : (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
          <div className="text-center py-16 px-4 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl bg-white/50 dark:bg-slate-900/50">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Tidak ditemukan dosen dengan kata kunci{" "}
              <span className="font-semibold text-slate-700 dark:text-slate-300">
                {searchTerm}
              </span>
              .
            </p>
            <button
              onClick={() => setSearchTerm("")}
              className="mt-3 text-xs font-semibold text-primary dark:text-rose-400 hover:underline cursor-pointer"
            >
              Reset Pencarian
            </button>
          </div>
        </div>
      )}

      {/* Preview mode Lihat Selengkapnya */}
      {previewMode && setActiveTab && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 text-center">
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

      {/* Dosen Detail Modal */}
      <DosenModal
        dosen={selectedDosen}
        isOpen={!!selectedDosen}
        onClose={() => setSelectedDosen(null)}
      />
    </section>
  );
};

export default DosenDirectory;
