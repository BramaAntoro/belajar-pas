export type LearningType = 'V' | 'A' | 'K'
export const resultContent: Record<LearningType, { label: string; description: string; tips: string[] }> = {
  V: { label: 'Visual', description: 'Kamu cenderung lebih mudah memahami lewat gambar, warna, dan susunan.', tips: ['Ubah catatan menjadi mind map atau diagram.', 'Tandai ide penting dengan warna yang konsisten.', 'Tonton video yang memakai ilustrasi.'] },
  A: { label: 'Auditori', description: 'Kamu cenderung lebih mudah memahami lewat suara dan percakapan.', tips: ['Jelaskan ulang materi dengan suara keras.', 'Diskusikan materi bersama teman.', 'Rekam rangkuman, lalu dengarkan lagi.'] },
  K: { label: 'Kinestetik', description: 'Kamu cenderung lebih mudah memahami lewat praktik dan gerakan.', tips: ['Kerjakan contoh soal segera setelah membaca teori.', 'Buat flashcard dan susun sesuai kelompok.', 'Belajar dalam sesi 25 menit, lalu bergerak sebentar.'] },
}
