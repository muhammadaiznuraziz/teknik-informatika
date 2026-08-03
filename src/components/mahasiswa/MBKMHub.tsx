import React from "react";
import { Handshake } from "lucide-react";
import { useSupabaseFetch } from "../../hooks/useSupabaseFetch";
import { MBKMPartner } from "../../types";

export const MBKMHub: React.FC = () => {
  const { data: partners = [] } =
    useSupabaseFetch<MBKMPartner>("mbkm_partners");

  return (
    <section id="mitra" className="py-16 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 text-rose-800 text-xs font-extrabold tracking-widest uppercase bg-rose-50 px-3 py-1.5 rounded-full mb-3">
            <Handshake className="w-4 h-4 text-primary" />
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Mitra dan Kerjasama
            </h2>{" "}
          </div>

          <p className="text-slate-500 text-sm sm:text-base mt-2">
            Kolaborasi strategis dengan berbagai instansi dan perusahaan
            teknologi untuk program magang serta penyerapan lulusan.
          </p>
        </div>

        {/* Grid Logo Perusahaan Mitra */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-6">
          {partners.map((partner) => (
            <div
              key={partner.id}
              className="group relative p-4 rounded-2xl bg-white border border-slate-200/80 hover:border-rose-300 hover:shadow-lg transition-all duration-300 flex flex-col items-center justify-center text-center"
            >
              {/* Box Logo */}
              <div className="w-16 h-16 rounded-xl bg-slate-50 p-2 mb-3 flex items-center justify-center border border-slate-100 group-hover:bg-white transition-colors duration-200">
                <img
                  src={partner.logo_url}
                  alt={partner.name}
                  className="w-full h-full object-contain filter group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Nama Perusahaan */}
              <span className="text-xs font-bold text-slate-800 line-clamp-1 w-full group-hover:text-primary transition-colors">
                {partner.name}
              </span>

              {/* Jumlah Mahasiswa (Opsional) */}
              {partner.students_absorbed ? (
                <span className="text-[10px] text-slate-400 font-medium mt-1">
                  {partner.students_absorbed} Mahasiswa
                </span>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
