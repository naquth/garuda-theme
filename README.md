# Garuda, tema Pterodactyl 2.0

Sidebar, latar biru malam, aksen emas. Dibuat untuk Panel v2.0.0.

## Pasang (di server panel)
    git clone https://github.com/USERNAME/garuda-theme.git
    sudo bash garuda-theme/install.sh

## Ubah desain
- Warna: `garuda/src/theme.css`
- Sidebar: `garuda/src/views/Shell.tsx` dan `AreaNav.tsx`

Lalu jalankan `bash build.sh`, naikkan `version` di `garuda/extension.json`, commit (termasuk `dist/`), dan jalankan `install.sh` lagi.

## Lepas
    sudo bash uninstall.sh

Kode sidebar diadaptasi dari contoh di SDK Pterodactyl (lisensi MIT).
