#!/usr/bin/env bash
# Deploy the app to Cloudflare Pages without publishing server-side sources.
# Usage: ./deploy-pages.sh [branch]   (branch defaults to release/prod = production)
set -euo pipefail
ROOT="$(cd "$(dirname "$0")" && pwd)"
BRANCH="${1:-release/prod}"
OUT="$(mktemp -d)"
trap 'rm -rf "$OUT"' EXIT
tar -C "$ROOT" -cf - \
  --exclude=./.git --exclude=./.wrangler \
  --exclude=./push-server --exclude=./supabase --exclude=./docs \
  --exclude=./README.md --exclude=./deploy-pages.sh . | tar -C "$OUT" -xf -
"${WRANGLER:-npx wrangler}" pages deploy "$OUT" --project-name pump-app --branch "$BRANCH" --commit-dirty=true
