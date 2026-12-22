#!/usr/bin/env bash
set -euo pipefail
cd "${1:-/var/www/pterodactyl}"
php artisan p:theme:activate classic
php artisan p:extension:disable garuda
php artisan p:extension:remove garuda
