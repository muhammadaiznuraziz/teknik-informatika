# Portal Prodi Teknik Informatika UMC

Web portal interaktif untuk Program Studi S1 Teknik Informatika Universitas Muhammadiyah Cirebon. Portal ini dirancang untuk menampilkan informasi akademik, prestasi mahasiswa, profil dosen, serta portofolio proyek mahasiswa.

## Fitur Utama

- **Live Stats:** Menampilkan statistik real-time prodi (Mahasiswa, Alumni, Mitra, Magang).
- **Direktori Dosen:** Informasi profil dan keahlian dosen pengampu.
- **Project Showcase:** Galeri karya inovatif mahasiswa.
- **Kabar Prodi:** Berita dan pengumuman terbaru seputar kegiatan akademik.
- **MBKM Hub:** Informasi kemitraan strategis industri.

## Tech Stack

- **Framework:** React 19 (TypeScript)
- **Styling:** Tailwind CSS v4
- **Animation:** Framer Motion / Motion
- **Database/API:** Supabase
- **Icons:** Lucide React
- **Build Tool:** Vite

## Pengembangan

### Prasyarat

- Node.js (v18+)
- npm atau yarn

### Instalasi

1. Clone repositori ini:
   ```bash
   git clone <url-repositori>
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Jalankan server pengembangan:
   ```bash
   npm run dev
   ```

## Struktur Proyek

```text
src/
├── components/    # Komponen UI (home, profil, mahasiswa, layout, ui)
├── context/       # State management (Theme)
├── data/          # Mock data (initialData.ts, dosen.data.ts)
├── hooks/         # Custom hooks (useSupabaseFetch, useCountUp)
├── lib/           # Konfigurasi library (supabaseClient)
└── types.ts       # Definisi TypeScript
```

## Kontribusi

Proyek ini dikembangkan untuk kebutuhan internal Prodi Teknik Informatika UMC. Jika terdapat kendala atau bug, silakan hubungi tim pengembang terkait.
