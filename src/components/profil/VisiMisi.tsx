import React from "react";
import { motion } from "motion/react";
import { Compass, HeartHandshake, CheckCircle2 } from "lucide-react";

export const VisiMisi: React.FC = () => {
  const misiItems = [
    "Menyelenggarakan pendidikan tinggi S1 Teknik Informatika berstandar OBE yang mengintegrasikan nilai-nilai Al-Islam & Kemuhammadiyahan.",
    "Melaksanakan penelitian inovatif berbasis AI, IoT, Cyber Security, dan Software Engineering yang bermanfaat bagi industri dan masyarakat.",
    "Menyelenggarakan pengabdian kepada masyarakat berbasis teknologi tepat guna dalam mendukung pengembangan Smart City Cirebon & Jawa Barat.",
    "Memperluas kemitraan strategis dengan industri teknologi nasional & multinasional dalam program MBKM Magang Bersertifikat.",
  ];

  const valuePillars = [
    {
      title: "Islami",
      desc: "Menanamkan akhlakul karimah dan etika profesi komputasi berlandaskan nilai Kemuhammadiyahan.",
    },
    {
      title: "Unggul",
      desc: "Menguasai keterampilan teknologi mutakhir berstandar industri nasional dan internasional.",
    },
    {
      title: "Adaptif",
      desc: "Lincah merespons percepatan era Artificial Intelligence, Cloud, dan Cyber Security.",
    },
  ];

  return (
    <section
      id="visimisi"
      className="py-12 sm:py-16 md:py-20 bg-slate-50 dark:bg-slate-950 transition-colors duration-200 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Visi, Misi & Nilai Utama Prodi
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
            Komitmen kami dalam membimbing generasi ahli komputasi yang
            berakhlak mulia dan siap bersaing di era global.
          </p>
        </div>

        {/* Visi Banner Card (Tema Primary) */}
        <div className="relative rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 text-white shadow-xl border border-primary/30 mb-8 sm:mb-12 overflow-hidden group bg-primary">
          {/* Ambient Glow Internal */}
          <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-white/10 rounded-full blur-3xl pointer-events-none group-hover:bg-white/20 transition-all duration-500" />
          <div className="absolute -left-12 -top-12 w-48 h-48 bg-black/20 rounded-full blur-2xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-3xl">
              <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-md bg-white/15 text-white font-bold text-[10px] sm:text-xs uppercase tracking-wider border border-white/20">
                <span>Visi Program Studi (Tahun 2030)</span>
              </span>
              <p className="mt-4 text-lg sm:text-xl md:text-2xl font-bold leading-relaxed text-white">
                "Menjadi Program Studi Teknik Informatika yang Unggul, Islami,
                dan Adaptif terhadap perkembangan Teknologi Komputasi & AI pada
                tahun 2030 di tingkat Nasional."
              </p>
            </div>
          </div>
        </div>

        {/* Misi & Nilai Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
          {/* Misi List (Left - Col 7) */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 rounded-2xl sm:rounded-3xl p-5 sm:p-7 md:p-8 border border-slate-200/80 dark:border-slate-800 shadow-2xs flex flex-col justify-between">
            <div>
              <div className="flex items-center space-x-2 font-bold text-base sm:text-lg mb-6 pb-4 border-b border-slate-100 dark:border-slate-800 text-primary dark:text-primary-light">
                <Compass className="w-5 h-5 text-primary dark:text-primary-light" />
                <span className="text-slate-900 dark:text-white">
                  Misi Pengoperasian Prodi
                </span>
              </div>

              <div className="space-y-3.5">
                {misiItems.map((misi, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2, delay: idx * 0.05 }}
                    viewport={{ once: true }}
                    className="flex items-start space-x-3.5 p-3.5 sm:p-4 rounded-xl bg-primary/[0.03] dark:bg-primary/10 border border-primary/10 dark:border-primary/30 hover:border-primary/40 transition-colors group"
                  >
                    <span className="shrink-0 w-6 h-6 sm:w-7 sm:h-7 rounded-lg text-white text-xs font-bold flex items-center justify-center shadow-2xs bg-primary">
                      {idx + 1}
                    </span>
                    <p className="text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200 leading-relaxed">
                      {misi}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Pillars & Values (Right - Col 5) */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-white dark:bg-slate-900 rounded-2xl sm:rounded-3xl p-5 sm:p-7 md:p-8 border border-slate-200/80 dark:border-slate-800 shadow-2xs">
            <div>
              <div className="flex items-center space-x-2 font-bold text-base sm:text-lg mb-6 pb-4 border-b border-slate-100 dark:border-slate-800 text-primary dark:text-primary-light">
                <HeartHandshake className="w-5 h-5 text-primary dark:text-primary-light" />
                <span className="text-slate-900 dark:text-white">
                  Tiga Pilar Karakter
                </span>
              </div>

              <div className="space-y-3.5">
                {valuePillars.map((p, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2, delay: idx * 0.08 }}
                    viewport={{ once: true }}
                    className="p-4 rounded-xl bg-primary/[0.03] dark:bg-primary/10 border border-primary/10 dark:border-primary/30 hover:border-primary/40 transition-colors"
                  >
                    <div className="flex items-center space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-primary dark:text-primary-light" />
                      <h4 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base">
                        {p.title}
                      </h4>
                    </div>
                    <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed pl-6">
                      {p.desc}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisiMisi;
