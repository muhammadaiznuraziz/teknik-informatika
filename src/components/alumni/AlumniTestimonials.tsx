import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';

interface Testimonial {
  id: string;
  name: string;
  gradYear: number;
  position: string;
  company: string;
  quote: string;
  photo: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Bayu Wijaya, S.Kom.',
    gradYear: 2020,
    position: 'Senior Frontend Engineer',
    company: 'Tokopedia / GoTo',
    quote: 'Pendidikan di Teknik Informatika UMC memberi saya landasan kuat dalam algoritma dan React. Laboratorium yang lengkap dan dosen pembimbing yang suportif sangat membantu saya menembus persaingan industri tech nasional.',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300',
  },
  {
    id: 't2',
    name: 'Anisa Rahmawati, S.Kom.',
    gradYear: 2021,
    position: 'Cloud & Network Specialist',
    company: 'PT Telkom Indonesia',
    quote: 'Program MBKM dan sertifikasi MikroTik & Cisco di lab jaringan TI UMC langsung terpakai sejak hari pertama kerja. Suasana kuliah kekeluargaan dan islami membuat proses belajar sangat berkesan.',
    photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=300',
  },
  {
    id: 't3',
    name: 'Fikri Haikal, S.Kom.',
    gradYear: 2019,
    position: 'IT Cyber Security Analyst',
    company: 'Bank Syariah Indonesia (BSI)',
    quote: 'Menggabungkan etika komputasi Islami dengan keahlian PenTest memberi nilai tambah besar di dunia kerja finansial syariah. TI UMC adalah pilihan terbaik untuk karir IT cerah.',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300',
  },
];

export const AlumniTestimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  const active = TESTIMONIALS[currentIndex];

  return (
    <section id="testimoni" className="py-20 bg-background dark:bg-slate-950 transition-colors duration-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-primary/10 dark:bg-rose-500/10 text-primary dark:text-rose-400 text-xs font-bold mb-3 border border-primary/20 dark:border-rose-500/20 backdrop-blur-sm">
            <Quote className="w-4 h-4 text-accent" />
            <span>Kisah Sukses Alumni</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground dark:text-white tracking-tight">
            Apa Kata Alumni Teknik Informatika UMC?
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
            Bukti nyata komitmen prodi dalam melahirkan lulusan berdaya saing tinggi di kancah nasional.
          </p>
        </div>

        {/* Testimonial Carousel Card */}
        <div className="relative bg-white dark:bg-slate-900 rounded-3xl p-8 sm:p-12 border border-slate-200/80 dark:border-slate-800 shadow-xl overflow-hidden">
          
          {/* Decorative Background Accent */}
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-accent/10 rounded-full blur-3xl pointer-events-none" />

          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col md:flex-row items-center gap-8 relative z-10"
            >
              <div className="relative shrink-0">
                <img
                  src={active.photo}
                  alt={active.name}
                  className="w-28 h-28 sm:w-36 sm:h-36 rounded-2xl object-cover border-4 border-accent shadow-lg"
                />
                <div className="absolute -bottom-2 -right-2 p-2 rounded-xl bg-primary text-white shadow-md">
                  <Quote className="w-4 h-4" />
                </div>
              </div>

              <div className="space-y-4 text-center md:text-left flex-grow">
                <p className="text-base sm:text-lg text-slate-700 dark:text-slate-200 italic leading-relaxed font-sans">
                  &ldquo;{active.quote}&rdquo;
                </p>

                <div>
                  <h4 className="font-extrabold text-lg text-foreground dark:text-white">
                    {active.name}
                  </h4>
                  <p className="text-xs font-bold text-accent mt-0.5">
                    {active.position} &bull; {active.company}
                  </p>
                  <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
                    Alumni Lulusan Tahun {active.gradYear}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between mt-10 pt-6 border-t border-slate-100 dark:border-slate-800 relative z-10">
            {/* Indicators */}
            <div className="flex space-x-2">
              {TESTIMONIALS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Testimonial slide ${idx + 1}`}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${
                    currentIndex === idx ? 'bg-accent w-8 shadow-sm' : 'bg-slate-200 dark:bg-slate-700 w-2.5'
                  }`}
                />
              ))}
            </div>

            {/* Arrows */}
            <div className="flex items-center space-x-2">
              <button
                onClick={prev}
                aria-label="Previous Testimonial"
                className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition cursor-pointer shadow-sm"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={next}
                aria-label="Next Testimonial"
                className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition cursor-pointer shadow-sm"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};