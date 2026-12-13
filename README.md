# BelajarPas

Kuis React + TypeScript untuk mengenali kecenderungan gaya belajar Visual, Auditori, atau Kinestetik. Aplikasi mengikuti PRD dan menyimpan seluruh state hanya selama sesi halaman.

## Menjalankan

```bash
npm install
npm run dev
```

Build produksi:

```bash
npm run build
npm run preview
```

## Struktur utama

- `src/components/` — komponen UI bergaya shadcn.
- `src/data/questions.ts` — delapan soal kuis.
- `src/data/results.ts` — deskripsi dan tips tiap tipe.
- `src/lib/scoring.ts` — fungsi scoring murni.
- `src/App.tsx` — state dan alur layar tanpa router.

