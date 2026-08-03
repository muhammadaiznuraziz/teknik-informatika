import React from "react";
import { Quote, Award, ExternalLink } from "lucide-react";
import ProfileCard from "../ui/ProfileCard";

export const KaprodiSection: React.FC = () => {
  return (
    <section id="kaprodi" className="py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Interactive 3D ProfileCard */}
          <div className="lg:col-span-5 flex flex-col items-center">
            {/* Wrapper untuk membatasi ukuran ProfileCard agar presisi */}
            <div className="w-full max-w-[320px] sm:max-w-[340px] flex justify-center">
              <ProfileCard
                name="Supriyono, M.Cs."
                title="Ketua Program Studi S1 TI"
                handle="kaprodi.ti.umc"
                status="NIDN: 0412088501"
                contactText="Profil SINTA"
                avatarUrl="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop"
                showUserInfo={true}
                enableTilt={true}
                enableMobileTilt={false}
                onContactClick={() => {
                  window.open(
                    "https://sinta.kemdikbud.go.id/authors/detail?id=6681234&view=overview",
                    "_blank",
                    "noopener,noreferrer",
                  );
                }}
                behindGlowEnabled={true}
                behindGlowColor="rgba(128, 0, 0, 0.65)"
                innerGradient="linear-gradient(145deg, rgba(128, 0, 0, 0.75) 0%, rgba(190, 18, 60, 0.3) 100%)"
              />
            </div>

            {/* Tautan Lisensi Academic External */}
            <div className="mt-6 flex items-center justify-center space-x-2">
              <a
                href="https://sinta.kemdikbud.go.id/authors/detail?id=6681234&view=overview"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 rounded-xl bg-primary/10 hover:bg-primary/20 dark:bg-primary/20 dark:hover:bg-primary/30 text-primary dark:text-primary-light border border-primary/30 text-xs font-semibold flex items-center space-x-1.5 transition"
              >
                <Award className="w-3.5 h-3.5" />
                <span>ID SINTA</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href="https://scholar.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800/80 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 text-xs font-semibold flex items-center space-x-1.5 transition"
              >
                <span>Google Scholar</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Right Column: Formal Address */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="flex items-center space-x-2 text-primary dark:text-primary-light text-xs font-bold uppercase tracking-wider mb-2">
              <Quote className="w-4 h-4" />
              <span>Sambutan Ketua Program Studi</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-snug">
              "Membangun Talenta Komputer Berdaya Saing Global yang Berakhlak
              Mulia"
            </h2>

            <div className="mt-5 space-y-3.5 text-slate-600 dark:text-slate-300 text-xs sm:text-sm leading-relaxed">
              <p>
                Assalamu'alaikum Warahmatullahi Wabarakatuh. Selamat datang di
                portal resmi Program Studi S1 Teknik Informatika Universitas
                Muhammadiyah Cirebon.
              </p>
              <p>
                Teknologi informasi telah berkembang sangat pesat dan menjadi
                pilar utama transformasi digital di seluruh sektor industri.
                Kami menghadirkan kurikulum berbasis Outcome-Based Education
                (OBE) yang disesuaikan dengan kebutuhan pasar kerja nasional dan
                internasional.
              </p>
              <p>
                Melalui akreditasi{" "}
                <strong className="text-slate-900 dark:text-white font-bold">
                  "Baik Sekali"
                </strong>{" "}
                dari LAM-INFOKOM, kami memastikan seluruh proses akademik,
                laboratorium, dan riset diselenggarakan secara profesional
                dengan memegang teguh nilai-nilai ke-Islaman.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
