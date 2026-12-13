# PRD: BelajarPas, Kuis Gaya Belajar

## 1. Ringkasan
BelajarPas adalah kuis web 8 pertanyaan yang menunjukkan kecenderungan gaya belajar pengguna (Visual, Auditori, atau Kinestetik) beserta tips singkat.

**Target pengguna:** siswa SMA dan mahasiswa, sebagian besar membuka lewat HP.

**Tujuan:** pengguna bisa menyelesaikan kuis dalam kira-kira 2 menit dan langsung mendapat tips yang bisa dicoba.

## 2. Cakupan
**Dikerjakan**
- Landing page BelajarPas dengan tombol ke kuis
- Kuis 8 soal
- Formulir nama dan email (dummy) sebelum hasil
- Halaman hasil dengan tips

**Tidak dikerjakan**
- Login atau akun
- Database, API, atau penyimpanan data
- Pengiriman email
- Pembayaran

## 3. Alur Pengguna
`Landing page` → `Soal 1 sampai 8` → `Formulir` → `Hasil` → `Ulangi kuis`

## 4. Kebutuhan Fungsional

### 4.1 Landing Page
Menjadi layar pertama aplikasi. Bagiannya berurutan:

1. **Judul**
   - Judul: "Temukan cara belajar yang pas buat kamu"
   - Subjudul: "Kuis BelajarPas: 8 pertanyaan, sekitar 2 menit."
   - Tombol: **Mulai Kuis**
2. **Masalah yang diselesaikan**
   - Judul: "Sudah belajar lama, tapi susah nempel?"
   - Sudah membaca berulang, tetapi cepat lupa.
   - Bingung memilih cara belajar.
   - Meniru cara teman, tetapi tidak cocok.
3. **Manfaat**
   - Mengenali preferensi belajarmu.
   - Mendapat 3 tips yang bisa langsung dicoba.
   - Singkat dan tanpa perlu membuat akun.
4. **Cara kerja**
   1. Jawab 8 pertanyaan.
   2. Isi nama dan email.
   3. Lihat hasil dan tips.
5. **Ajakan penutup**
   - Judul: "Siap mengenali cara belajarmu?"
   - Tombol: **Mulai Kuis**

**Alur pengunjung:** membuka halaman → membaca judul (bisa langsung menekan **Mulai Kuis**) → mengenali masalahnya → melihat manfaat dan cara kerja → menekan **Mulai Kuis** → soal 1.

**Catatan tampilan HP:** semua bagian tersusun satu kolom, judul dan tombol pertama terlihat tanpa scroll di layar 360 × 640, dan tombol selebar layar dengan tinggi minimal 48 px.

Jangan menambahkan testimoni, jumlah pengguna, atau klaim bahwa nilai pasti naik.

### 4.2 Layar Kuis
- Satu soal per layar, tiga pilihan jawaban.
- Indikator progres: teks "Soal X dari 8" dan progress bar.
- Tombol **Lanjut** aktif hanya setelah satu jawaban dipilih.
- Tombol **Kembali** tersedia mulai soal 2. Jawaban sebelumnya tetap terpilih.
- Di soal 8, tombol Lanjut berganti label menjadi **Lihat Hasil** dan membuka formulir.
- Kode tipe (V, A, K) tidak ditampilkan ke pengguna.

### 4.3 Formulir
- Judul: "Satu langkah lagi!"
- Field **Nama**: wajib, minimal 2 karakter setelah spasi di awal dan akhir dibuang.
- Field **Email**: wajib, format `nama@domain.tld`.
- Pesan error tampil di bawah field terkait:
  - "Nama minimal 2 karakter."
  - "Masukkan email yang valid."
- Catatan: "Ini demo. Data kamu tidak disimpan atau dikirim."
- Tombol: **Tampilkan Hasil**
- Hasil tidak boleh tampil sebelum kedua field valid.

### 4.4 Layar Hasil
- Sapaan: "Hai, {nama}! Kamu cenderung belajar secara {tipe}."
- Deskripsi dan 3 tips sesuai tipe (bagian 7).
- Rincian skor: "Visual X · Auditori Y · Kinestetik Z".
- Catatan: "Hasil ini gambaran preferensi, bukan diagnosis. Kamu boleh mencoba cara belajar apa pun."
- Tombol: **Ulangi Kuis**, yang mengosongkan jawaban serta formulir dan kembali ke landing page.

## 5. Daftar Soal

| No | Pertanyaan | Pilihan A | Pilihan B | Pilihan C |
|----|------------|-----------|-----------|-----------|
| 1 | Saat mempelajari materi baru, kamu paling terbantu oleh... | Diagram atau gambar (V) | Penjelasan lisan (A) | Langsung praktik (K) |
| 2 | Untuk mengingat rumus, kamu biasanya... | Mengucapkannya berulang (A) | Mengerjakan banyak soal (K) | Membuat catatan berwarna (V) |
| 3 | Saat guru atau dosen menjelaskan, kamu lebih suka... | Ikut mencoba atau simulasi (K) | Melihat slide atau bagan (V) | Mendengarkan dan berdiskusi (A) |
| 4 | Saat menunggu atau bosan, kamu cenderung... | Melihat foto atau video (V) | Mengobrol atau mendengar musik (A) | Bergerak atau memainkan benda (K) |
| 5 | Kalau mencoba aplikasi baru, kamu... | Minta teman menjelaskan (A) | Langsung klik dan coba (K) | Melihat tangkapan layar panduan (V) |
| 6 | Menjelang ujian, cara belajarmu... | Latihan seperti ujian asli (K) | Membuat mind map (V) | Menjelaskan materi dengan suara (A) |
| 7 | Yang paling kamu ingat dari sebuah acara adalah... | Pemandangan dan wajah (V) | Percakapan dan suara (A) | Kegiatan yang kamu lakukan (K) |
| 8 | Saat menunjukkan arah ke teman, kamu... | Menjelaskan dengan kata-kata (A) | Mengantar atau memperagakan (K) | Menggambar peta (V) |

## 6. Aturan Penilaian
1. Setiap jawaban menambah 1 poin ke tipe V, A, atau K.
2. Tipe dengan poin tertinggi menjadi hasil.
3. Jika seri, periksa jawaban dari soal 8 mundur ke soal 1. Tipe seri yang pertama ditemukan menjadi hasil.
4. Jika seri, tambahkan keterangan: "Skormu seimbang, jadi coba juga tips tipe lainnya."

## 7. Konten Hasil

### Visual
Kamu cenderung lebih mudah memahami lewat gambar, warna, dan susunan.
1. Ubah catatan menjadi mind map atau diagram.
2. Tandai ide penting dengan warna yang konsisten.
3. Tonton video yang memakai ilustrasi.

### Auditori
Kamu cenderung lebih mudah memahami lewat suara dan percakapan.
1. Jelaskan ulang materi dengan suara keras.
2. Diskusikan materi bersama teman.
3. Rekam rangkuman, lalu dengarkan lagi.

### Kinestetik
Kamu cenderung lebih mudah memahami lewat praktik dan gerakan.
1. Kerjakan contoh soal segera setelah membaca teori.
2. Buat flashcard dan susun sesuai kelompok.
3. Belajar dalam sesi 25 menit, lalu bergerak sebentar.

## 8. Desain dan Teknis

**Tampilan**
- Mobile-first, nyaman di lebar 360 px tanpa scroll horizontal.
- Satu kolom, lebar konten maksimal 480 px di desktop.
- Warna utama `#4F46E5`, latar `#F8FAFC`, teks `#0F172A`.
- Pilihan jawaban berbentuk kartu penuh, tinggi minimal 48 px.
- Pilihan terpilih ditandai dengan border dan ikon centang, tidak hanya warna.
- Ukuran teks minimal 16 px.

**Tech stack**
- React.js dengan Vite, memakai TypeScript (`.tsx`).
- shadcn ui dan Tailwind CSS. Ikuti dokumentasi resmi shadcn ui untuk instalasi di proyek Vite, dengan opsi TypeScript (`"tsx": true` di `components.json`).
- Ikon dari `lucide-react`.
- Tanpa backend dan tanpa router. Perpindahan layar diatur lewat state.

**Komponen shadcn ui**

| Kebutuhan | Komponen |
|-----------|----------|
| Pembungkus layar | `Card` |
| Tombol | `Button` |
| Progres kuis | `Progress` |
| Pilihan jawaban | `RadioGroup`, `Label` |
| Formulir | `Input`, `Label` |

**Struktur folder**
```
src/
  components/ui/       # komponen shadcn ui
  components/          # LandingPage, QuizScreen, LeadForm, ResultScreen
  data/questions.ts    # 8 soal
  data/results.ts      # deskripsi dan tips
  lib/scoring.ts       # fungsi penilaian
  App.tsx              # state dan alur layar
```

**Aturan teknis**
- State memakai `useState`. Jangan memakai localStorage, cookie, atau request jaringan untuk data pengguna.
- Warna utama diatur lewat CSS variable tema shadcn (`--primary`), bukan ditulis langsung di komponen.
- Fungsi penilaian dibuat murni dan terpisah dari komponen UI.
- Jangan memakai `dangerouslySetInnerHTML`.
- Bisa dipakai dengan keyboard, dan setiap field punya label.
- `npm run build` berhasil, dan bisa di-hosting gratis di Vercel atau Netlify.

## 9. Kriteria Selesai
- [x] Landing page memuat judul, masalah, manfaat, cara kerja, dan tombol ke kuis.
- [x] Kedua tombol Mulai Kuis membuka soal 1.
- [x] Kuis menampilkan tepat 8 soal secara berurutan.
- [x] Tidak bisa lanjut tanpa memilih jawaban.
- [x] Tombol Kembali mempertahankan jawaban.
- [x] Formulir menolak nama kosong dan email `abc@`.
- [x] Hasil hanya muncul setelah formulir valid.
- [x] Mayoritas jawaban V, A, atau K menghasilkan tipe yang sesuai.
- [x] Skor seri mengikuti aturan bagian 6.
- [x] Ulangi Kuis mengosongkan semua data.
- [x] Tampilan rapi di lebar 360 px dan di desktop.
- [x] Tidak ada error di console browser.

