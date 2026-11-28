
# DAVDESIGN AI OFFICE — VOICE BIBLE

## 1. Tujuan

Database ini menyimpan identitas dan file suara unik setiap karakter DAVDESIGN AI OFFICE.

## 2. Aturan Utama Suara

1. Setiap karakter wajib mempunyai satu identitas suara unik.
2. Satu karakter hanya menggunakan satu suara utama.
3. Satu suara hanya boleh dimiliki oleh satu karakter.
4. Suara antar karakter tidak boleh sama atau tertukar.
5. Suara harus konsisten dalam setiap cerita, video, episode, dan proyek.
6. Jika karakter sudah mempunyai suara resmi, jangan menggantinya tanpa persetujuan pemilik DAVDESIGN.
7. Setiap suara harus mempunyai ID unik.
8. File audio setiap karakter wajib disimpan secara terpisah.
9. Jangan menggabungkan file suara beberapa karakter menjadi satu file database.
10. Karakter baru harus mendapatkan suara baru yang berbeda dari karakter lainnya.

## 3. Format Identitas Suara

Setiap karakter harus memiliki data:

- ID suara: VOICE-001
- ID karakter: CHAR-001
- Nama karakter
- Jenis suara
- Timbre atau warna suara
- Karakteristik vokal
- Bahasa
- Aksen
- Kecepatan bicara
- Intonasi
- Emosi utama
- Referensi audio
- Lokasi penyimpanan file suara
- Status suara

## 4. Sistem Penyimpanan Suara

Setiap karakter mempunyai folder suara sendiri.

Contoh struktur:

database/
└── voices/
    ├── voice-bible.md
    ├── CHAR-001/
    │   └── voice.mp3
    ├── CHAR-002/
    │   └── voice.mp3
    └── CHAR-003/
        └── voice.mp3

Nama folder harus menggunakan ID karakter.

## 5. Format Penamaan File

Setiap karakter menggunakan format:

CHAR-001_voice.mp3
CHAR-002_voice.mp3
CHAR-003_voice.mp3

Format audio yang diperbolehkan:
- MP3
- WAV

## 6. Konsistensi Suara

- Suara harus tetap sama dalam setiap produksi.
- Karakter tidak boleh berganti suara secara otomatis.
- Pengaturan suara harus mengikuti identitas suara resmi.
- Jika menggunakan AI Text-to-Speech, simpan Voice ID atau pengaturan suara yang digunakan.
- Jangan menganggap suara sudah tersimpan sebelum file audio atau referensi suara benar-benar tersedia.

## 7. Keamanan dan Hak Suara

- Gunakan suara original atau suara yang memiliki izin penggunaan.
- Jangan meniru suara orang nyata tanpa izin.
- Jangan mengganti suara karakter tanpa persetujuan.

## 8. Status Database

Sistem identitas suara siap digunakan.

Setiap karakter baru wajib mendapatkan satu suara unik dan satu tempat penyimpanan suara tersendiri.
