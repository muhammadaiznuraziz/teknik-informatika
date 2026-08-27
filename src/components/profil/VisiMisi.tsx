import React from "react";
import { motion } from "motion/react";
import {
  Compass,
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
      className="py-16 md:py-24 bg-surface transition-colors duration-200 overflow-hidden"
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight font-display">
            Visi, Misi & Nilai Utama
          </h2>
          <p className="mt-3 text-sm sm:text-base text-muted max-w-xl mx-auto leading-relaxed font-display">
            Komitmen mutlak kami dalam melahirkan lulusan unggul yang berakhlak
            mulia dan siap memimpin transformasi teknologi.
          </p>
        </div>

        {/* Visi Banner Card (Desain Solid Clean Tanpa Gradasi) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-3xl p-6 sm:p-10 md:p-12 text-background shadow-xl mb-10 bg-primary/90 border border-primary/50 backdrop-blur-md"
        >
          <div className="relative z-10 flex flex-col items-start gap-4">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-xl  text-background font-bold text-xs uppercase tracking-wider border border-background">
              <Target className="w-4 h-4" />
              <span>Visi Program Studi S1 Teknik Informatika</span>
            </div>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold leading-snug sm:leading-relaxed text-background tracking-tight font-display">
              &ldquo;Menjadi Program Studi yang{" "}
              <span className="text-background underline decoration-background underline-offset-4">
                Unggul
              </span>{" "}
              dalam mencetak Tenaga terampil yang{" "}
              <span className="text-background underline decoration-background underline-offset-4">
                Islami
              </span>{" "}
              dan{" "}
              <span className="text-background underline decoration-background underline-offset-4">
                Mandiri
              </span>{" "}
              di Wilayah Jawa Barat.&rdquo;
            </h3>
          </div>
        </motion.div>

        {/* Misi & Nilai Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
          {/* Misi List (Left - Col 7) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7 bg-background rounded-3xl p-6 sm:p-8 border border-border/80 shadow-lg flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center space-x-3 font-bold text-lg mb-6 pb-4 border-b border-border text-foreground font-display">
                <div className="p-2 rounded-xl bg-primary/10 text-primary">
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
                    className="flex items-start space-x-4 p-4 sm:p-5 rounded-2xl bg-surface border border-border/60 hover:border-primary/50 transition-all group"
                  >
                    <span className="shrink-0 w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-primary text-white font-extrabold text-xs sm:text-sm flex items-center justify-center shadow-md">
                      {idx + 1}
                    </span>
                    <div>
                      <h4 className="font-bold text-foreground text-sm sm:text-base group-hover:text-primary transition-colors font-display">
                        {misi.title}
                      </h4>
                      <p className="mt-1 text-xs sm:text-sm text-muted leading-relaxed font-display">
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
            className="lg:col-span-5 flex flex-col justify-between bg-background rounded-3xl p-6 sm:p-8 border border-border/80 shadow-lg"
          >
            <div>
              <div className="flex items-center space-x-3 font-bold text-lg mb-6 pb-4 border-b border-border text-foreground font-display">
                <div className="p-2 rounded-xl bg-primary/10 text-primary">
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
                    className="p-4 sm:p-5 rounded-2xl bg-surface border border-border/60 hover:border-primary/50 transition-all"
                  >
                    <div className="flex items-center space-x-2.5">
                      <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                      <h4 className="font-bold text-foreground text-sm sm:text-base font-display">
                        {p.title}
                      </h4>
                    </div>
                    <p className="mt-2 text-xs sm:text-sm text-muted leading-relaxed pl-7 font-display">
                      {p.desc}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Bottom Accent Note */}
            <div className="mt-6 pt-4 border-t border-border flex items-center gap-2 text-xs text-muted font-display">
              <Layers className="w-4 h-4 text-primary shrink-0" />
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
