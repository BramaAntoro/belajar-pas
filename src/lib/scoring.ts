import type { LearningType } from '../data/results'
export function scoreAnswers(answers: (LearningType | undefined)[]) {
  const counts: Record<LearningType, number> = { V: 0, A: 0, K: 0 }
  answers.forEach((answer) => { if (answer) counts[answer] += 1 })
  const highest = Math.max(...Object.values(counts))
  const tiedTypes = (Object.keys(counts) as LearningType[]).filter((type) => counts[type] === highest)
  if (tiedTypes.length === 1) return { type: tiedTypes[0], counts, tied: false }
  const type = [...answers].reverse().find((answer) => answer && tiedTypes.includes(answer))
  return { type: type ?? tiedTypes[0], counts, tied: true }
}
