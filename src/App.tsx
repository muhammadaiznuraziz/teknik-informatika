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
              initial={{ opacity: 0, y: 12, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.99 }}
              transition={{ type: "spring", stiffness: 350, damping: 30 }}
            >
              {activeTab === "home" && (
                <>
                  <HeroSection setActiveTab={setActiveTab} />
                  <AboutProdiSection setActiveTab={setActiveTab} />
                  <Fasilitas setActiveTab={setActiveTab} />
                  <DosenDirectory previewMode={true} setActiveTab={setActiveTab} />
                  <Achievement previewMode={true} setActiveTab={setActiveTab} />
                  <NewsGrid setActiveTab={setActiveTab} />
                  <Gallery setActiveTab={setActiveTab} />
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
                  <HimasantikaSection />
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
    </ThemeProvider>
  );
}
