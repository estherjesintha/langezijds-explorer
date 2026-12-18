#!/usr/bin/env bash
# Rebuild both leaflet PDFs with headless Chrome. Run from the project root.
set -e
CH="${CHROME:-/c/Program Files/Google/Chrome/Application/chrome.exe}"
ROOT="$(cd "$(dirname "$0")/.." && pwd -W 2>/dev/null || pwd)"
for L in en nl; do
  "$CH" --headless=new --disable-gpu --allow-file-access-from-files --no-pdf-header-footer --virtual-time-budget=8000 \
    --print-to-pdf="$ROOT/leaflet/Langezijds-Explorer-leaflet-$L.pdf" "file:///$ROOT/leaflet/leaflet.html?lang=$L"
done
echo "Leaflets written to leaflet/"
