#!/usr/bin/env bash
set -euo pipefail

PORT="${1:-8080}"
ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

echo "Serving VU Meter from $ROOT_DIR on http://127.0.0.1:${PORT}"
python3 -m http.server "$PORT" --directory "$ROOT_DIR" --bind 127.0.0.1
