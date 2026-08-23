# PID Darussalam Landing Page

Landing page Perguruan Islam Darussalam menggunakan Next.js App Router, React, TypeScript, dan Tailwind CSS. Project ini frontend-only: tidak ada backend, CMS, database, authentication, atau Supabase.

## Menjalankan project

```bash
cd web
npm install
npm run dev
```

Buka `http://localhost:3000`.

Sebelum merge:

```bash
npm run lint
npm run build
```

## Asset yang sudah dipetakan

Kode sekarang sudah menunggu nama file persis seperti yang sudah ditentukan. Kamu tinggal menaruh file gambar ke lokasi berikut tanpa perlu mengubah kode lagi:

```text
web/public/images/
├── branding/
│   └── logo-pid-icon.png
├── hero/
│   ├── upacara-kemerdekaan-1.jpg
│   ├── upacara-kemerdekaan-2.jpg
│   ├── upacara-kemerdekaan-3.jpg
│   ├── upacara-kemerdekaan-4.jpg
│   └── upacara-kemerdekaan-5.jpg
├── facilities/
│   ├── cikunir/
│   │   ├── Kelas-1.jpg
│   │   ├── Lab Comp.jpg
│   │   ├── Koperasi.jpg
│   │   ├── Kelas-3.jpg
│   │   ├── Masjid.jpg
│   │   ├── Kelas-2.jpg
│   │   ├── Perpus.jpg
│   │   ├── Kantor.jpg
│   │   ├── UKS.jpg
│   │   ├── Lapangan-1.jpg
│   │   ├── Lapangan-2.jpg
│   │   └── Kolam Renang.jpg
│   └── pekayon/
├── school-units/
└── news/
```

**Penting:** nama file dan kapitalisasi harus sama persis, terutama saat nanti dijalankan di Vercel/Linux.

Hero, logo, dan 12 fasilitas Unit Cikunir sudah dipetakan di `web/data/site.ts` dan `web/data/facilities.ts`.

Gambar Unit Sekolah dan Berita belum diberi nama oleh user, jadi slotnya tetap kosong dan bisa diisi nanti melalui:

- `web/data/schoolUnits.ts`
- `web/data/news.ts`

## Memasukkan tautan

Tautan sengaja masih kosong supaya bisa diisi manual:

- Facebook, X, Instagram, YouTube utama: `web/data/site.ts`
- WhatsApp dan Instagram setiap unit sekolah: `web/data/schoolUnits.ts`

Tautan internal ke halaman Profil, Unit Sekolah, Berita, dan halaman lanjutan lainnya sudah tersedia.

## Perbaikan responsive

Versi ini sudah disesuaikan ulang agar:

- tidak memiliki `min-width: 320px` yang memaksa overflow ketika browser di-zoom
- navbar desktop tidak membungkus menu; pada viewport yang mulai sempit otomatis berubah ke mobile menu
- logo memakai file `logo-pid.png` utuh tanpa duplikasi tulisan HTML
- Visi/Misi menggunakan ukuran teks berbasis lebar panel sehingga kata panjang tidak keluar kolom
- layout Unit Sekolah, galeri, berita, footer, dan alur pendaftaran berubah mengikuti breakpoint yang lebih aman
- tab fasilitas tidak overflow pada layar kecil
- paragraf utama dan teks panjang memakai rata kanan-kiri
- reveal animation bekerja ulang saat scroll ke bawah **dan** kembali ke atas
- hover desktop dan active/tap mobile dipisahkan agar interaksinya tidak terasa macet di perangkat sentuh
- horizontal overflow dicegah tanpa mengunci minimum lebar halaman

## Halaman lanjutan kosong

Route berikut sudah tersedia tetapi sengaja belum diberi isi:

- `/profil`
- `/unit-sekolah/[slug]`
- `/sarana-prasarana`
- `/berita`
- `/berita/[slug]`
- `/registrasi`
- `/hubungi-kami`

## Git / Vercel

Workflow yang disarankan:

```text
feature/* → staging → main
```

Di Vercel:

- Root Directory: `web`
- `main` → Production Deployment
- `staging` dan `feature/*` → Preview Deployment


## Deployment otomatis ke Vercel

Project sudah dilengkapi helper Git/GitHub dan setup Vercel CLI + Git Integration. Jika repository GitHub belum disiapkan, dari **root project** jalankan:

```bash
bash scripts/setup-git.sh
```

Setelah repository memiliki branch `main` dan `staging`, lanjutkan:

```bash
bash scripts/setup-vercel.sh
```

Saat Vercel menanyakan lokasi source code, pilih/ketik:

```text
./web
```

Setelah Git Integration berhasil terhubung:

- push ke `staging` -> Vercel Preview otomatis
- push ke `main` -> Vercel Production otomatis
- branch `feature/*` -> Preview Deployment otomatis

Panduan lengkap ada di [`VERCEL_DEPLOYMENT.md`](./VERCEL_DEPLOYMENT.md).

> Catatan: perintah `npm run dev`, `npm run build`, dan `npm install` tetap dijalankan dari folder `web`. Script Vercel dijalankan dari root repository.
