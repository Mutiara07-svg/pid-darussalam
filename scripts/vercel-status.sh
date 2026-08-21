#!/usr/bin/env bash
set -u
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
cd "$REPO_ROOT" || exit 1

echo "Vercel account:"
npx --yes vercel@latest whoami || exit 1

echo
echo "Recent deployments:"
npx --yes vercel@latest list
