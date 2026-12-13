import type { LearningType } from './results'
export const questions = [
  { question: 'Saat mempelajari materi baru, kamu paling terbantu oleh...', options: [{ text: 'Diagram atau gambar', type: 'V' }, { text: 'Penjelasan lisan', type: 'A' }, { text: 'Langsung praktik', type: 'K' }] },
  { question: 'Untuk mengingat rumus, kamu biasanya...', options: [{ text: 'Mengucapkannya berulang', type: 'A' }, { text: 'Mengerjakan banyak soal', type: 'K' }, { text: 'Membuat catatan berwarna', type: 'V' }] },
  { question: 'Saat guru atau dosen menjelaskan, kamu lebih suka...', options: [{ text: 'Ikut mencoba atau simulasi', type: 'K' }, { text: 'Melihat slide atau bagan', type: 'V' }, { text: 'Mendengarkan dan berdiskusi', type: 'A' }] },
  { question: 'Saat menunggu atau bosan, kamu cenderung...', options: [{ text: 'Melihat foto atau video', type: 'V' }, { text: 'Mengobrol atau mendengar musik', type: 'A' }, { text: 'Bergerak atau memainkan benda', type: 'K' }] },
  { question: 'Kalau mencoba aplikasi baru, kamu...', options: [{ text: 'Minta teman menjelaskan', type: 'A' }, { text: 'Langsung klik dan coba', type: 'K' }, { text: 'Melihat tangkapan layar panduan', type: 'V' }] },
  { question: 'Menjelang ujian, cara belajarmu...', options: [{ text: 'Latihan seperti ujian asli', type: 'K' }, { text: 'Membuat mind map', type: 'V' }, { text: 'Menjelaskan materi dengan suara', type: 'A' }] },
  { question: 'Yang paling kamu ingat dari sebuah acara adalah...', options: [{ text: 'Pemandangan dan wajah', type: 'V' }, { text: 'Percakapan dan suara', type: 'A' }, { text: 'Kegiatan yang kamu lakukan', type: 'K' }] },
  { question: 'Saat menunjukkan arah ke teman, kamu...', options: [{ text: 'Menjelaskan dengan kata-kata', type: 'A' }, { text: 'Mengantar atau memperagakan', type: 'K' }, { text: 'Menggambar peta', type: 'V' }] },
] satisfies { question: string; options: { text: string; type: LearningType }[] }[]
