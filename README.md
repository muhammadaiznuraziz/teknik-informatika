# Informatika UMC — Interactive Web Portal

Portal web interaktif resmi untuk **Program Studi S1 Teknik Informatika Universitas Muhammadiyah Cirebon (UMC)**. Dibangun dengan React 19 + TypeScript, Tailwind CSS v4, dan didukung Supabase sebagai backend opsional dengan fallback data lokal.

---

## Daftar Isi

- [Gambaran Umum](#gambaran-umum)
- [Tech Stack](#tech-stack)
- [Arsitektur Project](#arsitektur-project)
- [Halaman dan Struktur Konten](#halaman-dan-struktur-konten)
- [Sistem Data](#sistem-data)
- [Multilingual i18n](#multilingual-i18n)
- [Animasi dan Motion System](#animasi-dan-motion-system)
- [Komponen UI](#komponen-ui)
- [Asset dan Media](#asset-dan-media)
- [Konfigurasi dan Environment](#konfigurasi-dan-environment)
- [Instalasi dan Pengembangan](#instalasi-dan-pengembangan)
- [Script yang Tersedia](#script-yang-tersedia)
- [Struktur Direktori](#struktur-direktori)

---

## Gambaran Umum

Website ini berfungsi sebagai portal informasi akademik yang menampilkan:

- Profil lengkap program studi (visi, misi, akreditasi, fasilitas)
- Direktori dosen aktif dengan profil interaktif dan tautan SINTA/Scholar
- Showcase proyek mahasiswa (Web App, Mobile App, IoT, AI)
- Prestasi mahasiswa dengan filter kategori dan modal detail
- Galeri foto kegiatan kampus
- MBKM Hub: logo-marquee mitra industri
- Statistik real-time prodi (mahasiswa aktif, alumni, mitra, magang)
- Berita dan pengumuman terbaru dengan modal baca selengkapnya
- AI Chatbot berbasis Gemini API dengan fallback keyword matcher

---

## Tech Stack

| Layer | Teknologi |
|---|---|
| **Runtime** | Node.js 18+ |
| **Framework UI** | React 19 (TypeScript) |
| **Build Tool** | Vite 6 |
| **Styling** | Tailwind CSS v4 (via `@tailwindcss/vite`) |
| **Animasi** | Framer Motion 12 dan Motion 12 (digunakan bersamaan) |
| **Gesture** | `@use-gesture/react` (DomeGallery 3D interaction) |
| **Backend/DB** | Supabase (`@supabase/supabase-js`) + Supabase Realtime |
| **Server** | Express.js (dev middleware + production static server) |
| **AI** | Google Gemini API (`@google/genai`) via `/api/chat` endpoint |
| **Icons** | Lucide React + React Icons |
| **Typography** | Geist + Inter (Google Fonts) |
| **GSAP** | GSAP 3 (tersedia sebagai dependensi, belum digunakan aktif) |
| **Smooth Scroll** | Lenis 1.3 (tersedia sebagai dependensi) |
| **Map** | Leaflet + React Leaflet (tersedia sebagai dependensi, untuk AlumniTracer) |
| **Confetti** | `canvas-confetti` (tersedia sebagai dependensi) |
| **Utility** | `clsx`, `tailwind-merge` |
| **Language** | TypeScript ~5.8 |

---

## Arsitektur Project

### Routing dan Tab System

Website **tidak menggunakan React Router**. Navigasi antar halaman diimplementasikan sebagai **tab state** menggunakan `useState<TabType>` di `App.tsx`. Terdapat **3 tab aktif**:

| Tab | Nilai TabType | Deskripsi |
|---|---|---|
| Beranda | `home` | Landing page utama |
| Profil Prodi | `profil` | Halaman profil akademik |
| Mahasiswa | `mahasiswa` | Portofolio dan prestasi mahasiswa |

> `TabType` juga mendefinisikan `akademik` di `types.ts`, namun belum digunakan di routing aktual.

Pergantian tab dianimasikan menggunakan `AnimatePresence` + spring motion (`mode="wait"`).

### Server Architecture

`server.ts` menjalankan Express.js yang:

1. **Development**: Menggunakan Vite sebagai dev middleware (HMR aktif)
2. **Production**: Serve static files dari `dist/`
3. Mengekspos endpoint `/api/chat` untuk AI Chatbot Gemini

---

## Halaman dan Struktur Konten

### Tab `home` - Beranda

| Komponen | Section ID | Deskripsi |
|---|---|---|
| `HeroSection` | - | Carousel background (4 foto, auto-play 5s, swipe support, progress bar) |
| `AboutProdiSection` | `about-prodi` | Tentang prodi dengan CTA navigasi |
| `WhyInformatics` | - | Keunggulan memilih Informatika UMC |
| `LiveStats` | - | 4 metric card real-time dengan animasi count-up |
| `Fasilitas` | `fasilitas` | Galeri fasilitas (Lab Komputer, Kelas, CH, Perpustakaan) |
| `FokusPembelajaran` | - | 4 track peminatan: Software/Web, Cyber Security, AI/Data Science, IoT |
| `MBKMHub` | `mitra` | Marquee logo mitra industri MBKM dari Supabase |
| `FAQ` | - | Accordion FAQ |
| `CTA` | - | Call-to-action pendaftaran |

> `KaprodiSection` dan `NewsGrid` terdefinisi dan diimpor, tetapi **tidak dirender** di tab `home` saat ini.

### Tab `profil` - Profil Prodi

| Komponen | Section ID | Deskripsi |
|---|---|---|
| `AboutProdiSection` | `about-prodi` | Deskripsi singkat prodi |
| `VisiMisi` | `visimisi` | Visi, Misi, dan Value Pillars |
| `AkreditasiBanner` | `akreditasi` | Banner akreditasi "Baik Sekali" LAM-INFOKOM 2023, dengan modal sertifikat |
| `Fasilitas` | `fasilitas` | Fasilitas laboratorium dan ruang kuliah |
| `DosenDirectory` | `dosen` | Grid dosen + search bar + modal detail + halaman detail lengkap |

### Tab `mahasiswa` - Mahasiswa

| Komponen | Section ID | Deskripsi |
|---|---|---|
| `ProjectShowcase` | `showcase` | Kartu proyek mahasiswa dari Supabase dengan modal detail |
| `Achievement` | `prestasi` | Prestasi mahasiswa (data statis + i18n) dengan filter kategori dan modal detail |
| `Gallery` | `gallery` | Galeri foto kegiatan (lightbox modal, download button) |
| `MBKMHub` | `mitra` | Marquee logo mitra MBKM |

---

## Sistem Data

### Hook Utama: `useSupabaseFetch<T>`

Hook generik di `src/hooks/useSupabaseFetch.ts` yang:

1. Mengecek apakah `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY` terkonfigurasi
2. Jika **ya**: fetch dari Supabase, subscribe ke Realtime channel untuk update otomatis
3. Jika **tidak**: gunakan fallback data lokal (`src/data/initialData.ts`) dengan simulasi delay 350ms

**Tabel Supabase** (dari `src/lib/schema.sql`):

| Tabel | Konten |
|---|---|
| `news` | Berita dan pengumuman prodi |
| `dosen` | Direktori dosen (backup - data aktual dari `dosen.data.ts`) |
| `projects` | Proyek mahasiswa showcase |
| `alumni_tracer` | Data alumni untuk peta tracer study |
| `metrics` | Statistik real-time (LiveStats) |
| `mbkm_partners` | Logo dan nama mitra MBKM |

> **Realtime**: Tabel `metrics`, `news`, dan `projects` di-subscribe via Supabase Realtime. `metrics` memiliki simulasi pulse otomatis tiap 8 detik jika Supabase tidak terkonfigurasi.

### Data Lokal (Fallback)

- `src/data/initialData.ts` - seed data untuk semua tabel
- `src/data/dosen.data.ts` - **11 dosen aktif** dengan foto lokal, profil, SINTA URL, Scholar URL, dan email

---

## Multilingual i18n

Implementasi i18n **custom** tanpa library eksternal, berbasis React Context.

- **Context**: `src/context/LanguageContext.tsx`
- **Bahasa**: Indonesia (`id`) dan English (`en`)
- **Persistensi**: Pilihan bahasa disimpan di `localStorage` dengan key `umc_informatics_lang`
- **Default**: Bahasa Indonesia (`id`)
- **File Terjemahan**: `src/translations/id.ts` dan `src/translations/en.ts`
- **Penggunaan**: `const { t, language, setLanguage } = useLanguage()` lalu `t("key.nested")`

Language switcher tersedia di DesktopNavbar dan MobileNavbar.

---

## Animasi dan Motion System

### Tab Transition

Pergantian tab menggunakan `AnimatePresence` dengan spring animation:

- Enter: `opacity: 0, y: 12, scale: 0.99` ke `opacity: 1, y: 0, scale: 1`
- Exit: `opacity: 1` ke `opacity: 0, y: -12, scale: 0.99`

### Motion Design System (`src/lib/motion.ts`)

Preset animasi terpusat yang digunakan di seluruh komponen:

| Preset | Penggunaan |
|---|---|
| `fadeUp` | Reveal utama section heading |
| `fadeUpSm` | Reveal card dan item kecil |
| `fadeIn` | Fade tanpa gerakan |
| `slideLeft` / `slideRight` | Elemen dari samping |
| `scaleUp` | Gambar dan card yang scale-in |
| `staggerContainer` | Wrapper grid/list berurutan |
| `staggerContainerFast` | Stagger cepat (dense content) |
| `staggerContainerSlow` | Stagger lambat (section prominent) |
| `cardHoverProps` | Hover lift card (y: -4) |
| `buttonHoverProps` | Hover scale button |

### Hero Carousel

- Auto-play setiap 5 detik
- Pause on hover dan on touch
- Swipe gesture (mobile) dengan threshold 50px
- Progress bar bawah
- Dot indicator navigasi

### DomeGallery 3D

Komponen `src/components/ui/DomeGallery.tsx` — galeri foto dalam bentuk **bola 3D rotasi** menggunakan CSS `transform-style: preserve-3d` + gesture drag `@use-gesture/react`.

---

## Komponen UI

### Layout

| File | Fungsi |
|---|---|
| `Navbar.tsx` | Orchestrator navbar (global search modal, state, scroll lock) |
| `DesktopNavbar.tsx` | Navbar desktop (>=768px) dengan mega-menu dropdown |
| `MobileNavbar.tsx` | Navbar mobile (<768px) dengan slide-in drawer |
| `Footer.tsx` | Footer dengan tautan navigasi, sosial media, dan kontak |

### Global Search Modal

- Keyboard shortcut **Esc** untuk tutup
- **Focus trap**: Tab/Shift+Tab terkurung di dalam modal
- **Focus restoration**: Fokus kembali ke elemen pemicu saat modal ditutup
- `role="dialog"` dan `aria-modal="true"` untuk aksesibilitas screen reader
- Hasil pencarian mencakup semua nav links dan seluruh dosen dari `DOSEN_DATA`

### Reusable UI Components (`src/components/ui/`)

| Komponen | Deskripsi |
|---|---|
| `ChromaGrid` | Grid card dosen dengan hover effect |
| `ProfileCard` | Kartu 3D tilt interaktif (Kaprodi dan dosen detail) |
| `DomeGallery` | Galeri bola 3D rotasi dengan drag gesture |
| `ScrollStack` | Stack card dengan efek scroll |
| `PageScrollStack` | Wrapper halaman untuk ScrollStack |
| `Folder` | Komponen animasi folder interaktif |
| `cards.tsx` | Card primitif generik |
| `layout-grid.tsx` | Layout grid dengan masonry-style |

### Modals

| Modal | Trigger |
|---|---|
| `DosenModal` | Klik card dosen di ChromaGrid (info singkat) |
| `DosenDetailPage` | Klik "Detail Lengkap" dari DosenModal (halaman penuh) |
| `ProjectModal` | Klik card proyek di ProjectShowcase |
| `GalleryModal` | Klik foto di Gallery |
| `SqlModal` | Developer tool: tampilkan DDL schema Supabase |
| News Modal (inline) | Klik card berita di NewsGrid |
| Akreditasi Modal (inline) | Klik "Lihat Sertifikat" di AkreditasiBanner |

---

## Asset dan Media

### Struktur `public/`

```
public/
├── images/
│   ├── hero/              # 4 foto hero carousel (hero-1.jpg s/d hero-4.jpg)
│   ├── logo.png           # Logo UMC (PNG)
│   ├── logo.svg           # Logo UMC (SVG)
│   ├── logo-header-TI-UMC-final.svg  # Logo header navbar
│   ├── gedung.svg         # Ilustrasi gedung kampus
│   └── sertifikat.jpg     # Sertifikat akreditasi LAM-INFOKOM
├── dosen/                 # Foto 11 dosen aktif (.jpg)
├── fasilitas/             # 4 foto fasilitas (lab, kelas, CH, perpustakaan)
└── kegiatan/              # 12 foto kegiatan kampus (seminar, praktik, UTS, dll.)
```

---

## Konfigurasi dan Environment

Salin `.env.example` menjadi `.env.local` dan isi nilai yang diperlukan:

```env
# Wajib untuk AI Chatbot
GEMINI_API_KEY="..."

# URL deployment (diisi otomatis di AI Studio)
APP_URL="..."

# Opsional - tanpa ini, website tetap berjalan dengan data fallback lokal
VITE_SUPABASE_URL=""
VITE_SUPABASE_ANON_KEY=""
```

> Jika `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY` dikosongkan, semua data ditampilkan dari `src/data/initialData.ts` dan `src/data/dosen.data.ts`.

---

## Instalasi dan Pengembangan

### Prasyarat

- Node.js v18 atau lebih baru
- npm (atau bun — `bun.lock` tersedia)

### Langkah Instalasi

```bash
# 1. Clone repositori
git clone <url-repositori>
cd teknik-informatika

# 2. Install dependencies
npm install

# 3. Buat file environment
cp .env.example .env.local
# Edit .env.local dan isi GEMINI_API_KEY (dan Supabase jika digunakan)

# 4. Jalankan server development
npm run dev
```

Server akan berjalan di `http://localhost:3000`.

### Setup Supabase (Opsional)

1. Buat project di [supabase.com](https://supabase.com)
2. Jalankan DDL schema dari `src/lib/schema.sql` di Supabase SQL Editor
3. Isi `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY` di `.env.local`
4. Data akan otomatis di-fetch dari Supabase dan real-time update aktif

---

## Script yang Tersedia

| Script | Perintah | Keterangan |
|---|---|---|
| Development | `npm run dev` | Menjalankan `tsx server.ts` (Express + Vite dev middleware) |
| Build | `npm run build` | Vite build + esbuild bundle server ke `dist/` |
| Production | `npm run start` | Menjalankan `dist/server.cjs` (hasil build) |
| Type Check | `npm run lint` | Menjalankan `tsc --noEmit` |
| Clean | `npm run clean` | Hapus direktori `dist/` |

---

## Struktur Direktori

```
teknik-informatika/
├── public/
│   ├── images/hero/       # Foto hero carousel
│   ├── dosen/             # Foto dosen aktif
│   ├── fasilitas/         # Foto fasilitas
│   └── kegiatan/          # Foto kegiatan kampus
├── src/
│   ├── components/
│   │   ├── common/        # SqlModal (developer tool)
│   │   ├── home/          # HeroSection, AboutProdiSection, WhyInformatics,
│   │   │                  # LiveStats, FokusPembelajaran, FAQ, CTA,
│   │   │                  # KaprodiSection, NewsGrid
│   │   ├── layout/        # Navbar, DesktopNavbar, MobileNavbar, Footer
│   │   ├── mahasiswa/     # ProjectShowcase, Achievement, Gallery,
│   │   │                  # GalleryModal, MBKMHub, ProjectModal
│   │   ├── profil/        # VisiMisi, AkreditasiBanner, Fasilitas,
│   │   │                  # DosenDirectory, DosenModal, DosenDetailPage
│   │   └── ui/            # ChromaGrid, ProfileCard, DomeGallery,
│   │                      # ScrollStack, PageScrollStack, Folder,
│   │                      # cards, layout-grid
│   ├── context/
│   │   └── LanguageContext.tsx   # i18n context (id/en)
│   ├── data/
│   │   ├── dosen.data.ts         # Data 11 dosen aktif (statis)
│   │   └── initialData.ts        # Seed/fallback data semua tabel Supabase
│   ├── hooks/
│   │   ├── useSupabaseFetch.ts   # Hook fetch + Realtime + fallback
│   │   └── useCountUp.ts         # Hook animasi angka count-up
│   ├── lib/
│   │   ├── supabaseClient.ts     # Inisialisasi Supabase client
│   │   ├── schema.sql            # DDL schema database Supabase
│   │   └── motion.ts             # Preset animasi terpusat
│   ├── translations/
│   │   ├── id.ts                 # Terjemahan Bahasa Indonesia
│   │   └── en.ts                 # Terjemahan Bahasa Inggris
│   ├── App.tsx                   # Root component + tab routing
│   ├── main.tsx                  # React entry point
│   ├── index.css                 # Design tokens + Tailwind + global styles
│   └── types.ts                  # TypeScript interfaces dan types
├── server.ts                     # Express server (dev + prod + /api/chat)
├── vite.config.ts                # Vite + Tailwind v4 + alias konfigurasi
├── tsconfig.json                 # TypeScript konfigurasi
├── styleguide.md                 # Panduan desain dan komponen
├── .env.example                  # Template environment variables
└── package.json
```

---

## Kontribusi dan Catatan Pengembangan

Project ini dikembangkan untuk kebutuhan internal Program Studi S1 Teknik Informatika UMC. Untuk laporan bug atau kendala teknis, hubungi tim pengembang.

> **Catatan**: Panduan desain sistem tersedia di [`styleguide.md`](./styleguide.md) — mencakup token warna, tipografi, komponen, dan konvensi penulisan kode.
