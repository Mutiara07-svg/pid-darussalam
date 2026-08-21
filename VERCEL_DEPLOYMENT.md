# Deployment PID Darussalam ke Vercel

Project ini disiapkan untuk workflow:

```text
feature/* -> staging -> main
                 |        |
                 |        +-> Vercel Production
                 +----------> Vercel Preview (branch staging)
```

Vercel Git Integration akan membuat deployment otomatis setiap kali branch yang sudah di-push ke GitHub berubah. `main` dipakai sebagai Production Branch, sedangkan `staging` dan branch lain menjadi Preview Deployment.

## Penting sebelum mulai

- Jalankan perintah Vercel dari **root repository** `pid-darussalam-landing-page`, bukan dari folder `web`, ketika melakukan setup pertama kali.
- Saat Vercel menanyakan lokasi source code, jawab **`./web`**.
- Untuk menjalankan Next.js secara lokal, tetap masuk ke `web` terlebih dahulu (`cd web`).
- Jangan commit folder `.vercel/`; folder tersebut sudah di-ignore.
- Project ini tidak memerlukan environment variable untuk landing page saat ini.

## 1. Siapkan repository GitHub

Jika repository GitHub belum ada, buat repository kosong terlebih dahulu. Setelah itu dari root project:

```bash
git init
git branch -M main
git add .
git commit -m "chore: initial PID Darussalam landing page"
git remote add origin <URL_REPOSITORY_GITHUB>
git push -u origin main

git checkout -b staging
git push -u origin staging
```

Jika repository dan branch sudah ada, jangan ulangi `git init`. Cukup pastikan:

```bash
git remote -v
git branch -a
```

## 2. Setup Vercel lewat CLI

Cara paling mudah adalah menjalankan script yang sudah disediakan:

```bash
bash scripts/setup-vercel.sh
```

Script menggunakan `npx vercel@latest`, jadi tidak perlu memasang Vercel CLI global.

Pada setup pertama, Vercel akan membuka proses login/otorisasi. Gunakan akun/email Vercel yang saat ini diperbolehkan untuk project PID. Email tidak ditulis di source code dan dapat diganti/ditransfer secara terpisah di kemudian hari bila diperlukan.

Saat muncul prompt sejenis:

```text
Set up and deploy "..."?      -> Yes
Which scope?                  -> pilih akun/team yang akan memiliki project
Link to existing project?     -> No (kalau project ini belum pernah dibuat)
What's your project's name?   -> pid-darussalam (atau nama yang diinginkan)
In which directory is your code located? -> ./web
Want to modify these settings? -> No
```

Setelah deployment pertama selesai, script akan mencoba menjalankan:

```bash
npx vercel@latest git connect --yes
```

Ini menghubungkan Vercel Project dengan repository GitHub agar push berikutnya bisa deploy otomatis. Jika GitHub/Vercel meminta authorization di browser, izinkan akses ke repository PID lalu jalankan script kembali atau jalankan command `git connect` secara manual.

## 3. Hasil workflow setelah Git Integration terhubung

### Staging

Setiap perubahan yang di-push ke `staging`:

```bash
git checkout staging
git add .
git commit -m "feat: update landing page"
git push origin staging
```

akan membuat/update **Preview Deployment** di Vercel secara otomatis. Branch `staging` mendapatkan branch URL yang mengikuti deployment terbaru dari branch tersebut.

### Production

Setelah staging sudah dicek, merge ke `main`:

```bash
git checkout main
git pull origin main
git merge staging
git push origin main
```

Push ke `main` akan membuat **Production Deployment** otomatis.

Untuk kerja tim, lebih baik merge `staging -> main` lewat Pull Request supaya perubahan production bisa direview sebelum live.

## 4. Manual deploy sebagai fallback

Automatic deploy normalnya berasal dari GitHub integration. Jika sewaktu-waktu Git integration bermasalah, deployment manual tetap dapat dilakukan.

Preview manual:

```bash
npx vercel@latest
```

Production manual:

```bash
npx vercel@latest --prod
```

Cek deployment:

```bash
npx vercel@latest list
```

atau:

```bash
bash scripts/vercel-status.sh
```

## 5. Root Directory Vercel

Karena Next.js berada di folder `web`, Vercel Project harus menggunakan:

```text
Root Directory: web
Framework: Next.js
Build Command: npm run build (default)
Install Command: npm install (default)
Output Directory: .next (default)
```

Setup CLI pertama dengan jawaban `./web` pada pertanyaan source directory adalah bagian penting dari konfigurasi ini.

## 6. Jika automatic deployment tidak jalan

Cek ini secara berurutan:

```bash
npx vercel@latest whoami
npx vercel@latest project ls
npx vercel@latest list
npx vercel@latest git connect --yes
```

Lalu pastikan push benar-benar sampai ke GitHub:

```bash
git status
git branch --show-current
git remote -v
git log -1 --oneline
git push
```

Pada Vercel Hobby/private repository, identitas author commit dapat memengaruhi Git deployment. Cek email commit:

```bash
git log -1 --format="%an <%ae>"
```

Pastikan email tersebut adalah email yang dikenali oleh akun GitHub yang memiliki akses ke project Vercel.

## 7. Tidak perlu GitHub Actions

Project ini sengaja **tidak** menambahkan workflow GitHub Actions untuk deployment Vercel. Vercel Git Integration sudah menangani automatic Preview/Production deployment dan menghindari deployment ganda.
