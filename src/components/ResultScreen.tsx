import { Lightbulb, RotateCcw } from 'lucide-react'
import { Button } from './ui/button'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import type { LearningType } from '../data/results'

export function ResultScreen({ name, result, score, tied, onReset }: { name: string; result: { description: string; tips: string[]; label: string }; score: Record<LearningType, number>; tied: boolean; onReset: () => void }) {
  return <main className="app-shell"><Card className="screen-card result-card"><CardHeader><div className="brand-mark"><Lightbulb size={20} /> BelajarPas</div><p className="eyebrow">Hasil kuismu</p><CardTitle>Hai, {name}! Kamu cenderung belajar secara {result.label}.</CardTitle></CardHeader><CardContent><p className="result-description">{result.description}</p>{tied && <p className="tie-note">Skormu seimbang, jadi coba juga tips tipe lainnya.</p>}<div className="score-box">Visual {score.V} · Auditori {score.A} · Kinestetik {score.K}</div><h2>3 tips untukmu</h2><ol className="tips">{result.tips.map((tip) => <li key={tip}>{tip}</li>)}</ol><p className="disclaimer">Hasil ini gambaran preferensi, bukan diagnosis. Kamu boleh mencoba cara belajar apa pun.</p><Button size="lg" className="full-button" onClick={onReset}><RotateCcw size={18} /> Ulangi Kuis</Button></CardContent></Card></main>
}
