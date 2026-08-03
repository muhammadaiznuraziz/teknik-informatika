import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ThemeProvider } from "./context/ThemeContext";
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";

// Home Tab Components
import { HeroSection } from "./components/home/HeroSection";
import { AboutProdiSection } from "./components/home/AboutProdiSection";
import { LiveStats } from "./components/home/LiveStats";
import { NewsGrid } from "./components/home/NewsGrid";

// Profil Tab Components
import { VisiMisi } from "./components/profil/VisiMisi";
import { Fasilitas }from "./components/profil/Fasilitas";
import { AkreditasiBanner } from "./components/profil/AkreditasiBanner";
import { DosenDirectory } from "./components/profil/DosenDirectory";

// Mahasiswa Tab Components
import { HimasantikaSection } from "./components/mahasiswa/HimasantikaSection";
import { ProjectShowcase } from "./components/mahasiswa/ProjectShowcase";
import { MBKMHub } from "./components/mahasiswa/MBKMHub";

// Alumni Tab Components
import { TracerStudyMap } from "./components/alumni/TracerStudyMap";
import { AlumniTestimonials } from "./components/alumni/AlumniTestimonials";

// Intelligent AI Components
import { AIAssistantWidget } from "./components/ai/AIAssistantWidget";
import { CareerPathFinder } from "./components/ai/CareerPathFinder";

import { TabType } from "./types";
import { Achievement } from "./components/mahasiswa/Achievement";
import Gallery from "./components/mahasiswa/Gallery";

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>("home");

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans antialiased selection:bg-amber-400 selection:text-slate-950 transition-colors duration-200">
        {/* Navigation Bar */}
        <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

        {/* Tab Content Views with World-Class Motion Transition */}
        <main className="overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              {activeTab === "home" && (
                <>
                  <HeroSection setActiveTab={setActiveTab} />
                  <AboutProdiSection />
                  <LiveStats />
                  <Fasilitas />
                  <ProjectShowcase />
                  <DosenDirectory /> 
                  <NewsGrid />
                </>
              )}

              {activeTab === "profil" && (
                <>
                  <AboutProdiSection />
                  <AkreditasiBanner />
                  <VisiMisi />
                  <Fasilitas />
                  <DosenDirectory />
                </>
              )}

              
              {activeTab === "mahasiswa" && (
                <>
                  <HimasantikaSection />
                  <ProjectShowcase />
                  <Achievement />
                  <Gallery />
                  <MBKMHub />
                </>
              )}

              {activeTab === "alumni" && (
                <>
                  <TracerStudyMap />
                  <AlumniTestimonials />
                </>
              )}

              {activeTab === "intelligent" && (
                <>
                  <div className="py-10 bg-slate-900 border-b border-slate-800 text-white text-center px-4">
                    <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
                      AI Career Path & Konsultasi Studi
                    </h1>
                    <p className="mt-2 text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
                      Gunakan fitur AI Helpdesk & Kuis Rekomendasi Peminatan
                      Karir Komputer untuk membantu perencanaan studi Anda.
                    </p>
                  </div>
                  <CareerPathFinder />
                </>
              )}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Persistent Floating AI Assistant Bot */}
        <AIAssistantWidget />

        {/* Footer */}
        <Footer setActiveTab={setActiveTab} />
      </div>
    </ThemeProvider>
  );
}
