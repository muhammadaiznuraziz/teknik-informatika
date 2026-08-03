# TODO: Migrasi Styling ke Tailwind CSS

## Langkah

- [x] 0. Analisis seluruh file & rencana disetujui pengguna
- [x] 1. Setup Tailwind v4 `@theme` (brand colors + font Geist/Inter) di `src/index.css`
- [x] 2. Tambah Google Fonts (Geist + Inter) di `index.html`
- [x] 3. Migrasi `AboutProdiSection.tsx` (hapus next/font, inline style, hex arbitrary)
- [x] 4. Migrasi `Navbar.tsx` (konversi dynamic colors ke Tailwind classes)
- [x] 5. Konversi hex arbitrary ke theme tokens: `LiveStats`, `KaprodiSection`, `VisiMisi`, `MBKMHub`
- [x] 6. Pindahkan keyframes ProfileCard ke `index.css`
- [x] 7. Verifikasi: `npx vite build` sukses & theme tokens ter-compile di CSS
