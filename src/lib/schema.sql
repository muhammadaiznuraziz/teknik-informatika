-- =====================================================================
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

-- Seed Initial Data
INSERT INTO public.metrics (metric_name, metric_value, unit, description) VALUES
('Mahasiswa Aktif', 850, '+', 'Mahasiswa terdaftar TA 2024/2025'),
('Alumni Terlacak', 1420, '+', 'Lulusan tersebar di berbagai sektor'),
('Mitra Industri', 48, ' Perusahaan', 'Kerjasama MBKM & Magang Industri'),
('Mahasiswa Magang MBKM', 185, ' Orang', 'Terserap dalam program MBKM Nasional');

INSERT INTO public.dosen (name, nidn, position, expertise, sinta_url, scholar_url, photo_url, email) VALUES
('Supriyono, M.Cs.', '0412088501', 'Ketua Program Studi S1 Teknik Informatika', ARRAY['Soft Computing', 'Artificial Intelligence', 'Data Mining'], 'https://sinta.kemdikbud.go.id/authors', 'https://scholar.google.com', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400', 'supriyono@umc.ac.id'),
('Ahmad Fauzi, M.Kom.', '0415038802', 'Sekretaris Prodi & Dosen Pengampu', ARRAY['Web Engineering', 'Cloud Computing', 'Database Systems'], 'https://sinta.kemdikbud.go.id/authors', 'https://scholar.google.com', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400', 'ahmad.fauzi@umc.ac.id'),
('Nurkhayati, M.T.', '0422119003', 'Kepala Laboratorium Informatika', ARRAY['Computer Network', 'Cyber Security', 'Internet of Things'], 'https://sinta.kemdikbud.go.id/authors', 'https://scholar.google.com', 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400', 'nurkhayati@umc.ac.id');
