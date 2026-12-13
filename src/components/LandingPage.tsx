import { ChevronRight, Lightbulb } from "lucide-react";
import { Button } from "./ui/button";

export function LandingPage({ onStart }: { onStart: () => void }) {
  return (
    <main className="landing">
      <section className="hero-section">
        <div className="hero-copy">
          <div className="brand-mark">
            <Lightbulb size={20} /> BelajarPas
          </div>
          <h1>Temukan cara belajar yang pas buat kamu</h1>
          <p>Kuis BelajarPas: 8 pertanyaan, sekitar 2 menit.</p>
          <Button size="lg" className="full-button" onClick={onStart}>
            Mulai Kuis <ChevronRight size={20} />
          </Button>
        </div>
        <div className="hero-shape" aria-hidden="true">
          <span>?</span>
        </div>
      </section>
      <section className="content-section">
        <p className="eyebrow">Mungkin kamu pernah merasa...</p>
        <h2>Sudah belajar lama, tapi susah nempel?</h2>
        <div className="problem-grid">
          <p>Sudah membaca berulang, tetapi cepat lupa.</p>
          <p>Bingung memilih cara belajar.</p>
          <p>Meniru cara teman, tetapi tidak cocok.</p>
        </div>
      </section>
      <section className="content-section tinted">
        <p className="eyebrow">Belajar sesuai dirimu</p>
        <h2>Kenali cara yang paling cocok</h2>
        <div className="benefit-grid">
          <p>
            <b>01</b>Mengenali preferensi belajarmu.
          </p>
          <p>
            <b>02</b>Mendapat 3 tips yang bisa langsung dicoba.
          </p>
          <p>
            <b>03</b>Singkat dan tanpa perlu membuat akun.
          </p>
        </div>
      </section>
      <section className="content-section steps">
        <p className="eyebrow">Caranya sederhana</p>
        <h2>Tiga langkah menuju belajar yang lebih pas</h2>
        <ol>
          <li>Jawab 8 pertanyaan.</li>
          <li>Isi nama dan email.</li>
          <li>Lihat hasil dan tips.</li>
        </ol>
      </section>
      <section className="closing">
        <h2>Siap mengenali cara belajarmu?</h2>
        <Button size="lg" className="full-button" onClick={onStart}>
          Mulai Kuis <ChevronRight size={20} />
        </Button>
      </section>
    </main>
  );
}
