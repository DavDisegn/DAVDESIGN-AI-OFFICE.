
# DAVDESIGN — CHARACTER VOICE STORAGE

## Sistem Penyimpanan Suara

Setiap karakter DAVDESIGN wajib mempunyai satu suara unik.

Satu karakter = satu suara = satu identitas suara permanen.

## Struktur Folder

Setiap karakter mempunyai folder sendiri berdasarkan ID karakter.

Contoh:

database/voices/
- README.md
- voice-bible.md
- CHAR-001/
  - voice.mp3
- CHAR-002/
  - voice.mp3
- CHAR-003/
  - voice.mp3

## Aturan Penyimpanan

1. Gunakan ID karakter sebagai nama folder.
2. Simpan suara utama dengan nama voice.mp3.
3. Jangan menyimpan suara karakter lain di folder yang sama.
4. Jangan menggunakan satu suara untuk dua karakter.
5. Pertahankan suara yang sama pada seluruh proyek.
6. Gunakan file MP3 atau WAV.
7. Simpan pengaturan Voice ID jika menggunakan layanan AI Voice.

## Status

Folder suara akan dibuat ketika karakter dan file suaranya ditambahkan.
