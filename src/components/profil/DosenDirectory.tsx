"use client";
import React, { useState, useMemo } from "react";
import ChromaGrid, { ChromaItem } from "../ui/ChromaGrid";
import { DOSEN_DATA } from "../../data/dosen.data";
import DosenModal from "./DosenModal";
import DosenDetailPage from "./DosenDetailPage";
import { TabType } from "../../types";
import { useLanguage } from "../../context/LanguageContext";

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
  const [dosenDetail, setDosenDetail] = useState<ChromaItem | null>(null);
  const { t } = useLanguage();

  const displayData = useMemo(() => {
    let list = DOSEN_DATA.map((dosen) => ({
      ...dosen,
      title: dosen.title === "Dosen Teknik Informatika" ? t("dosen.lecturerTitle") : dosen.title,
      status: dosen.status === "Dosen Aktif" ? t("dosen.activeStatus") : dosen.status,
      bio: dosen.bio === "Dosen aktif Program Studi Teknik Informatika Universitas Muhammadiyah Cirebon." ? t("dosen.defaultBio") : dosen.bio,
    }));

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
  }, [searchTerm, previewMode, t]);

  // Render detail placeholder page if a dosen was selected for detail
  if (dosenDetail) {
    return (
      <DosenDetailPage
        dosen={dosenDetail}
        onBack={() => setDosenDetail(null)}
      />
    );
  }

  return (
    <section
      id="dosen"
      className="py-8 sm:py-12 md:py-16 w-full font-sans scroll-mt-32 sm:scroll-mt-36 overflow-hidden"
    >
      {/* Bagian Teks Header & Search Bar menggunakan max-w-7xl mx-auto px-4 sm:px-8 */}
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-10 gap-6">
          <div className="space-y-2">
            <h1 className="text-[40px] font-bold leading-[0.98] tracking-[-0.07em] text-foreground sm:text-[56px] sm:font-extrabold md:text-[72px]">
              {t("dosen.title")}
            </h1>
            <p className="text-sm md:text-base text-muted max-w-md">
              {t("dosen.subtitle")}
              <span className="block mt-1 font-semibold text-primary">
                {t("dosen.clickInstruction")}
              </span>
            </p>
          </div>

          {!previewMode && (
            <div className="relative w-full md:w-96">
              <label htmlFor="search-dosen" className="sr-only">
                {t("dosen.title")}
              </label>
              <input
                id="search-dosen"
                type="text"
                placeholder={t("dosen.searchPlaceholder")}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-3.5 py-2.5 pl-10 pr-9 text-xs sm:text-sm bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary text-foreground transition-all shadow-2xs"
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
                  className="absolute right-3 top-3 text-slate-400 hover:text-muted text-xs font-bold p-0.5 cursor-pointer"
                  aria-label="Clear search"
                >
                  ✕
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Grid Dosen */}
      {displayData.length > 0 ? (
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 mt-6 [&_.grid]:grid-cols-2 sm:[&_.grid]:grid-cols-2 md:[&_.grid]:grid-cols-3 lg:[&_.grid]:grid-cols-4">
          <ChromaGrid
            items={displayData}
            onItemClick={(item) => setSelectedDosen(item)}
            onDetailClick={(item) => setDosenDetail(item)}
          />
        </div>
      ) : (
        <div className="max-w-7xl mx-auto px-4 sm:px-8 mt-6">
          <div className="text-center py-16 px-4 border border-dashed border-border rounded-2xl bg-background/50">
            <p className="text-sm text-muted">
              {t("dosen.noDosenFound")}{" "}
              <span className="font-semibold text-slate-700">{searchTerm}</span>
              .
            </p>
            <button
              onClick={() => setSearchTerm("")}
              className="mt-3 text-xs font-semibold text-primary hover:underline cursor-pointer"
            >
              {t("dosen.resetSearch")}
            </button>
          </div>
        </div>
      )}

      {/* Preview mode Lihat Selengkapnya */}
      {previewMode && setActiveTab && (
        <div className="max-w-7xl mx-auto px-4 sm:px-8 mt-8 text-center">
          <button
            onClick={() => setActiveTab("profil")}
            className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-background border border-border text-sm font-bold text-foreground hover:border-primary transition-all duration-300 shadow-xs hover:shadow-md cursor-pointer active:scale-98"
          >
            <span>{t("dosen.btnMore")}</span>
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

