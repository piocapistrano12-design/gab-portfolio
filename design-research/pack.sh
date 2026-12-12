#!/bin/bash
# Build the Next.js export and repack it for the artifact host (no leading-underscore paths)
set -e
cd /tmp/pnb && NEXT_TELEMETRY_DISABLED=1 npx next build >/tmp/pnb-build.log 2>&1 || { tail -30 /tmp/pnb-build.log; exit 1; }
rm -rf /tmp/pnart && mkdir /tmp/pnart && cd /tmp/pnb/out && cp -r index.html *.webp certs projects logos /tmp/pnart/ && cp -r _next /tmp/pnart/assets
cd /tmp/pnart && grep -rl '/_next/' . | while read f; do sed -i 's#/_next/#./assets/#g' "$f"; done
echo packed; grep -rc '"/photo' index.html || true
