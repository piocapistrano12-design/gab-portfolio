#!/bin/bash
# Build the site and repack it into ./out-artifact for the Claude artifact host, which refuses paths that start with an underscore.
set -euo pipefail
cd "$(dirname "$0")/.."
NEXT_TELEMETRY_DISABLED=1 npm run build
rm -rf out-artifact
mkdir out-artifact
cp -r out/index.html out/*.webp out/certs out/projects out/logos out-artifact/
cp -r out/_next out-artifact/assets
grep -rl '/_next/' out-artifact | while read -r f; do perl -pi -e 's#/_next/#./assets/#g' "$f"; done
echo "Packed into out-artifact/"
