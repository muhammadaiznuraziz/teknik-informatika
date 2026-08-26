import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Copy, Check, Database, Terminal, ShieldAlert } from 'lucide-react';

interface SqlModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SQL_SCRIPT = `-- =====================================================================
-- INFORMATIKA UMC INTERACTIVE PLATFORM - SUPABASE DDL SCHEMA
-- Program Studi S1 Teknik Informatika Universitas Muhammadiyah Cirebon
-- Execute this SQL in Supabase SQL Editor to initialize all tables
-- =====================================================================

-- 1. Table: news (Berita & Artikel Prodi)
CREATE TABLE IF NOT EXISTS public.news (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    excerpt TEXT NOT NULL,
    content TEXT,
    category VARCHAR(50) DEFAULT 'Kegiatan',
    image_url TEXT,
    published_date DATE DEFAULT CURRENT_DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Table: dosen (Direktori Dosen & Pengajar)
CREATE TABLE IF NOT EXISTS public.dosen (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(150) NOT NULL,
    nidn VARCHAR(20) UNIQUE NOT NULL,
    position VARCHAR(150) NOT NULL,
    expertise TEXT[],
    sinta_url TEXT,
    scholar_url TEXT,
    photo_url TEXT,
    email VARCHAR(100),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Table: projects (Student Showcase)
CREATE TABLE IF NOT EXISTS public.projects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(200) NOT NULL,
    student_name VARCHAR(150) NOT NULL,
    category VARCHAR(50) CHECK (category IN ('Web App', 'Mobile App', 'IoT', 'AI')),
    description TEXT NOT NULL,
    demo_url TEXT,
    github_url TEXT,
    supervisor VARCHAR(150),
    image_url TEXT,
    tags TEXT[],
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Table: alumni_tracer (Peta Tracer Study Alumni)
CREATE TABLE IF NOT EXISTS public.alumni_tracer (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    company_name VARCHAR(150) NOT NULL,
    company_type VARCHAR(50) CHECK (company_type IN ('Pemerintah', 'Startup', 'Korporat', 'BUMN', 'Multinasional')),
    position VARCHAR(100) NOT NULL,
    alumni_name VARCHAR(150),
    grad_year INT NOT NULL,
    latitude NUMERIC(10, 6) NOT NULL,
    longitude NUMERIC(10, 6) NOT NULL,
    city VARCHAR(100),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. Table: metrics (Realtime Stats Dashboard)
CREATE TABLE IF NOT EXISTS public.metrics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    metric_name VARCHAR(100) NOT NULL,
    metric_value INT NOT NULL DEFAULT 0,
    unit VARCHAR(30) DEFAULT '',
    description TEXT,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 6. Table: mbkm_partners (Mitra Industri & MBKM Hub)
CREATE TABLE IF NOT EXISTS public.mbkm_partners (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(150) NOT NULL,
    logo_url TEXT,
    category VARCHAR(100),
    students_absorbed INT DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security (RLS) for Public Read Access
ALTER TABLE public.news ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.dosen ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.alumni_tracer ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.metrics ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.mbkm_partners ENABLE ROW LEVEL SECURITY;

-- Create Policies for Anonymous Public Read
CREATE POLICY "Allow public read news" ON public.news FOR SELECT USING (true);
CREATE POLICY "Allow public read dosen" ON public.dosen FOR SELECT USING (true);
CREATE POLICY "Allow public read projects" ON public.projects FOR SELECT USING (true);
CREATE POLICY "Allow public read alumni_tracer" ON public.alumni_tracer FOR SELECT USING (true);
CREATE POLICY "Allow public read metrics" ON public.metrics FOR SELECT USING (true);
CREATE POLICY "Allow public read mbkm_partners" ON public.mbkm_partners FOR SELECT USING (true);

-- Enable Supabase Realtime for Metrics Table
ALTER PUBLICATION supabase_realtime ADD TABLE public.metrics;
ALTER PUBLICATION supabase_realtime ADD TABLE public.news;
ALTER PUBLICATION supabase_realtime ADD TABLE public.projects;
`;

export const SqlModal: React.FC<SqlModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(SQL_SCRIPT);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 pt-20 sm:pt-24 bg-slate-900/75 backdrop-blur-sm overflow-y-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            className="w-full max-w-4xl max-h-[85vh] bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-slate-200"
          >
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/90">
              <div className="flex items-center space-x-3">
                <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/30">
                  <Database className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                    <span>Skema Database Supabase (DDL SQL)</span>
                  </h3>
                  <p className="text-xs text-slate-400">
                    Jalankan script ini di Supabase SQL Editor untuk inisialisasi tabel real-time
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={handleCopy}
                  className="px-3.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center space-x-1.5 transition shadow-sm"
                >
                  {copied ? <Check className="w-4 h-4 text-slate-950" /> : <Copy className="w-4 h-4" />}
                  <span>{copied ? 'Tersalin!' : 'Salin SQL'}</span>
                </button>
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Info Banner */}
            <div className="px-6 py-3 bg-blue-950/40 border-b border-blue-900/50 flex items-center space-x-3 text-xs text-blue-300">
              <ShieldAlert className="w-4 h-4 text-blue-400 shrink-0" />
              <span>
                Aplikasi ini dilengkapi <strong>Fallback Mock Engine</strong>, sehingga tetap dapat berjalan 100% dinamis tanpa konfigurasi Supabase URL/Key.
              </span>
            </div>

            {/* Modal Code Viewer Body */}
            <div className="p-6 overflow-y-auto font-mono text-xs leading-relaxed bg-slate-950 text-emerald-400">
              <pre className="whitespace-pre-wrap selection:bg-amber-500 selection:text-slate-950">
                {SQL_SCRIPT}
              </pre>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-3 border-t border-slate-800 bg-slate-900/90 flex items-center justify-between text-xs text-slate-400">
              <div className="flex items-center space-x-2">
                <Terminal className="w-4 h-4 text-amber-400" />
                <span>6 Tabel: news, dosen, projects, alumni_tracer, metrics, mbkm_partners</span>
              </div>
              <button
                onClick={onClose}
                className="px-4 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold"
              >
                Tutup
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};


