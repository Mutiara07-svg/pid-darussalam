#!/usr/bin/env bash
set -u

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
cd "$REPO_ROOT" || exit 1

printf '\nPID Darussalam - Git/GitHub setup\n'
printf '%s\n' '=================================='

if ! command -v git >/dev/null 2>&1; then
  echo "ERROR: Git belum tersedia di komputer ini."
  exit 1
fi

if [ ! -d ".git" ]; then
  git init || exit 1
fi

git branch -M main || exit 1

echo
if git remote get-url origin >/dev/null 2>&1; then
  echo "Remote origin saat ini:"
  git remote get-url origin
  read -r -p "Gunakan remote tersebut? [Y/n] " keep_remote
  case "$keep_remote" in
    n|N|no|NO)
      read -r -p "Masukkan URL repository GitHub: " repo_url
      [ -n "$repo_url" ] || { echo "URL tidak boleh kosong."; exit 1; }
      git remote set-url origin "$repo_url" || exit 1
      ;;
    *) ;;
  esac
else
  read -r -p "Masukkan URL repository GitHub: " repo_url
  [ -n "$repo_url" ] || { echo "URL tidak boleh kosong."; exit 1; }
  git remote add origin "$repo_url" || exit 1
fi

echo
if git rev-parse --verify HEAD >/dev/null 2>&1; then
  echo "Repository sudah memiliki commit. Tidak membuat initial commit baru."
else
  git add . || exit 1
  git commit -m "chore: initial PID Darussalam landing page" || exit 1
fi

echo
echo "Push main ke GitHub..."
git push -u origin main || exit 1

if git show-ref --verify --quiet refs/heads/staging; then
  echo "Branch staging sudah ada secara lokal."
else
  git branch staging main || exit 1
fi

echo "Push staging ke GitHub..."
git push -u origin staging || exit 1

echo
cat <<'MSG'
Git setup selesai.

Branch:
  main    -> production
  staging -> preview/staging

Berikutnya jalankan:
  bash scripts/setup-vercel.sh
MSG
