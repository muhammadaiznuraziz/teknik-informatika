import React, { useState, useMemo } from "react";
import ChromaGrid from "../ui/ChromaGrid";
import { DOSEN_DATA } from "../../data/dosen.data";

export const DosenDirectory: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredDosen = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    if (!query) return DOSEN_DATA;

    return DOSEN_DATA.filter((dosen) => {
      const name = dosen.name?.toLowerCase() || "";
      const title = dosen.title?.toLowerCase() || "";
      // Mendukung handle atau nidn secara aman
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
  }, [searchTerm]);

  return (
    <section className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full font-sans">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Direktori Dosen
          </h2>
          <p className="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
            Dosen Teknik Informatika UMC
          </p>
        </div>

        <div className="relative w-full md:w-80">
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
              className="absolute right-3 top-3 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-xs font-bold p-0.5"
              aria-label="Clear search"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {filteredDosen.length > 0 ? (
        <ChromaGrid items={filteredDosen} />
      ) : (
        <div className="text-center py-16 px-4 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl bg-white/50 dark:bg-slate-900/50">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Tidak ditemukan dosen dengan kata kunci &quot;
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              {searchTerm}
            </span>
            &quot;.
          </p>
          <button
            onClick={() => setSearchTerm("")}
            className="mt-3 text-xs font-semibold text-primary dark:text-rose-400 hover:underline"
          >
            Reset Pencarian
          </button>
        </div>
      )}
    </section>
  );
};

export default DosenDirectory;
