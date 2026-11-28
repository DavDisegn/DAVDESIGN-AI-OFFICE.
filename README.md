
# DAVDESIGN AI OFFICE

Paket website dashboard dan Skill Hermes untuk kantor produksi kreatif.

## Isi utama
- `index.html` — dashboard utama.
- `dashboard/` — dashboard kantor, ruang pimpinan, daftar 30 karyawan AI, 8 divisi, database karakter/lokasi, ruang proyek, arsip, dan pengaturan.
- `assets/images/realistic-office.png` — latar kantor realistis.
- `database/` — folder database karakter, lokasi, suara, dan data 30 posisi kerja.
- `projects/` — arsip produksi.
- `skills/davdesign-ai-office/SKILL.md` — Skill Hermes.

## Struktur kepemimpinan
- David — Direktur Utama.
- Dika — Direktur.
- Musa — Direktur.
- Nara — Manajer Operasional.

Tidak ada avatar atau karakter visual David, Dika, maupun Musa yang dipasang sebagai karakter bawaan. Database karakter dimulai kosong agar pengguna menambahkan karakter sendiri.

## Delapan divisi
1. Direksi dan Operasional
2. Riset dan Pengembangan
3. Cerita dan Penulisan
4. Desain dan Visual
5. Animasi
6. Suara dan Musik
7. Quality Control
8. Bisnis dan Publikasi

## Catatan sistem
30 jabatan merupakan pembagian peran kerja, bukan jaminan 30 agen independen berjalan bersamaan. Website dashboard dan Hermes Agent adalah dua bagian berbeda: website menampilkan dan mengelola dashboard, sedangkan Hermes menjalankan instruksi AI setelah Skill diimpor melalui mekanisme yang didukung Hermes.

Form karakter, lokasi, dan proyek saat ini memakai `localStorage` browser. Data tidak otomatis tersinkron lintas perangkat dan bukan database online. GitHub Pages meng-host website statis secara gratis untuk repository publik; tidak memerlukan VPS.

## Pasang dari iPhone
1. Unduh dan ekstrak ZIP di aplikasi Files.
2. Buat repository publik bernama `DAVDESIGN-AI-OFFICE` di GitHub.
3. Upload seluruh isi folder ke root repository (pastikan `index.html` berada di root).
4. Buka Settings → Pages → Deploy from a branch.
5. Pilih `main` dan `/ (root)`, lalu Save.
6. Setelah publikasi selesai, buka alamat `https://USERNAME.github.io/DAVDESIGN-AI-OFFICE/`.

## Hermes
Skill tersedia di `skills/davdesign-ai-office/SKILL.md`. Ikuti fitur impor Skill pada versi Hermes yang Anda gunakan. Jangan memasukkan API key rahasia ke repository publik.

## Arsip Produksi
Buat folder per proyek. Simpan PROJECT-BIBLE.md, naskah, storyboard, shot-list, prompt visual, audio-plan, laporan QC, dan hasil final.

## Logo
Letakkan logo resmi DAVDESIGN di folder ini jika sudah tersedia.

## Images
`realistic-office.png` adalah latar kantor realistis yang digunakan pada dashboard. Tambahkan gambar referensi lain sesuai kebutuhan.

## Database Karakter
Folder ini sengaja kosong dari karakter contoh. Tambahkan satu file per karakter yang Anda buat sendiri. Gunakan ID permanen, deskripsi, master prompt, dan nama file referensi.

## Database Lokasi
Simpan satu file per lokasi, berisi ID, deskripsi tata ruang, material, warna, pencahayaan, master prompt, dan referensi gambar.
