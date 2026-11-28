
# DAVDESIGN AI OFFICE

Paket website dashboard dan Skill Hermes untuk kantor produksi animasi dan kreatif.

## Isi utama

- `index.html` — dashboard utama.
- `dashboard/` — dashboard kantor, ruang pimpinan, 30 posisi karyawan AI, 8 divisi, studio produksi, arsip, dan pengaturan.
- `assets/` — file CSS, JavaScript, dan gambar.
- `assets/images/realistic-office.png` — latar kantor realistis.
- `database/` — database karakter, lokasi, suara, proyek, dan data kantor.
- `projects/` — arsip dan dokumen produksi.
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

30 jabatan merupakan pembagian peran kerja, bukan jaminan 30 agen independen berjalan bersamaan.

Website dashboard dan Hermes Agent adalah dua bagian berbeda. Website menampilkan dan mengelola dashboard, sedangkan Hermes menjalankan instruksi AI setelah Skill diimpor melalui mekanisme yang didukung Hermes.

Form karakter, lokasi, dan proyek saat ini menggunakan `localStorage` browser. Data tidak otomatis tersinkron lintas perangkat dan bukan database online.

GitHub Pages meng-host website statis secara gratis untuk repository publik. Website ini tidak memerlukan VPS.

## Pasang dari iPhone

1. Unduh dan ekstrak ZIP di aplikasi Files.
2. Buat repository publik dengan nama yang sama persis dengan repository proyek ini.
3. Upload seluruh isi folder ke root repository. Pastikan `index.html` berada di root.
4. Buka Settings → Pages → Deploy from a branch.
5. Pilih branch `main` dan folder `/ (root)`, lalu Save.
6. Tunggu proses publikasi selesai.
7. Buka alamat Pages yang ditampilkan GitHub.

Alamat website proyek saat ini:

https://davdisegn.github.io/DAVDESIGN-AI-OFFICE./

## Hermes

Skill tersedia di:

`skills/davdesign-ai-office/SKILL.md`

Ikuti fitur impor Skill pada versi Hermes yang digunakan. Jangan memasukkan API key rahasia ke repository publik.

## Arsip Produksi

Buat folder untuk setiap proyek. Simpan dokumen seperti:

- `PROJECT-BIBLE.md`
- Naskah cerita
- Storyboard
- Shot list
- Prompt visual
- Audio plan
- Laporan Quality Control
- Hasil final

## Logo

Letakkan logo resmi DAVDESIGN di folder aset logo jika sudah tersedia.

## Images

Simpan `realistic-office.png` di `assets/images/`. Tambahkan gambar referensi lain sesuai kebutuhan.

## Database Karakter

Folder ini sengaja dimulai tanpa karakter contoh. Tambahkan satu file per karakter yang dibuat. Gunakan ID permanen, deskripsi, master prompt, dan nama file referensi.

## Database Lokasi

Simpan satu file per lokasi, berisi:

- ID lokasi
- Deskripsi tata ruang
- Material
- Warna
- Pencahayaan
- Master prompt
- Referensi gambar
