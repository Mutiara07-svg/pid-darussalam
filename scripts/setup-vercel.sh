#!/usr/bin/env bash
set -u

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
cd "$REPO_ROOT" || exit 1

printf '\nPID Darussalam - Vercel setup\n'
printf '%s\n' '================================'

if [ ! -f "web/package.json" ]; then
  echo "ERROR: web/package.json tidak ditemukan. Jalankan script dari project PID Darussalam yang benar."
  exit 1
fi

if [ ! -d ".git" ]; then
  cat <<'MSG'
ERROR: folder ini belum menjadi Git repository.

Buat/connect repository GitHub terlebih dahulu, lalu jalankan script ini lagi.
Lihat VERCEL_DEPLOYMENT.md bagian "Siapkan repository GitHub".
MSG
  exit 1
fi

echo "Repository : $REPO_ROOT"
echo "Next.js    : $REPO_ROOT/web"
echo

echo "Memeriksa Vercel CLI terbaru..."
if ! npx --yes vercel@latest --version; then
  echo "ERROR: Vercel CLI tidak dapat dijalankan. Periksa koneksi internet/Node.js/npm."
  exit 1
fi

echo
if ! npx --yes vercel@latest whoami >/dev/null 2>&1; then
  echo "Belum login ke Vercel. Proses login akan dimulai."
  npx --yes vercel@latest login || exit 1
fi

echo
cat <<'MSG'
SETUP PERTAMA
-------------
Vercel akan menanyakan konfigurasi project.
PENTING: saat ditanya lokasi source code, jawab:

  ./web

Untuk deployment pertama, script memakai --prod supaya langsung tersedia URL production.
MSG

echo
read -r -p "Lanjut setup/deploy Vercel sekarang? [y/N] " answer
case "$answer" in
  y|Y|yes|YES)
    ;;
  *)
    echo "Dibatalkan. Tidak ada deployment yang dijalankan."
    exit 0
    ;;
esac

echo
npx --yes vercel@latest --prod
DEPLOY_EXIT=$?
if [ "$DEPLOY_EXIT" -ne 0 ]; then
  echo
  echo "Deployment awal gagal. Perbaiki pesan error di atas lalu jalankan script ini lagi."
  exit "$DEPLOY_EXIT"
fi

echo
cat <<'MSG'
Menghubungkan project ke Git repository...
Jika browser meminta izin GitHub/Vercel, berikan akses ke repository PID.
MSG

if npx --yes vercel@latest git connect --yes; then
  echo
  echo "Git Integration terhubung."
else
  echo
  cat <<'MSG'
Git Integration belum berhasil terhubung.
Deployment pertama tetap sudah dibuat.

Setelah authorization GitHub/Vercel selesai, jalankan manual:
  npx vercel@latest git connect --yes
MSG
fi

echo
cat <<'MSG'
SELESAI
-------
Workflow yang diharapkan:
  staging push -> Vercel Preview otomatis
  main push    -> Vercel Production otomatis

Untuk melihat deployment:
  npx vercel@latest list

Panduan lengkap:
  VERCEL_DEPLOYMENT.md
MSG
