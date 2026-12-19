export interface QuizQuestion {
  question: string
  answers: string[]
  correctIndex: number
  explanation: string
}

export interface QuizSet {
  planetId: string
  questions: QuizQuestion[]
}
