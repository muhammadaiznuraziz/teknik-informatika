import React from "react";
import { motion } from "motion/react";
import {
  Compass,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  Target,
  Layers,
} from "lucide-react";

export const VisiMisi: React.FC = () => {
  const misiItems = [
    {
      title: "Integrasi Nilai Islami",
      desc: "Menanamkan nilai-nilai Islam kepada seluruh civitas akademika Program Studi S1 Teknik Informatika secara komprehensif.",
    },
    {
      title: "Pendidikan Berbasis Kompetensi",
      desc: "Terselenggaranya pendidikan dan pengajaran yang berorientasi pada kompetensi bidang rekayasa teknologi yang sesuai dengan perkembangan kebutuhan dunia usaha dan industri.",
    },
    {
      title: "Riset & Kolaborasi Strategis",
      desc: "Terselenggaranya kegiatan penelitian dalam bidang rekayasa teknologi melalui kerjasama dengan pihak industri dan instansi pemerintahan baik dalam maupun luar negeri.",
    },
  ];

  const valuePillars = [
    {
      title: "Islami",
      desc: "Berlandaskan nilai-nilai keislaman dalam setiap aspek pengembangan ilmu komputer.",
    },
    {
      title: "Unggul",
      desc: "Kompeten, berdaya saing tinggi, dan adaptif terhadap rekayasa teknologi modern.",
    },
    {
      title: "Mandiri",
      desc: "Siap berwirausaha, problem-solver handal, dan profesional di industri digital.",
    },
  ];

  return (
    <section
      id="visimisi"
      className="py-16 md:py-24 bg-slate-50 dark:bg-slate-950 transition-colors duration-200 overflow-hidden relative"
    >
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-amber-500/5 dark:bg-amber-400/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Visi, Misi & Nilai Utama
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-xl mx-auto leading-relaxed">
            Komitmen mutlak kami dalam melahirkan lulusan unggul yang berakhlak
            mulia dan siap memimpin transformasi teknologi.
          </p>
        </div>

        {/* Visi Banner Card (Desain Premium) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-3xl p-8 sm:p-10 md:p-12 text-white shadow-2xl mb-12 overflow-hidden bg-gradient-to-br from-slate-900 via-slate-900 to-amber-950 border border-amber-500/30 group"
        >
          {/* Internal Glow Shapes */}
          <div className="absolute -right-16 -bottom-16 w-72 h-72 bg-amber-500/20 rounded-full blur-3xl pointer-events-none group-hover:bg-amber-500/30 transition-all duration-700" />
          <div className="absolute -left-16 -top-16 w-56 h-56 bg-primary/20 rounded-full blur-2xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-4xl">
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-xl bg-amber text-amber-400 font-bold text-xs uppercase tracking-wider border  backdrop-blur-md mb-4 shadow-sm">
                <Target className="w-4 h-4 text-amber-400" />
                <span>Visi Program Studi S1 Teknik Informatika</span>
              </div>
              <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold leading-snug sm:leading-relaxed text-white tracking-tight">
                &ldquo;Menjadi Program Studi yang{" "}
                <span className="text-amber-400 underline decoration-amber-400/40 underline-offset-4">
                  Unggul
                </span>{" "}
                dalam mencetak Tenaga terampil yang{" "}
                <span className="text-amber-400 underline decoration-amber-400/40 underline-offset-4">
                  Islami
                </span>{" "}
                dan{" "}
                <span className="text-amber-400 underline decoration-amber-400/40 underline-offset-4">
                  Mandiri
                </span>{" "}
                di Wilayah Jawa Barat.&rdquo;
              </h3>
            </div>
          </div>
        </motion.div>

        {/* Misi & Nilai Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Misi List (Left - Col 7) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 shadow-xl flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center space-x-3 font-bold text-lg mb-6 pb-4 border-b border-slate-100 dark:border-slate-800 text-slate-900 dark:text-white">
                <div className="p-2 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                  <Compass className="w-5 h-5" />
                </div>
                <span>Misi Pengoperasian Prodi</span>
              </div>

              <div className="space-y-4">
                {misiItems.map((misi, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2, delay: idx * 0.08 }}
                    viewport={{ once: true }}
                    className="flex items-start space-x-4 p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800/80 hover:border-amber-500/40 dark:hover:border-amber-400/40 transition-all group"
                  >
                    <span className="shrink-0 w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-amber-500 text-slate-950 font-extrabold text-xs sm:text-sm flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                      {idx + 1}
                    </span>
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                        {misi.title}
                      </h4>
                      <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        {misi.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Pillars & Values (Right - Col 5) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5 flex flex-col justify-between bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 shadow-xl"
          >
            <div>
              <div className="flex items-center space-x-3 font-bold text-lg mb-6 pb-4 border-b border-slate-100 dark:border-slate-800 text-slate-900 dark:text-white">
                <div className="p-2 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <span>Tiga Pilar Karakter Utama</span>
              </div>

              <div className="space-y-4">
                {valuePillars.map((p, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2, delay: idx * 0.1 }}
                    viewport={{ once: true }}
                    className="p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800/80 hover:border-amber-500/40 dark:hover:border-amber-400/40 transition-all"
                  >
                    <div className="flex items-center space-x-2.5">
                      <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0" />
                      <h4 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">
                        {p.title}
                      </h4>
                    </div>
                    <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed pl-7">
                      {p.desc}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Bottom Accent Note */}
            <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <Layers className="w-4 h-4 text-amber-500 shrink-0" />
              <span>
                Terintegrasi langsung dalam kurikulum Outcome-Based Education
                (OBE).
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default VisiMisi;
