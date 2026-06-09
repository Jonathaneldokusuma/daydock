# DayDock

<p align="center">
  <img
    src="https://readme-typing-svg.herokuapp.com?font=Inter&weight=700&size=28&pause=1200&color=4F46E5&center=true&vCenter=true&width=760&lines=DayDock+-+dock+harian+untuk+note+%2B+jadwal;Widget+produktif+untuk+desktop+dan+mobile;Ringkas%2C+cepat%2C+dan+fokus+ke+hal+yang+penting"
    alt="DayDock typing animation"
  />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Status-Prototype-4F46E5?style=for-the-badge" alt="Status" />
  <img src="https://img.shields.io/badge/Platform-Desktop_%26_Mobile-0F766E?style=for-the-badge" alt="Platform" />
  <img src="https://img.shields.io/badge/Storage-localStorage-7C3AED?style=for-the-badge" alt="Storage" />
</p>

<p align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&height=180&color=4F46E5&text=DayDock&fontColor=ffffff&fontSize=48&fontAlignY=38&desc=Note%20%2B%20Jadwal%20%2B%20Widget&descAlignY=58" alt="DayDock banner" />
</p>

DayDock adalah prototipe aplikasi note + jadwal + widget produktivitas untuk desktop dan mobile. Fokusnya simple: cepat menulis note, melihat agenda hari ini, dan tetap punya tampilan widget yang enak dilihat.

## Download

> Catatan: file untuk laptop/PC biasanya `.exe`, sedangkan untuk HP Android biasanya `.apk` atau `.aab`.

<p align="center">
  <a href="https://github.com/Jonathaneldokusuma/daydock/releases/latest/download/DayDock-Setup.exe">
    <img src="https://img.shields.io/badge/Download_Windows_EXE-4F46E5?style=for-the-badge&logo=windows&logoColor=white" alt="Download Windows EXE" />
  </a>
  <a href="https://github.com/Jonathaneldokusuma/daydock/releases/latest/download/DayDock.apk">
    <img src="https://img.shields.io/badge/Download_Android_APK-0F766E?style=for-the-badge&logo=android&logoColor=white" alt="Download Android APK" />
  </a>
</p>

<p align="center">
  <small>Link di atas akan aktif setelah file build diunggah ke GitHub Releases.</small>
</p>

## Fitur

- Dashboard harian dengan ringkasan note dan jadwal
- Notes dengan filter kategori dan pin note penting
- Schedule dengan kalender ringkas
- Modal tambah note dan tambah jadwal
- Widget mode untuk tampilan mini
- Settings untuk toggle startup dan tampilan widget
- Persistensi lokal via `localStorage`

## Preview Alur

```txt
User buka DayDock
        ↓
Dashboard muncul
        ↓
Tambah note / tambah jadwal
        ↓
Data tersimpan di localStorage
        ↓
Widget membaca data terbaru
        ↓
Reminder dan ringkasan tetap terlihat
```

## Cara Menjalankan

1. Buka `index.html` langsung di browser.
2. Atau jalankan static server sederhana:

```bash
npx serve .
```

## Status Build

Saat ini repo ini masih berisi prototype web. Kalau kamu mau file unduhan beneran, langkah berikutnya adalah membuat build terpisah untuk:

- Windows desktop: menghasilkan `.exe`
- Android mobile: menghasilkan `.apk`

Setelah itu file-nya bisa diunggah ke `GitHub Releases`, dan tombol download di atas akan langsung bisa dipakai.

## Struktur Singkat

```txt
daydock/
├── index.html
├── app.js
├── styles.css
├── README.md
└── .gitignore
```

## Ide Pengembangan Berikutnya

- Local notification untuk reminder jadwal
- Auto start saat laptop menyala
- Sync antar device
- Export note ke TXT atau PDF
- Theme light, dark, dan pastel

## Kenapa DayDock?

Nama ini dipilih karena terasa seperti "dock" harian tempat note, jadwal, dan reminder bisa nongkrong di satu tempat.
