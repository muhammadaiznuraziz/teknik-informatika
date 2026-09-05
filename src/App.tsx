 import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";

// Home Tab Components
import { HeroSection } from "./components/home/HeroSection";
import { AboutProdiSection } from "./components/home/AboutProdiSection";
import { WhyInformatics } from "./components/home/WhyInformatics";
import { LiveStats } from "./components/home/LiveStats";
import { FokusPembelajaran } from "./components/home/FokusPembelajaran";
import { NewsGrid } from "./components/home/NewsGrid";
import { FAQ } from "./components/home/FAQ";
import { CTA } from "./components/home/CTA";

// Profil Tab Components
import { VisiMisi } from "./components/profil/VisiMisi";
import { Fasilitas } from "./components/profil/Fasilitas";
import { AkreditasiBanner } from "./components/profil/AkreditasiBanner";
import { DosenDirectory } from "./components/profil/DosenDirectory";

// Mahasiswa Tab Components
import { ProjectShowcase } from "./components/mahasiswa/ProjectShowcase";
import { MBKMHub } from "./components/mahasiswa/MBKMHub";

import { TabType } from "./types";
import { Achievement } from "./components/mahasiswa/Achievement";
import Gallery from "./components/mahasiswa/Gallery";

import { LanguageProvider } from "./context/LanguageContext";

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>("home");

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)] font-sans antialiased selection:bg-amber-400 selection:text-slate-950 transition-colors duration-200">
        {/* Navigation Bar */}
        <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

        {/* Tab Content Views with World-Class Motion Transition */}
        <main className="overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.99 }}
              transition={{ type: "spring", stiffness: 350, damping: 30 }}
            >
              {activeTab === "home" && (
                <>
                  <HeroSection setActiveTab={setActiveTab} />
                  <AboutProdiSection setActiveTab={setActiveTab} />
                  <WhyInformatics setActiveTab={setActiveTab} />
                  <LiveStats />
                  <Fasilitas setActiveTab={setActiveTab} />
                  <FokusPembelajaran setActiveTab={setActiveTab} />
                  <MBKMHub setActiveTab={setActiveTab} />
                  <FAQ setActiveTab={setActiveTab} />
                  <CTA setActiveTab={setActiveTab} />
                </>
              )}

              {activeTab === "profil" && (
                <>
                  <AboutProdiSection />
                  <VisiMisi />
                  <AkreditasiBanner />
                  <Fasilitas />
                  <DosenDirectory />
                </>
              )}

              {activeTab === "mahasiswa" && (
                <>
                  <ProjectShowcase />
                  <Achievement />
                  <Gallery />
                  <MBKMHub />
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Footer */}
        <Footer setActiveTab={setActiveTab} />
      </div>
    </LanguageProvider>
  );
}
