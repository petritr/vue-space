import type { GameConfig } from '@/types/game'

export const gameConfigs: Record<string, GameConfig> = {
  'asteroid-dodge': {
    type: 'asteroid-dodge',
    label: 'Asteroid Dodge',
    description: 'Pilot your ship through an asteroid field!',
    icon: '☄️',
    timeLimit: 60,
    maxLives: 3,
    starThresholds: {
      one: 0,
      two: 2500,
      three: 5000,
    },
  },
  'rock-collector': {
    type: 'rock-collector',
    label: 'Rock Collector',
    description: 'Collect space rocks and rare crystals!',
    icon: '💎',
    timeLimit: 45,
    maxLives: 1,
    starThresholds: {
      one: 0,
      two: 200,
      three: 500,
    },
  },
  'quiz-challenge': {
    type: 'quiz-challenge',
    label: 'Quiz Challenge',
    description: 'Test your space knowledge!',
    icon: '🧠',
    timeLimit: 0,
    maxLives: 1,
    starThresholds: {
      one: 0,
      two: 60,
      three: 90,
    },
  },
}

export const XP_PER_STAR = 25
export const XP_COMPLETION_BONUS = 10

export const LEVEL_THRESHOLDS = [0, 100, 250, 500, 800, 1200, 1800, 2500, 3500, 5000]

export function getLevelForXp(xp: number): number {
  for (let i = LEVEL_THRESHOLDS.length - 1; i >= 0; i--) {
    if (xp >= LEVEL_THRESHOLDS[i]) return i + 1
  }
  return 1
}

export function getXpForNextLevel(xp: number): { current: number; needed: number } {
  const level = getLevelForXp(xp)
  const currentThreshold = LEVEL_THRESHOLDS[level - 1] ?? 0
  const nextThreshold = LEVEL_THRESHOLDS[level] ?? LEVEL_THRESHOLDS[LEVEL_THRESHOLDS.length - 1]
  return {
    current: xp - currentThreshold,
    needed: nextThreshold - currentThreshold,
  }
}

export function calculateStars(score: number, gameType: string): number {
  const config = gameConfigs[gameType]
  if (!config) return 0
  if (score >= config.starThresholds.three) return 3
  if (score >= config.starThresholds.two) return 2
  return 1
}

export function calculateXp(stars: number): number {
  return stars * XP_PER_STAR + XP_COMPLETION_BONUS
}
