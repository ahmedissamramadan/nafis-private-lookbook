#!/usr/bin/env bash
set -euo pipefail

echo "==> 1. Verifying zero em-dashes inside src/"
if grep -rn "—" src/; then
  echo "ERROR: Found em-dash inside src/. Clean before deploying."
  exit 1
fi

echo "==> 2. Running optimize-images.mjs (WebP/JPG + image-manifest.json + og-image.jpg)"
npm run images

echo "==> 3. Running TypeScript check and Vite production build"
npm run build

echo "==> 4. Packaging release archive"
zip -r ../NAFIS_V4_Wahid_Hassan_Website_Release.zip \
  dist public/assets public/og-image.jpg src index.html package.json scripts/deploy-v4-wahid.sh

echo "==> 5. Pushing NAFIS V4 to origin main"
git add -A
git commit -m "feat(v4): Wahid Hassan Collector Edition (Pieces 01, 02, 03, 06, 07 + Studio Presence)"
git push origin main

echo "NAFIS V4 deployed successfully."
