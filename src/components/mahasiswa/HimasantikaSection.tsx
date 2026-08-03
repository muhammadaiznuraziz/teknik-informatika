import React from "react";
import { motion } from "motion/react";
import { Users, Rocket } from "lucide-react";

export const HimasantikaSection: React.FC = () => {
  const programs = [
    {
      title: "MOTIF (Masa Orientasi Teknik Informatika)",
      desc: "Penyambutan mahasiswa baru prodi TI UMC dengan pembekalan logika dasar pemrograman dan pengenalan laboratorium.",
      tag: "Pengembangan Karakter",
    },
    {
      title: "Tech-Talks & Expert Workshop",
      desc: "Seminar bulanan menghadirkan pakar industri dari Google Developer Student Clubs, Telkom, dan Cyber Security Experts.",
      tag: "Skill Enrichment",
    },
    {
      title: "UMC Hackathon & Code Competition",
      desc: "Ajang kompetisi tahunan pemecahan masalah nyata Cirebon melalui pembuatan prototipe Web, Mobile, dan AI.",
      tag: "Kompetisi Riset",
    },
    {
      title: "Informatika Mengabdi (Social Tech)",
      desc: "Pengabdian masyarakat dengan membantu digitalisasi UMKM lokal dan literasi komputer untuk sekolah-sekolah di Cirebon.",
      tag: "Pengabdian Masyarakat",
    },
  ];

  return (
    <section
      id="himasantika"
      className="py-20 bg-background dark:bg-slate-950 transition-colors duration-200 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-12">
          
          {/* Left Title & Desc */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-primary/10 dark:bg-rose-500/10 text-primary dark:text-rose-400 text-xs font-bold mb-4 border border-primary/20 dark:border-rose-500/20 backdrop-blur-sm">
              <Users className="w-4 h-4 text-accent" />
              <span>Himpunan Mahasiswa Teknik Informatika</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground dark:text-white tracking-tight">
              HIMASANTIKA UMC
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
              Wadah organisasi kemahasiswaan intra-kampus yang aktif mendorong
              kreativitas, kepemimpinan, dan kecakapan teknis dalam ekosistem
              komputasi.
            </p>
          </div>

          {/* Right Slogan Box (Maroon Theme Match) */}
          <div className="lg:col-span-5 bg-gradient-to-tr from-primary-dark via-primary to-accent rounded-3xl p-6 sm:p-8 text-white shadow-xl border border-white/10 relative overflow-hidden group">
            <div className="absolute -right-10 -bottom-10 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-500 pointer-events-none" />
            <div className="flex items-center space-x-3 mb-3 relative z-10">
              <div className="p-2.5 rounded-2xl bg-black/20 backdrop-blur-md border border-white/20">
                <Rocket className="w-5 h-5 text-accent" />
              </div>
              <h3 className="font-extrabold text-base tracking-wide uppercase font-display">
                Slogan Kabinet HIMASANTIKA
              </h3>
            </div>
            <p className="text-sm sm:text-base font-semibold italic text-amber-100 relative z-10 leading-relaxed">
              &ldquo;Satu Jiwa, Berinovasi Tanpa Batas untuk Informatika UMC Unggul&rdquo;
            </p>
          </div>
        </div>

        {/* Work Program Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {programs.map((p, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.2 }}
              className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative group overflow-hidden"
            >
              {/* Subtle top accent line on hover */}
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-primary to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-accent/10 text-amber-700 dark:text-amber-400 font-bold text-[10px] tracking-wide uppercase border border-accent/20">
                  {p.tag}
                </span>
                <h3 className="mt-4 font-extrabold text-base text-foreground dark:text-white leading-snug">
                  {p.title}
                </h3>
                <p className="mt-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {p.desc}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[11px] font-bold text-slate-400 dark:text-slate-500">
                <span>Program Kerja</span>
                <span className="text-primary dark:text-rose-400 group-hover:translate-x-1 transition-transform">
                  &rarr;
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};