import type { QuizQuestion } from '@/types/quiz'

export function shuffle<T>(items: readonly T[]): T[] {
  const result = [...items]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

export function shuffleAnswers(question: QuizQuestion): QuizQuestion {
  const order = shuffle(question.answers.map((_, i) => i))
  return {
    ...question,
    answers: order.map((i) => question.answers[i]),
    correctIndex: order.indexOf(question.correctIndex),
  }
}
