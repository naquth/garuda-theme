#!/usr/bin/env bash
# Pakai: sudo bash install.sh [path-panel]
set -euo pipefail
PANEL="${1:-/var/www/pterodactyl}"
HERE="$(cd "$(dirname "$0")" && pwd)"
[ -f "$PANEL/artisan" ] || { echo "Panel tidak ditemukan di $PANEL"; exit 1; }
TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT
mkdir "$TMP/garuda"
cp -r "$HERE/garuda/extension.json" "$HERE/garuda/dist" "$TMP/garuda/"
chmod -R a+rX "$TMP"
cd "$PANEL"
php artisan p:extension:install "$TMP/garuda" --enable --replace
php artisan p:theme:activate garuda
chown -R "$(stat -c %U:%G artisan)" "$PANEL"
echo "Selesai. Muat ulang panel di browser."
