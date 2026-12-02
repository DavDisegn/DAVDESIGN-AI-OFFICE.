DAVDESIGN AI OFFICE

DAVDISEGN THE ANIMASI

Kantor Produksi Animasi 3D Berbasis AI

Direktur Utama: David
Backend: Cloudflare Workers
Frontend: GitHub Pages

⸻

1. TUJUAN UTAMA

DAVDESIGN AI OFFICE adalah sistem kantor produksi animasi 3D yang bertugas mengubah dialog, karakter, dan latar yang disediakan pengguna menjadi video animasi.

Pengguna bertugas:

* Menyiapkan dialog atau naskah sendiri.
* Menyiapkan karakter di Bank Karakter.
* Menyiapkan lokasi di Bank Latar.
* Memberikan perintah produksi kepada David.
* Menonton hasil animasi dan memberikan revisi.
* Mengunduh dan mengunggah video sendiri.

David bertugas mengoordinasikan seluruh proses produksi.

Pengguna tidak perlu membuat gerakan, ekspresi, storyboard, atau mengatur kamera satu per satu. Semua perencanaan gerakan menjadi pekerjaan AI Storyboard.

AI tidak boleh mengubah dialog asli pengguna tanpa izin.

2. TUJUH MENU DASHBOARD

Dashboard mempertahankan tujuh menu berikut:

1. Ruang David — memberikan perintah produksi.
2. Bank Karakter — menyimpan dan mengelola karakter.
3. Bank Latar — menyimpan lokasi dan lingkungan.
4. Produksi — mengelola proses produksi dan storyboard.
5. Studio Suara AI — mengelola audio dialog karakter.
6. Mesin Animasi — menjalankan perencanaan dan render video.
7. Hasil Animasi — menonton, memeriksa, dan meminta revisi.

Storyboard merupakan bagian internal proses Produksi/Mesin Animasi, bukan menu kedelapan.

3. ALUR KERJA PRODUKSI

Contoh perintah:

David, buatkan animasi dari dialog berikut.

Dapit: Woy, lu semua udah denger belum kabar soal Silva Nur Intania Putri yang meninggal itu?

Musa: Anjir, udah lah Pit. Gila ya, gue sedih banget liat beritanya lewat terus di fyp.

Dika: Parah sih itu. Kasihan banget keluarganya, meninggalnya nggak wajar gitu.

Latar: Pos

Alur yang harus dikerjakan:

1. David menerima dialog dan nama latar.
2. David mendeteksi nama pembicara pada setiap baris.
3. David mencocokkan nama dengan Bank Karakter.
4. David mengambil identitas visual dan ciri khas suara dari data karakter.
5. David mengambil lokasi Pos dari Bank Latar.
6. AI Storyboard membuat rencana adegan dan gerakan.
7. Studio Suara AI memproses dialog dengan aplikasi Gemini Canvas milik pengguna.
8. Pengguna dapat mendengarkan dan memeriksa audio.
9. Paket produksi yang sudah lengkap dikirim ke Mesin Animasi.
10. Mesin Animasi menjalankan proses render video.
11. Sistem memeriksa hasil video.
12. Hasil ditampilkan di menu Hasil Animasi.
13. Pengguna dapat meminta revisi sebelum mengunduh hasil akhir.

Dialog tidak boleh diubah atau ditambahkan secara otomatis.

4. BANK KARAKTER

Bank Karakter merupakan sumber identitas utama seluruh karakter animasi.

Data karakter dapat mencakup:

* ID karakter.
* Nama karakter.
* Gambar wajah.
* Gambar tubuh.
* Ciri khas wajah.
* Bentuk tubuh.
* Warna dan pakaian.
* Kepribadian.
* Bahasa suara.
* Jenis suara.
* Ciri khas suara.
* Voice ID atau identitas suara yang sudah ditentukan pengguna.
* Referensi audio bila tersedia.

Aturan identitas permanen

1. Setiap karakter mempunyai identitas tetap.
2. Wajah, tubuh, pakaian, warna, dan kepribadian tidak boleh berubah sembarangan.
3. Voice ID dan ciri khas suara diambil dari Bank Karakter.
4. Sistem tidak boleh membuat Voice ID baru tanpa persetujuan pengguna.
5. Sistem tidak boleh mengganti suara karakter secara otomatis.
6. Karakter lama harus tetap konsisten di semua episode.
7. Karakter baru hanya boleh ditambahkan melalui pengelolaan Bank Karakter oleh pengguna.
8. Jika karakter dalam dialog tidak ditemukan, produksi harus memberi peringatan dan meminta pengguna melengkapi data.

Target kapasitas produksi: maksimal 20 karakter dalam satu episode.

Jumlah tersebut adalah batas kebutuhan rancangan, bukan jumlah karakter yang otomatis dibuat.

5. BANK LATAR

Bank Latar menyimpan lokasi yang telah disiapkan pengguna.

David harus:

* Membaca nama latar dari perintah.
* Mencari latar yang sesuai di Bank Latar.
* Mengambil gambar dan data lokasi yang sudah tersimpan.
* Menjaga konsistensi lokasi antaradegan.
* Memberi peringatan jika lokasi tidak ditemukan.

Target kapasitas: maksimal 10 lokasi dalam satu episode.

Sistem tidak boleh mengganti lokasi dengan gambar sembarangan tanpa persetujuan pengguna.

6. OTAK DAVID

Otak David merupakan koordinator utama, bukan mesin render video.

Tugas David:

* Menerima perintah pengguna.
* Memahami format dialog.
* Mendeteksi pembicara.
* Mencocokkan karakter.
* Mengambil data karakter dan latar.
* Membagi pekerjaan ke modul produksi.
* Mengirim paket pekerjaan ke Storyboard, Studio Suara AI, dan Mesin Animasi.
* Memantau status pekerjaan.
* Mengatur permintaan revisi.

OpenAI menjadi kandidat otak utama David.

Gemini, Claude, DeepSeek, dan Mistral dapat menjadi pendukung analisis sesuai tugasnya.

Setiap layanan harus memiliki koneksi, batas penggunaan, dan status yang terpisah.

7. AI STORYBOARD — PERENCANA GERAKAN

Storyboard merupakan sistem AI internal yang wajib merencanakan seluruh gerakan animasi.

Pengguna tidak perlu menentukan gerakan setiap karakter.

Storyboard harus menghasilkan rencana yang mencakup:

* Gerakan berjalan.
* Gerakan tangan.
* Gerakan kepala.
* Gerakan badan.
* Duduk dan berdiri.
* Ekspresi wajah.
* Gerakan mata dan arah pandangan.
* Gerakan mulut saat berbicara.
* Reaksi karakter yang mendengarkan.
* Interaksi antar karakter.
* Posisi setiap karakter.
* Perpindahan posisi.
* Gerakan kamera.
* Sudut kamera.
* Pergerakan lingkungan.
* Transisi antarscene.
* Kesinambungan gerakan dari awal sampai akhir.

Rancangan tim AI Storyboard

AI 1 — OpenAI

* Membaca dialog.
* Membagi adegan.
* Menentukan urutan peristiwa.
* Membuat struktur storyboard.

AI 2 — Gemini

* Merancang gerakan tubuh.
* Merancang ekspresi dan interaksi.
* Menentukan aksi karakter berdasarkan situasi dialog.

AI 3 — Claude

* Memeriksa kontinuitas.
* Memeriksa posisi karakter.
* Memeriksa hubungan gerakan antaradegan.
* Mendeteksi perubahan karakter yang tidak sesuai.

AI 4 — DeepSeek

* Memeriksa kekurangan gerakan.
* Menemukan adegan yang terlalu diam.
* Memeriksa ketidaksesuaian rencana.
* Memberikan hasil pemeriksaan tambahan.

Mistral dapat digunakan sebagai pemeriksa tambahan jika diperlukan.

Penggunaan beberapa AI harus diatur secara efisien. Tidak semua model harus dipanggil untuk setiap adegan. Pemanggilan dilakukan berdasarkan kebutuhan agar penggunaan API tidak boros.

Hasil akhir Storyboard berupa instruksi adegan terstruktur yang dapat dibaca Mesin Animasi.

8. STUDIO SUARA AI

Studio Suara AI menggunakan aplikasi berbasis Gemini Canvas yang sudah dibuat oleh pengguna.

Aplikasi tersebut harus dipertahankan dan diintegrasikan ke DAVDESIGN AI OFFICE. Jangan menggantinya dengan sistem Gemini API TTS baru tanpa persetujuan pengguna.

Tugas Studio Suara AI

1. Menerima dialog dan daftar pembicara dari David.
2. Memastikan pembicara sesuai dengan karakter.
3. Mengambil ciri khas suara dan jenis suara dari Bank Karakter.
4. Menyusun dialog sesuai urutan episode.
5. Memastikan semua baris dialog memiliki pembicara.
6. Memproses audio melalui aplikasi Gemini Canvas pengguna.
7. Menyimpan hasil audio dan hubungan audio dengan karakter.
8. Menampilkan audio agar pengguna bisa mendengarkannya.
9. Mengirim paket audio lengkap ke Mesin Animasi setelah siap.

Studio tidak boleh:

* Mengganti Voice ID.
* Membuat karakter suara baru secara sembarangan.
* Mengubah ciri khas suara karakter.
* Membuat audio preview berulang tanpa kebutuhan.
* Menghasilkan ulang audio yang sudah berhasil tanpa alasan.
* Mengirim audio yang belum diperiksa sebagai hasil final.

Audio harus dapat diperiksa melalui menu Studio Suara AI sebelum digunakan oleh Mesin Animasi.

Integrasi aplikasi Gemini Canvas masih harus dilakukan dan diuji. Keberadaan aplikasi Canvas tidak otomatis berarti aplikasi sudah terhubung ke dashboard.

9. MESIN ANIMASI — MESIN RENDER TERPISAH

Mesin Animasi merupakan sistem eksekusi video yang berdiri sendiri dan terpisah dari Otak David.

David boleh memberikan perintah, tetapi Mesin Animasi harus benar-benar menerima paket produksi dan menjalankan proses render video.

Input Mesin Animasi

* Dialog asli.
* Identitas karakter.
* Referensi gambar karakter.
* Referensi latar.
* Storyboard.
* Instruksi gerakan.
* Audio karakter.
* Urutan adegan.
* Pengaturan kualitas video.
* Format dan rasio video.

Hasil yang wajib dikembalikan

* Video hasil render.
* Status pekerjaan.
* ID pekerjaan.
* Durasi video.
* Resolusi video.
* Informasi kegagalan jika render tidak berhasil.
* Referensi file hasil.

Mesin Animasi tidak boleh menyatakan selesai hanya karena AI berhasil membuat storyboard.

Status selesai hanya boleh diberikan setelah file video benar-benar diterima dan dapat diputar.

Target gaya visual

DAVDESIGN menargetkan:

* Animasi 3D bergaya kartun sinematik.
* Karakter memiliki bentuk dan identitas konsisten.
* Gerakan tubuh terlihat hidup.
* Ekspresi wajah sesuai dialog.
* Gerakan tangan dan kepala alami.
* Karakter dapat berjalan, duduk, berdiri, dan berinteraksi.
* Gerakan kamera tidak kaku.
* Pencahayaan dan lingkungan terlihat baik.
* Kualitas gambar HD dan peningkatan resolusi jika didukung penyedia.

Resolusi HD tidak boleh dianggap sebagai bukti bahwa hasilnya sudah memiliki gaya animasi 3D kartun.

10. PENEMPATAN 13 API

Seluruh API yang sudah disiapkan harus diperiksa dan ditempatkan sesuai fungsi.

A. Kelompok otak dan analisis AI

1. OpenAI

* Penempatan: Otak David.
* Fungsi: Koordinasi utama, pemahaman perintah, pengaturan proses.

2. Gemini

* Penempatan: Otak AI, Storyboard, dan kandidat Mesin Animasi.
* Fungsi: Analisis multimodal, rencana gerakan, serta kandidat video generation melalui model video Google yang tersedia.

3. Anthropic / Claude

* Penempatan: Storyboard dan pengawasan Mesin Animasi.
* Fungsi: Pemeriksaan kontinuitas, instruksi adegan, dan evaluasi hasil.

4. DeepSeek

* Penempatan: Tim analisis dan pemeriksaan Storyboard.
* Fungsi: Pemeriksaan logika dan analisis tambahan.

5. Mistral

* Penempatan: Tim pendukung analisis.
* Fungsi: Pemeriksaan dan pekerjaan tambahan sesuai model yang tersedia.

6. Consensus

* Penempatan: Riset dan pemeriksaan fakta.
* Fungsi: Membantu memeriksa informasi faktual jika diperlukan. Bukan penulis cerita otomatis.

7. Agnes

* Penempatan: Menunggu identifikasi dan verifikasi.
* Fungsi: Belum boleh diberi tugas produksi penting sebelum endpoint, dokumentasi, autentikasi, dan kemampuan layanannya dipastikan.

B. Kelompok model visual dan render

8. Hugging Face

* Penempatan: Laboratorium model AI.
* Fungsi: Menemukan dan menguji model gambar, visual, dan model lain yang tersedia.
* Tidak boleh dianggap sebagai satu mesin render tertentu.

9. Kling

* Penempatan: Mesin render video.
* Fungsi: Kandidat pembuatan adegan dan animasi video.

10. Luma

* Penempatan: Mesin render video.
* Fungsi: Kandidat pembuatan video dan alternatif render.

11. Replicate

* Penempatan: Penghubung model render.
* Fungsi: Menjalankan model video atau visual yang tersedia di platform Replicate.

Kling, Luma, Replicate, dan model video Gemini harus dievaluasi dengan contoh yang sama sebelum menentukan render utama.

Tidak ada penyedia yang boleh otomatis dipakai jika biaya dan aksesnya belum diperiksa.

C. Kelompok audio

12. Soundza

* Penempatan: Integrasi audio.
* Fungsi: Kandidat layanan audio setelah endpoint dan kemampuannya diverifikasi.
* Tidak boleh menggantikan aplikasi Gemini Canvas pengguna.

Aplikasi Gemini Canvas tetap menjadi jalur utama Studio Suara AI sesuai rancangan pengguna.

D. Database

13. Supabase

* Penempatan: Database pusat dan penyimpanan bersama.
* Fungsi: Penyimpanan data produksi, status pekerjaan, metadata karakter, metadata latar, dan referensi aset.
* Integrasi harus mempertahankan data lokal yang sudah ada.

Prinsip penggunaan API

* Setiap API mempunyai fungsi yang jelas.
* Jangan memanggil semua API sekaligus untuk pekerjaan sederhana.
* Gunakan model yang sesuai dengan pekerjaan.
* Gunakan pemeriksaan biaya sebelum menjalankan layanan berbayar.
* API yang gagal harus menghasilkan status gagal atau menunggu, bukan hasil palsu.
* Jangan menghapus API hanya karena belum dipakai.
* Jangan menganggap Secret yang tersimpan berarti koneksi berhasil.

11. PEMBAGIAN MESIN ANIMASI

Mesin Animasi harus mempunyai beberapa bagian:

A. Storyboard Planner
Membuat instruksi gerakan dan adegan.

B. Character Reference Manager
Mengirim identitas visual karakter dari Bank Karakter.

C. Background Reference Manager
Mengirim lokasi dari Bank Latar.

D. Audio Synchronization
Menghubungkan audio dengan pembicara dan adegan.

E. Render Provider Manager
Mengatur penyedia video seperti Gemini Video, Kling, Luma, atau model melalui Replicate.

F. Render Queue
Mengatur antrean pekerjaan agar tidak menjalankan render berulang.

G. Render Monitor
Memantau status render dan menerima hasil video.

H. Quality Control
Memeriksa video, audio, gerakan, dan konsistensi karakter.

I. Result Handover
Mengirim hasil ke menu Hasil Animasi.

12. PENYIMPANAN DAN DATABASE

Arsitektur yang dituju:

* GitHub Pages: tampilan dashboard.
* Cloudflare Workers: backend, penghubung API, antrean, dan pengaturan proses.
* Supabase: database pusat dan penyimpanan bersama.
* localStorage: data lokal dan kompatibilitas dashboard lama.
* IndexedDB: penyimpanan aset dan data lokal berukuran lebih besar.

Kunci data lama harus dipertahankan selama proses migrasi.

Kunci yang perlu dijaga antara lain:

* davdesign_character_identity
* davdesign_characters
* davdesign_locations
* davdesign_backgrounds
* davdesign_backgrounds_by_ratio
* davdesign_projects
* davdesign_production_requests
* davdesign_revision_requests
* davdesign_production_assignments
* davdesign_department_work

Data karakter dan pekerjaan produksi tidak boleh hilang ketika backend baru diintegrasikan.

13. REVISI HASIL ANIMASI

Pengguna harus dapat memeriksa hasil sebelum menyetujuinya.

Contoh:

“David, gerakan tangan Dika kurang alami. Perbaiki bagian itu.”

“David, suara Dapit terlalu pelan.”

“David, ekspresi Musa pada adegan kedua kurang sedih.”

David harus meneruskan revisi ke bagian yang tepat.

Sistem sebisa mungkin hanya mengerjakan ulang bagian yang perlu diperbaiki, bukan membuat ulang seluruh episode.

Hasil revisi ditampilkan kembali kepada pengguna.

14. BIAYA DAN PENGGUNAAN GRATIS

Prioritas utama adalah penggunaan gratis atau kuota gratis yang tersedia.

Aturan wajib:

1. Tidak menjalankan API berbayar tanpa persetujuan pengguna.
2. Tidak melakukan render video otomatis tanpa konfirmasi biaya.
3. Tidak membuat preview berulang tanpa kebutuhan.
4. Tidak membuat audio ulang jika audio sebelumnya sudah berhasil.
5. Menyediakan status penggunaan API.
6. Menyediakan batas pemanggilan dan antrean.
7. Menyimpan hasil yang sudah berhasil agar tidak diproses ulang tanpa alasan.
8. Menampilkan peringatan jika kuota habis atau layanan berbayar.
9. Tidak menyebut layanan gratis tanpa batas jika sebenarnya memiliki batas penggunaan.

Cloudflare Workers membantu mengatur permintaan, tetapi tidak menghilangkan batas kuota atau biaya penyedia AI.

15. KEAMANAN API

Semua API Key rahasia harus berada di Cloudflare Worker Secrets atau sistem rahasia backend yang sesuai.

Jangan pernah:

* Menaruh API Key di HTML publik.
* Menaruh API Key di JavaScript frontend.
* Menampilkan nilai Secret di dashboard.
* Mengirim nilai Secret melalui chat.
* Menyimpan nilai Secret dalam README.

Nama Secret dan fungsi koneksinya boleh didokumentasikan, tetapi nilainya harus tetap rahasia.

16. STATUS INTEGRASI

Status harus dibedakan menjadi:

* SECRET TERSIMPAN: nama Secret tersedia di backend.
* KONEKSI BELUM DIUJI: belum ada bukti permintaan berhasil.
* TERHUBUNG: permintaan API berhasil diuji.
* AKTIF: fungsi benar-benar dipakai dalam alur produksi.
* GAGAL: koneksi atau pekerjaan mengalami kesalahan.
* MENUNGGU: pekerjaan belum dijalankan atau sedang antre.
* SELESAI: hasil yang diminta benar-benar sudah diterima.

Status ONLINE pada Cloudflare Worker tidak berarti semua 13 API sudah aktif.

Status Mesin Animasi selesai hanya boleh diberikan jika video benar-benar tersedia.

17. PENGEMBANGAN BERTAHAP

Urutan pekerjaan pengembangan:

1. Memeriksa seluruh file dashboard yang sudah ada.
2. Memeriksa 13 nama API dan Secret yang telah disiapkan.
3. Memastikan fungsi dan endpoint setiap API.
4. Menentukan koneksi dan peran setiap API.
5. Memperbaiki backend Cloudflare tanpa membuang fungsi yang masih diperlukan.
6. Mengintegrasikan Supabase sebagai database pusat.
7. Mengintegrasikan Bank Karakter dan Bank Latar.
8. Mengintegrasikan aplikasi Gemini Canvas milik pengguna ke Studio Suara AI.
9. Mengembangkan AI Storyboard multi-model.
10. Mengembangkan Mesin Animasi yang benar-benar dapat melakukan render.
11. Mengembangkan pemeriksaan kualitas.
12. Menghubungkan Hasil Animasi dan revisi.
13. Menguji alur produksi dari dialog sampai video dapat diputar.

Jangan menyatakan tahap selesai sebelum pengujian berhasil.

18. ATURAN PENTING PROYEK

* Pertahankan tujuh menu dashboard.
* Pengguna menulis dialog sendiri.
* Pengguna menyiapkan karakter sendiri.
* Pengguna menyiapkan latar sendiri.
* AI membuat storyboard dan gerakan.
* Voice ID diambil dari Bank Karakter.
* Studio Suara AI mempertahankan aplikasi Gemini Canvas pengguna.
* Mesin Animasi harus terpisah dari Otak David.
* Gemini dan Claude harus masuk dalam rancangan Mesin Animasi.
* Kling, Luma, dan Replicate merupakan kandidat render yang harus diuji.
* Tidak ada penggunaan API berbayar tanpa persetujuan.
* Tidak ada publikasi otomatis; pengguna mengunggah video sendiri.
* Jangan menghapus data lama tanpa migrasi.
* Jangan mengklaim fitur aktif sebelum benar-benar diuji.

⸻

DAVDESIGN AI OFFICE
DAVDISEGN THE ANIMASI
Dipimpin oleh David
