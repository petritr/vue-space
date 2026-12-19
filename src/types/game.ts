export type MiniGameType = 'asteroid-dodge' | 'rock-collector' | 'quiz-challenge'

export interface GameState {
  currentPlanetId: string | null
  currentGameType: MiniGameType | null
  score: number
  lives: number
  isPaused: boolean
  isGameOver: boolean
  timeElapsed: number
  timeLimit: number
}

export interface GameResult {
  planetId: string
  gameType: MiniGameType
  score: number
  stars: number
  xpEarned: number
  isNewBest: boolean
}

export interface GameConfig {
  type: MiniGameType
  label: string
  description: string
  icon: string
  timeLimit: number
  maxLives: number
  starThresholds: {
    one: number
    two: number
    three: number
  }
}
