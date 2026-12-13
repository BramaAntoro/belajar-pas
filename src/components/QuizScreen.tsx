import { Check, ChevronLeft, ChevronRight, Lightbulb } from 'lucide-react'
import { Button } from './ui/button'
import { Card, CardContent, CardHeader } from './ui/card'
import { Label } from './ui/label'
import { Progress } from './ui/progress'
import { RadioGroup, RadioGroupItem } from './ui/radio-group'
import { questions } from '../data/questions'
import type { LearningType } from '../data/results'

export function QuizScreen({ questionIndex, answers, onAnswer, onBack, onNext }: { questionIndex: number; answers: (LearningType | undefined)[]; onAnswer: (answer: LearningType) => void; onBack: () => void; onNext: () => void }) {
  const question = questions[questionIndex]
  const currentAnswer = answers[questionIndex]
  return <main className="app-shell"><Card className="screen-card"><CardHeader><div className="brand-mark"><Lightbulb size={20} /> BelajarPas</div><div className="progress-row"><span>Soal {questionIndex + 1} dari 8</span><span>{Math.round(((questionIndex + 1) / 8) * 100)}%</span></div><Progress value={((questionIndex + 1) / 8) * 100} /></CardHeader><CardContent className="quiz-content"><p className="eyebrow">Pertanyaan {questionIndex + 1}</p><h1>{question.question}</h1><RadioGroup value={currentAnswer ?? ''} onValueChange={(value) => onAnswer(value as LearningType)}>{question.options.map((option, index) => { const id = `option-${questionIndex}-${index}`; return <div className={`answer-card ${currentAnswer === option.type ? 'selected' : ''}`} key={id}><RadioGroupItem value={option.type} id={id} /><Label htmlFor={id}>{option.text}</Label>{currentAnswer === option.type && <Check className="answer-check" size={20} aria-label="Dipilih" />}</div> })}</RadioGroup><div className="quiz-actions">{questionIndex > 0 ? <Button variant="ghost" onClick={onBack}><ChevronLeft size={18} /> Kembali</Button> : <span /> }<Button disabled={!currentAnswer} onClick={onNext}>{questionIndex === 7 ? 'Lihat Hasil' : 'Lanjut'} <ChevronRight size={18} /></Button></div></CardContent></Card></main>
}
