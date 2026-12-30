#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
cd "$ROOT_DIR"

COUNTER_FILE="${TMPDIR:-/tmp}/ar1957_stop_failures"
FAILS=0
if [ -f "$COUNTER_FILE" ]; then
  FAILS="$(cat "$COUNTER_FILE" 2>/dev/null || echo 0)"
fi

if OUTPUT="$(bash scripts/check.sh 2>&1)"; then
  rm -f "$COUNTER_FILE"
  exit 0
else
  FAILS=$((FAILS + 1))
  echo "$FAILS" > "$COUNTER_FILE"
  echo "$OUTPUT" | tail -n 80 >&2
  if [ "$FAILS" -ge 3 ]; then
    echo "[on-stop] 连续 3 次自动验收失败，已触发熔断退出。" >&2
    rm -f "$COUNTER_FILE"
    exit 0
  fi
  exit 2
fi
