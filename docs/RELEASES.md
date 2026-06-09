# Release & Download Guide

Dokumen ini menjelaskan cara menyiapkan file unduhan untuk DayDock agar link di README bisa dipakai.

## Target File

- Windows desktop: `DayDock-Setup.exe`
- Android mobile: `DayDock.apk`

## Alur Release

1. Build aplikasi untuk masing-masing platform.
2. Rename file hasil build sesuai target di atas.
3. Buat release baru di GitHub.
4. Upload file `.exe` dan `.apk` sebagai release assets.
5. Pastikan README mengarah ke:
   - `https://github.com/Jonathaneldokusuma/daydock/releases/latest/download/DayDock-Setup.exe`
   - `https://github.com/Jonathaneldokusuma/daydock/releases/latest/download/DayDock.apk`

## Catatan Penting

- Link `releases/latest/download/...` hanya akan bekerja jika file asset dengan nama yang sama sudah benar-benar diunggah.
- Untuk Android, format yang paling umum adalah `.apk`. Kalau mau publish ke Play Store, biasanya gunakan `.aab`.
- Untuk Windows, pastikan installer atau paket build benar-benar bernama `DayDock-Setup.exe` agar link tetap konsisten.

## Saran Praktis

Kalau project ini masih prototype web, kamu bisa lanjutkan salah satu jalur berikut:

- Jadikan desktop build dengan Tauri atau Electron untuk menghasilkan `.exe`
- Jadikan mobile build dengan Flutter untuk menghasilkan `.apk`

## Checklist Sebelum Publish

- [ ] File Windows tersedia sebagai `DayDock-Setup.exe`
- [ ] File Android tersedia sebagai `DayDock.apk`
- [ ] Release GitHub sudah dibuat
- [ ] Asset sudah diunggah
- [ ] Link download di README sudah diuji

