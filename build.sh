#!/usr/bin/env bash
# Bangun ulang dist/ setelah mengedit src/. Butuh git dan Node.js 22.12+.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
TAG="${1:-v2.0.0}"
SRC="$HERE/.panel-$TAG"
[ -d "$SRC" ] || git clone --depth 1 --branch "$TAG" https://github.com/pterodactyl/panel.git "$SRC"
cd "$SRC"
[ -d node_modules ] || npx -y npm@11 ci
sed -i "s#^/extensions/$##" .gitignore
node scripts/generate-core-classes.mjs
rm -rf extensions/garuda; mkdir -p extensions/garuda
cp -r "$HERE/garuda/"{extension.json,package.json,vite.config.mjs,tsconfig.json,postcss.config.mjs,src} extensions/garuda/
cd extensions/garuda
npx -y npm@11 install
npm run typecheck
npm run build
rm -rf "$HERE/garuda/dist"
cp -r dist "$HERE/garuda/dist"
echo "dist/ sudah diperbarui."
