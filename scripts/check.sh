#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

if [ ! -d node_modules ]; then
  echo "[check] Installing dependencies..."
  npm ci --no-audit --no-fund || npm install --no-audit --no-fund
fi

echo "[check] 1/4 TypeScript typecheck"
npm run typecheck

echo "[check] 2/4 Historical data & local PD media verification"
npm run verify:history

echo "[check] 3/4 Production Vite build"
npm run build

echo "[check] 4/4 Acceptance smoke test"
npm run test:acceptance

echo "[check] ALL CHECKS PASSED"
