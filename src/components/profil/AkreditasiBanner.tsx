import React from 'react';
import { Award, ShieldCheck, CheckCircle2, Download, ExternalLink } from 'lucide-react';

export const AkreditasiBanner: React.FC = () => {
  return (
    <section id="akreditasi" className="py-12 bg-white dark:bg-slate-900 border-y border-slate-200/80 dark:border-slate-800 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 text-slate-950 shadow-md relative overflow-hidden">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6 relative z-10">
            <div className="flex items-center space-x-5">
              <div className="p-4 rounded-2xl bg-slate-950 text-amber-400 shrink-0 shadow-lg">
                <Award className="w-10 h-10" />
              </div>

              <div>
                <div className="inline-flex items-center space-x-1.5 px-3 py-0.5 rounded-full bg-slate-950/10 text-slate-950 font-extrabold text-xs uppercase tracking-wider mb-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Sertifikat Resmi LAM-INFOKOM</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                  TERAKREDITASI "BAIK SEKALI"
                </h3>
                <p className="text-xs sm:text-sm font-semibold text-slate-900 mt-1">
                  SK LAM-INFOKOM No: 088/SK/LAM-INFOKOM/Ak/S/VIII/2023 • Masa Berlaku hingga 2028
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="px-4 py-2 rounded-xl bg-slate-950/10 border border-slate-950/20 text-xs font-bold text-slate-950">
                Lembaga Akreditasi Mandiri Informatika & Komputer
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
