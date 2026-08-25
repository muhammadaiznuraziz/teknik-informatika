"use client";
import React, { useState } from "react";
import {
  Award,
  ShieldCheck,
  Download,
  ExternalLink,
  X,
  Sparkles,
  CheckCircle,
  ZoomIn,
} from "lucide-react";

export const AkreditasiBanner: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section
      id="akreditasi"
      className="py-16 sm:py-20  border-amber-500/20 relative overflow-hidden font-sans"
    >
      {/* Background Ambience & Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b15_1px,transparent_1px),linear-gradient(to_bottom,#1e293b15_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-rose-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="relative p-8 sm:p-12 rounded-[2.5rem] bg-gradient-to-br from-slate-900/90 via-slate-900/70 to-slate-950/90 backdrop-blur-2xl text-white shadow-2xl border border-amber-500/30 overflow-hidden group">
          {/* Subtle Corner Glow */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-amber-400/20 rounded-full blur-3xl group-hover:bg-amber-400/30 transition-all duration-700 pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
            {/* Left Content Area (Span 7) */}
            <div className="lg:col-span-7 flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <div className="relative p-5 rounded-3xl bg-gradient-to-br from-amber-400 to-amber-600 text-slate-950 shrink-0 shadow-xl shadow-amber-500/20 transform group-hover:rotate-3 transition-transform duration-300">
                <Award className="w-12 h-12 stroke-[2]" />
              </div>

              <div className="space-y-3">
                <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
                  TERAKREDITASI{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 drop-shadow-sm">
                    &quot;BAIK SEKALI&quot;
                  </span>
                </h3>

                <div className="flex flex-wrap items-center gap-2 pt-1 text-xs sm:text-sm font-medium text-slate-300">
                  <span className="bg-slate-800/80 px-3 py-1 rounded-lg border border-slate-700 font-mono text-amber-300/90">
                    No: 166/SK/LAM-INFOKOM/Ak/S/XII/2023
                  </span>
                  <span className="flex items-center gap-1.5 text-slate-400">
                    Berlaku hingga Desember 2028
                  </span>
                </div>
              </div>
            </div>

            {/* Right Interactive Card & Buttons Area (Span 5) */}
            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-row items-center justify-end gap-5">
              {/* Interactive Thumbnail Preview */}
              <div
                onClick={() => setIsModalOpen(true)}
                className="group/thumb relative w-full sm:w-70 h-58 rounded-2xl overflow-hidden border-2 border-amber-500/40 cursor-pointer shadow-xl bg-slate-950 transition-all duration-300 hover:border-amber-400 hover:scale-105 shrink-0"
              >
                <img
                  src="/images/sertifikat.jpg"
                  alt="Sertifikat Akreditasi"
                  className="w-full h-full object-cover filter brightness-90 group-hover/thumb:brightness-100 group-hover/thumb:scale-110 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent flex items-end justify-center p-2.5">
                  <span className="text-[11px] font-bold text-white bg-slate-900/90 px-3 py-1 rounded-lg border border-slate-700/80 shadow-md backdrop-blur-md flex items-center gap-1.5 group-hover/thumb:border-amber-500/50 transition-colors">
                    <ZoomIn className="w-3 h-3 text-amber-400" />
                    Preview
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Elegant & Compact Modal Preview */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4 animate-fade-in">
          <div className="relative max-w-2xl w-full bg-slate-900/95 border border-amber-500/30 rounded-3xl p-5 sm:p-6 shadow-2xl overflow-hidden flex flex-col max-h-[85vh] backdrop-blur-xl">
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-3.5 border-b border-slate-800/80">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20 shadow-sm">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-extrabold text-white tracking-wide">
                    Sertifikat Akreditasi LAM-INFOKOM
                  </h4>
                  <p className="text-[11px] text-amber-400/90 font-mono mt-0.5">
                    SK No: 166/SK/LAM-INFOKOM/Ak/S/XII/2023
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700/80 transition-colors cursor-pointer border border-slate-700/60"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Image Body (Compact & Focused) */}
            <div className="my-4 overflow-auto flex-1 flex items-center justify-center bg-slate-950/90 rounded-2xl p-3 border border-slate-800/60 shadow-inner group/img relative">
              <img
                src="/images/sertifikat.jpg"
                alt="Sertifikat Akreditasi"
                className="max-h-[50vh] w-auto object-contain rounded-lg shadow-xl border border-slate-800/80 transition-transform duration-300 hover:scale-105"
              />
            </div>

            {/* Modal Footer Actions */}
            <div className="flex items-center justify-between pt-3 border-t border-slate-800/80">
              <span className="text-[11px] text-slate-400 flex items-center gap-1.5">
                Dokumen Resmi & Tervalidasi
              </span>
              <div className="flex items-center gap-2.5">
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs transition-colors cursor-pointer border border-slate-700/60"
                >
                  Tutup
                </button>
                <a
                  href="/images/sertifikat.jpg"
                  download="Sertifikat_Akreditasi.jpg"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-extrabold text-xs flex items-center gap-1.5 transition-all shadow-md shadow-amber-500/20"
                >
                  <Download className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>Unduh File</span>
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
