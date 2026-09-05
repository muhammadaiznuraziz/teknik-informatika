"use client";
import React, { useState, useEffect } from "react";
import { Award, Download, X, ZoomIn, ShieldCheck } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

export const AkreditasiBanner: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsModalOpen(false);
    };

    if (isModalOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleEsc);
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleEsc);
    };
  }, [isModalOpen]);

  return (
    <section
      id="akreditasi"
      className="py-16 sm:py-20 relative overflow-hidden font-sans bg-background scroll-mt-32 sm:scroll-mt-36"
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Banner Container: Solid Primary (#df1a22) */}
        <div className="relative p-8 sm:p-12 rounded-[2.5rem] bg-primary text-background shadow-2xl border border-primary/20 overflow-hidden group">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center relative z-10">
            {/* Left Content Area */}
            <div className="lg:col-span-7 flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-8">
              {/* Solid Icon Background: Inverted for absolute contrast */}
              <div className="relative p-5 rounded-3xl bg-background text-primary shrink-0 shadow-[4px_4px_0px_rgba(17,17,17,0.2)] transform group-hover:scale-105 group-hover:-rotate-3 transition-all duration-500 border-2 border-transparent">
                <ShieldCheck className="w-12 h-12 stroke-[2.5]" />
              </div>

              <div className="space-y-3 lg:space-y-4">
                <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-background leading-tight font-display">
                  {t("akreditasi.title")}{" "}
                  {/* Underline tegas menggantikan warna berbeda */}
                  <span className="underline decoration-4 underline-offset-4 decoration-background">
                    &quot;{t("akreditasi.badge")}&quot;
                  </span>
                </h3>

                <div className="flex flex-wrap items-center gap-3 pt-1 text-xs sm:text-sm font-bold">
                  {/* Badges: Foreground (#111111) with transparency */}
                  <span className="bg-foreground/20 px-4 py-1.5 rounded-full border border-background/20 font-mono text-background backdrop-blur-sm">
                    SK: 166/SK/LAM-INFOKOM/Ak/S/XII/2023
                  </span>
                  <span className="flex items-center gap-1.5 text-background bg-foreground/10 px-4 py-1.5 rounded-full border border-background/20">
                    <Award className="w-4 h-4" />
                    {t("akreditasi.validity")}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Interactive Card Area */}
            <div className="lg:col-span-5 flex justify-start sm:justify-end">
              <button
                onClick={() => setIsModalOpen(true)}
                aria-label="Lihat Sertifikat Akreditasi"
                className="group/thumb relative w-full sm:max-w-[320px] aspect-[4/3] rounded-2xl overflow-hidden border-4 border-background cursor-pointer shadow-[8px_8px_0px_rgba(17,17,17,0.2)] bg-foreground transition-all duration-500 hover:-translate-y-2 hover:shadow-[12px_12px_0px_rgba(17,17,17,0.3)] shrink-0"
              >
                <img
                  src="/images/sertifikat.jpg"
                  alt="Sertifikat Akreditasi"
                  className="w-full h-full object-cover filter brightness-90 group-hover/thumb:brightness-100 group-hover/thumb:scale-105 transition-all duration-700 ease-out"
                />

                {/* Action Bar: Solid Foreground (#111111) */}
                <div className="absolute inset-x-0 bottom-0 bg-foreground p-4 flex justify-center transform translate-y-full group-hover/thumb:translate-y-0 transition-transform duration-300">
                  <div className="flex items-center gap-2 text-sm font-bold text-background tracking-wide">
                    <ZoomIn className="w-4 h-4" />
                    {t("akreditasi.previewBtn")}
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Modal Preview: Clean White/Background mode for document reading */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/90 backdrop-blur-sm p-4 sm:p-6 transition-opacity"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="relative max-w-3xl w-full bg-background border border-foreground/10 rounded-3xl p-5 sm:p-6 shadow-2xl flex flex-col max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-4 border-b border-foreground/10">
              <div className="flex items-center gap-4">
                <div className="p-2.5 rounded-xl bg-primary text-background shadow-sm">
                  <ShieldCheck className="w-5 h-5 stroke-[2.5]" />
                </div>
                <div>
                  <h4 className="text-sm sm:text-base font-extrabold text-foreground tracking-tight">
                    {t("akreditasi.modalTitle")}
                  </h4>
                  <p className="text-xs text-foreground/60 font-mono mt-0.5 font-semibold">
                    No. 166/SK/LAM-INFOKOM/Ak/S/XII/2023
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2.5 rounded-xl bg-background text-foreground/50 hover:text-foreground hover:bg-foreground/5 hover:rotate-90 transition-all duration-300 cursor-pointer border border-transparent hover:border-foreground/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Image Body */}
            <div className="my-5 overflow-auto flex-1 flex items-center justify-center bg-foreground/5 rounded-2xl p-4 border border-foreground/10 custom-scrollbar">
              <img
                src="/images/sertifikat.jpg"
                alt="Detail Sertifikat Akreditasi"
                className="max-h-[60vh] w-auto object-contain rounded-lg shadow-md border border-foreground/10"
              />
            </div>

            {/* Modal Footer Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-foreground/10">
              <span className="text-xs text-foreground/60 font-bold text-center sm:text-left">
                {t("akreditasi.modalFooter")}
              </span>
              <a
                href="/images/sertifikat.jpg"
                download="Sertifikat_Akreditasi.jpg"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-primary text-background font-black text-sm flex items-center justify-center gap-2 transition-all shadow-[4px_4px_0px_rgba(17,17,17,0.15)] hover:translate-y-1 hover:shadow-none border-2 border-transparent hover:border-foreground/10 active:scale-95"
              >
                <Download className="w-4 h-4 stroke-[2.5]" />
                <span>{t("akreditasi.modalDownload")}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default AkreditasiBanner;
