# 📐 Style Guide — Landing Page Prodi TI UMC

> Referensi baku untuk developer & contributor. Semua kode baru harus mengikuti gaya yang tercantum di sini.

---

## 1. Design Tokens

Semua token didefinisikan di `src/index.css` dalam blok `@theme`. Jangan hardcode nilai warna, spacing, atau radius di JSX — pakai utility Tailwind yang memetkannya atau referensi CSS variable.

### Warna Brand

| Nama token              | Nilai     | Kegunaan                                     |
| ----------------------- | --------- | -------------------------------------------- |
| `--color-primary`       | `#800000` | Merah maroon utama (CTA, tombol, aksen teks) |
| `--color-primary-light` | `#a31c1c` | State hover/active                           |
| `--color-primary-dark`  | `#540808` | State pressed / overlay gelap                |
| `--color-primary-deep`  | `#2f0404` | Background gelap berlapis                    |
| `--color-maroon`        | `#700b0b` | Aksen alternatif                             |
| `--color-secondary`     | `#003366` | Warna nuansa biru gelap (subtitle, tag)      |
| `--color-accent`        | `#f59e0b` | Emas/kuning (highlight, badge, badge-warna)  |

### Warna Semantik

| Token                | Light     | Dark                                    |
| -------------------- | --------- | --------------------------------------- |
| `--color-background` | `#ffffff` | (derived from `--background`) `#0a0e17` |
| `--color-surface`    | `#f8fafc` | `#111827`                               |
| `--color-card`       | `#ffffff` | `#141c2e`                               |
| `--color-foreground` | `#111111` | `#f8fafc`                               |
| `--color-muted`      | `#64748b` | `#94a3b8`                               |
| `--color-border`     | `#e2e8f0` | `rgba(255,255,255,0.08)`                |
| `--color-success`    | `#10b981` | —                                       |
| `--color-warning`    | `#f59e0b` | —                                       |
| `--color-danger`     | `#ef4444` | —                                       |

> Dark mode dipicu elemen `.dark` (dari `ThemeContext`). Semua semanti color di-dark otomatis bergeser via CSS.

### Typography

| Level                 | Font                                | Ukuran (dasar)     | Berat    | Catatan                                             |
| --------------------- | ----------------------------------- | ------------------ | -------- | --------------------------------------------------- |
| Body / text           | `var(--font-sans)` → Inter          | —                  | normal   | `antialiased` aktif di root                         |
| Heading H1–H6         | `var(--font-display)` → Geist/Inter | (biasanya 3xl→3xs) | bold     | **Selalu** pakai font display                       |
| label / caption kecil | Inter                               | ~0.75rem–0.875rem  | semibold | `uppercase tracking-widest` untuk subtitle kategori |

**Tingkat type scale yang dipakai di proyek** (contoh dari component):

- Hero title: `text-4xl`/`text-5xl` `font-bold leading-tight`
- Subtitle hero: `text-lg` `text-muted`
- Section title: `text-3xl`–`text-4xl` `font-bold`
- Badge kategori: `text-xs uppercase tracking-widest text-red-300 opacity-90`
- Caption / meta: `text-sm text-muted`

**Gradient text** (misal judul hero utamakan vibe merah→emas):

```tsx
<h2 className="text-gradient">teks dengan gradient merah→emas</h2>
```

Adit di `index.css`:

```css
.text-gradient {
  background: linear-gradient(
    135deg,
    var(--color-primary) 0%,
    var(--color-accent) 100%
  );
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
```

### Spacing

- `--space-section: 5rem` → gunakan untuk gap antar major section (`py-20` ≈ 5rem)
- `--space-container: 1.5rem` → padding horizontal container standar
- Container custom: `.container-custom` (max-width 1280px, padding-inline 1.5rem)
- Di JSX: lebih baik pakai utility Tailwind yang sudah memetakan token ini secara tidak langsung (`px-6` = 1.5rem, `py-20` = 5rem). Ketika butuh presisi, referensi langsung ke `var(--space-…)`.

### Border Radius

| Token | Nilai    | Penggunaan umum                        |
| ----- | -------- | -------------------------------------- |
| `xs`  | 0.25rem  | input, chip                            |
| `sm`  | 0.375rem | tombol kecil                           |
| `md`  | 0.5rem   | card kecil, badge                      |
| `lg`  | 0.75rem  | kartu standar                          |
| `xl`  | 1rem     | kartu gallery, feature card            |
| `2xl` | 1.5rem   | hero card, kartu dengan overlay gambar |

Component contoh: `HoverRevealCards` pakai `rounded-2xl`. Card umumnya `rounded-xl` atau `rounded-2xl` untuk kesan "modern academic".

### Shadow

| Token            | Nilai                                | Kapan pakai             |
| ---------------- | ------------------------------------ | ----------------------- |
| `--shadow-soft`  | `0 4px 20px -2px rgba(0,0,0,0.05)`   | container, panel ringan |
| `--shadow-card`  | `0 10px 30px -5px rgba(0,0,0,0.08)`  | kartu standar           |
| `--shadow-hover` | `0 20px 40px -10px rgba(0,0,0,0.12)` | hover state kartu/CTA   |

Di JSX umumnya dipanggil: `shadow-lg` / `shadow-xl` / `shadow-card` (custom class jika sudah di-define). Gunakan `hover:shadow-hover`.

---

## 2. Dark Mode

Dark mode diaktifkan melalui class `.dark` (di-root atau `html`). Ganti tema via `ThemeContext` (toggle di Navbar / Footer).

Aturan:

- **Semantic color** dikenal dari `@theme` tapi dipetakan ulang di `@layer base` dengan:
  ```css
  :root {
    --background: #fff;
    --surface: #f8fafc;
    --card: #fff;
    --foreground: #111;
    --muted: #64748b;
    --border: #e2e8f0;
  }
  html.dark,
  .dark {
    --background: #0a0e17;
    --surface: #111827;
    --card: #141c2e;
    --foreground: #f8fafc;
    --muted: #94a3b8;
    --border: rgba(255, 255, 255, 0.08);
  }
  ```
- **Gunakan** utility Tailwind `dark:` variant untuk pengaturan eksplisit jika perlu. Contoh: `bg-surface dark:bg-card`.
- **Glass effect** (`.glass`) otomatis menyesuaikan di-dark:
  ```css
  .glass {
    background: rgba(255, 255, 255, 0.75);
    backdrop-filter: blur(12px);
    border: 1px solid rgba(255, 255, 255, 0.2);
  }
  .dark .glass {
    background: rgba(20, 28, 46, 0.75);
    border-color: rgba(255, 255, 255, 0.08);
  }
  ```
- **Selection** (tereh dipilih) selalu warna primary:
  ```css
  ::selection {
    background-color: var(--color-primary);
    color: #fff;
  }
  ```
- **Scrollbar** kustom: thumb berwarna `--color-primary`, track mengikuti `--background`. Di-dark tetap merah maroon utama.

---

## 3. Utility Classes (Global)

Definisi di `index.css` (bukan Tailwind default config):

| Class               | Definisi                                                        | Kegunaan                                         |
| ------------------- | --------------------------------------------------------------- | ------------------------------------------------ |
| `.container-custom` | `max-width:1280px; margin:auto; padding-inline:1.5rem`          | pembungkus konten utama                          |
| `.text-gradient`    | background merah→emas, teks transparan                          | judul hero, tulisan penekanan                    |
| `.glass`            | background semi-transparan + blur + border halus                | panel floating, navbar transparan, modal overlay |
| `.dark .glass`      | varian gelap otomatis                                           | —                                                |
| `.focus-ring`       | `focus-visible` menampilkan outline 2px background + ring merah | aksesibilitas fokus keyboard                     |

> **Penting**: jangan tulis warna/random inline di JSX kecuali memang variation sementara. Prefer utility + token.

---

## 4. Pola Komponen

### 4.1 Struktur Komponen

- Semua componentReactFC dengan props typed dari `types.ts` (lihat `CardItem`, `HoverRevealCardsProps`, dll).
- Gunakan `key` prop yang stabil saat `.map()`.
- Event handler pakai `onClick`, `onCardClick`, dst dengan nama jelas.
- Hindari efek samping di render murni; logic asinkron/state ditaruh di parent atau hook terpisah.

### 4.2 Pola Card / Grid

Contoh nyata di `components/ui/cards.tsx` (HoverRevealCards):

- Wrapper: `group grid w-full max-w-7xl grid-cols-1 gap-6 ... sm:grid-cols-2 md:grid-cols-4`
- Card: `relative h-80 cursor-pointer overflow-hidden rounded-2xl bg-cover bg-center shadow-lg`
- Hover: `group-hover:scale-[0.97] group-hover:opacity-60 group-hover:blur-[2px]`
- Fokus keyboard: `focus-visible:!scale-105 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2`
- Badge kategori: `text-xs font-bold uppercase tracking-widest text-red-300 opacity-90`
- Judul card: `mt-1 text-lg font-bold leading-snug text-white`

Pola umum:

- Card berbasis gambar: pakai `bg-cover bg-center` dengan overlay gradient ke-bawah (dark) biar teks tetap terbaca.
- Card tekstual: pakai background `--color-card` / `bg-card`, border `border-border`.
- Hover state kartu sebaiknya **tidai** mengubah ukuran secara drastis — cukup `hover:scale-105` atau `scale-[0.97]` dikit.

### 4.3 Navigasi & Layout

- Navbar: fixed/sticky atas, glass atau solid tergantung konteks scroll. Mode switch + navigasi tab (`home`, `profil`, `mahasiswa`).
- Footer: identitas prodi, link cepat, copyright.
- Tab: `App.tsx` pakai `AnimatePresence mode="wait"` + spring transition `stiffness:350, damping:30` (gerakan halus). Setiap tab content dibungkus `motion.div` dengan `key={activeTab}`.

### 4.4 Layanan Animasi (Framer Motion / motion)

- Import dari `motion/react`, bukan Framer Motion lama (`framer-motion`). Contoh: `import { motion, AnimatePresence } from "motion/react"`.
- Tab swap: `initial={{opacity:0,y:12,scale:0.99}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:-12,scale:0.99}}`.
- Card/element entrance: `initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.6, ease:"easeOut"}}`.
- Scroll-triggered reveal: gunakan `whileInView` atau wrap dengan Lenis + Intersection Observer kalau perlu.
- Hindari animasi yang mengganggu aksesibilitas; test dengan `prefers-reduced-motion`.

### 4.5 Tipe Data & Struktur Data

Semua shape data ditaruh di `src/types.ts`. Data statis awal di `src/data/initialData.ts`.

| Interface              | Kegunaan                    |
| ---------------------- | --------------------------- |
| `NewsItem`             | berita/proker               |
| `DosenItem`            | data dosen + foto           |
| `StudentProject`       | karya mahasiswa             |
| `AlumniTracer`         | tracer alumni + koordinat   |
| `MetricItem`           | angka statistik (LiveStats) |
| `MBKMPartner`          | mitra industri              |
| `Course`               | kurikulum mata kuliah       |
| `CareerRecommendation` | rekomendasi career path     |

> Semua ID menggunakan pola string deskriptif (`d1`, `p1`, `a1`, dll). Jangan pakai index array sebagai key.

### 4.6 Hook & Client

- `useSupabaseFetch`: fetch data dari Supabase, handle loading/error. Import di component yang perlu data dinamis.
- `useCountUp`: animasi angka counter (biasanya di LiveStats).
- `lib/supabaseClient.ts`: inisialisasi supabase client, pakai env `VITE_SUPABASE_URL` / `VITE_SUPABASE_ANON_KEY`.
- Environment: copas `.env.example` → `.env` dan isi dua variable Supabase.

---

## 5. Typography Patterns (Rekomendasi)

### Judul Section

```tsx
<h2 className="text-3xl md:text-4xl font-bold text-foreground">
  Judul Section
</h2>
```

### Subtitle / lead paragraph

```tsx
<p className="mt-2 text-base text-muted/80 max-w-2xl">Paragraf pengantar...</p>
```

### Badge / tag

```tsx
<span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#800000]/10 text-[#800000]">
  Kategori
</span>
```

### Meta / caption

```tsx
<div className="flex items-center gap-4 text-sm text-muted">
  <span>📅 18 Mei 2024</span>
  <span className="px-2 py-0.5 rounded bg-muted/50 text-xs">Prestasi</span>
</div>
```

### CTA Tombol

- Primary: `bg-primary hover:bg-primary-light text-white rounded-xl px-6 py-3 font-semibold transition-all`.
- Outline/ghost: `border border-border hover:bg-surface rounded-xl px-6 py-3`.

---

## 6. Pola Warna dalam Component

| Elemen                      | Rekomendasi                                                     |
| --------------------------- | --------------------------------------------------------------- |
| background section utama    | `bg-background` (putih di-light, gelap di-dark)                 |
| container di dalam section  | `container-custom` atau `max-w-7xl mx-auto px-6`                |
| card                        | `bg-card border border-border shadow-card rounded-xl`           |
| teks judul                  | `text-foreground` (gelap di-light, terang di-dark)              |
| teks body                   | `text-foreground/80` atau `text-muted`                          |
| aksen merah (badge/tag/CTA) | pakai `text-primary` / `bg-primary`                             |
| highlight emas              | `text-accent` / `bg-accent`                                     |
| overlay teks di gambar      | gradient `from-black/70 to-transparent` atau `bg-gradient-to-t` |

---

## 7. Pola Dark / Light Consistency

- **Selalu** test komponen di-light dan dark. Buka toggle theme di Navbar, lihat apakah kontras teks tetap OK.
- Hindari hardcoded warna putih/hitam kecuali benar-benar diperlukan (misal teks di atas gambar dengan gradient). Gunakan `text-foreground`, `text-muted`, `bg-background`, `bg-card`, `border-border`.
- Icon dan decorative elements boleh pakai warna brand tapi tetap perlu kontras.
- Glass (`bg-glass`) sudah menangani dual mode; tidak perlu tambah `dark:` lagi.

---

## 8. Aksesibilitas

- Semua tombol/interactive elemen butuh `focus-visible` styling (sudah ada `.focus-ring` dan dipakai komponen).
- Gambar yang informatif wajib punya `alt`. Gambar dekoratif `aria-hidden="true"`.
- Ubah `role` yang tepat: contoh `role="list"` dan `role="listitem"` sudah dipakai di `HoverRevealCards`.
- Tombol/kartu yang punya action tambahkan `aria-label` (contoh: `aria-label={`${item.title}, ${item.subtitle}`}`).
- Hindari warna sebagai satu-satunya petanda info; tambahkan ikon/label.

---

## 9. Checklist Sebelum Commit Komponen Baru

- [ ] Menggunakan design tokens (warna via Tailwind/semantic) atau class utility yang sudah ada; tidak hardcode warna acak.
- [ ] Typography: heading pakai `font-display` (Tailwind `font-sans` otomatis bisa, tapi heading sebaiknya di-set tegas bila diperlukan), body pakai `font-sans`.
- [ ] Dark mode: tes di-dark, tidak ada warna yang hilang/menjadi tidak terbaca.
- [ ] Spacing: konsisten pakai scale (`py-20`, `gap-6`, `px-6`, `p-4`), nggak random `mt-7 mb-13`.
- [ ] Hover/focus state ada di elemen interaktif.
- [ ] Responsive: tes di mobile-minimum. Grid collapse ke `grid-cols-1`, text tidak overflow.
- [ ] Aksesibilitas: `alt`, `aria-label`, fokus keyboard berfungsi.

---

## 10. Referensi Implementasi

| File                           | Isi                                                                         |
| ------------------------------ | --------------------------------------------------------------------------- |
| `src/index.css`                | Semua token, base styles, custom utility, scrollbar, sphere styles          |
| `src/types.ts`                 | Shape data dan tipe enum                                                    |
| `src/data/initialData.ts`      | Data statis awal (metrik, berita, dosen, project, alumni, mitra, kurikulum) |
| `src/components/ui/cards.tsx`  | Pola card hover-reveal, typography badge, overlay                           |
| `src/App.tsx`                  | Struktur tab, motion/animation pattern, wrapper tema                        |
| `src/context/ThemeContext.tsx` | Provider dark/light toggle                                                  |
| `src/lib/supabaseClient.ts`    | Init Supabase client                                                        |

---

> Jika ada komponen baru yang tidak cocok dengan guide ini, diskusi dulu sebelum di-merge: ada dua pendek saat menulis style yang belum tercover di sini.
