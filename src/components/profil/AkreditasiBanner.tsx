"use client";
import React, { useState } from "react";
import { Award, Download, X, ZoomIn } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

export const AkreditasiBanner: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { t } = useLanguage();

  return (
    <section
      id="akreditasi"
      className="py-16 sm:py-20 relative overflow-hidden font-sans bg-background"
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="relative p-8 sm:p-12 rounded-[2.5rem] bg-primary/90 text-white shadow-2xl border border-primary/90 overflow-hidden group">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
            {/* Left Content Area (Span 7) */}
            <div className="lg:col-span-7 flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <div className="relative p-5 rounded-3xl bg-white text-primary shrink-0 shadow-xl transform group-hover:rotate-3 transition-transform duration-300">
                <Award className="w-12 h-12 stroke-[2]" />
              </div>

              <div className="space-y-3">
                <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight font-display">
                  {t("akreditasi.title")}{" "}
                  <span className="text-amber-300">
                    &quot;{t("akreditasi.badge")}&quot;
                  </span>
                </h3>

                <div className="flex flex-wrap items-center gap-2 pt-1 text-xs sm:text-sm font-medium text-white/90">
                  <span className="bg-black/20 px-3 py-1 rounded-lg border border-white/20 font-mono text-amber-200">
                    No: 166/SK/LAM-INFOKOM/Ak/S/XII/2023
                  </span>
                  <span className="flex items-center gap-1.5 text-white/80">
                    {t("akreditasi.validity")}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Interactive Card Area (Span 5) */}
            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-row items-center justify-end gap-5">
              <div
                onClick={() => setIsModalOpen(true)}
                className="group/thumb relative w-full sm:w-70 h-58 rounded-2xl overflow-hidden border-2 border-white/30 cursor-pointer shadow-xl bg-slate-950 transition-all duration-300 hover:border-white hover:scale-105 shrink-0"
              >
                <img
                  src="/images/sertifikat.jpg"
                  alt="Sertifikat Akreditasi"
                  className="w-full h-full object-cover filter brightness-90 group-hover/thumb:brightness-100 group-hover/thumb:scale-110 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-slate-950/60 flex items-end justify-center p-2.5">
                  <span className="text-[11px] font-bold text-white bg-primary/90 px-3 py-1 rounded-lg border border-white/30 shadow-md backdrop-blur-md flex items-center gap-1.5 transition-colors">
                    <ZoomIn className="w-3.5 h-3.5 text-amber-300" />
                    {t("akreditasi.previewBtn")}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal Preview Solid */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4 animate-fade-in">
          <div className="relative max-w-2xl w-full bg-slate-900 border border-slate-800 rounded-3xl p-5 sm:p-6 shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-3.5 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-primary/10 text-primary border border-primary/20 shadow-sm">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-extrabold text-white tracking-wide">
                    {t("akreditasi.modalTitle")}
                  </h4>
                  <p className="text-[11px] text-primary font-mono mt-0.5">
                    SK No: 166/SK/LAM-INFOKOM/Ak/S/XII/2023
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors cursor-pointer border border-slate-700"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Image Body */}
            <div className="my-4 overflow-auto flex-1 flex items-center justify-center bg-slate-950 rounded-2xl p-3 border border-slate-800 shadow-inner group/img relative">
              <img
                src="/images/sertifikat.jpg"
                alt="Sertifikat Akreditasi"
                className="max-h-[50vh] w-auto object-contain rounded-lg shadow-xl border border-slate-800 transition-transform duration-300 hover:scale-105"
              />
            </div>

            {/* Modal Footer Actions */}
            <div className="flex items-center justify-between pt-3 border-t border-slate-800">
              <span className="text-[11px] text-slate-400 flex items-center gap-1.5">
                {t("akreditasi.modalFooter")}
              </span>
              <div className="flex items-center gap-2.5">
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs transition-colors cursor-pointer border border-slate-700"
                >
                  {t("akreditasi.modalClose")}
                </button>
                <a
                  href="/images/sertifikat.jpg"
                  download="Sertifikat_Akreditasi.jpg"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-primary/90 hover:bg-primary text-white font-extrabold text-xs flex items-center gap-1.5 transition-all shadow-md shadow-primary/20"
                >
                  <Download className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>{t("akreditasi.modalDownload")}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default AkreditasiBanner;
