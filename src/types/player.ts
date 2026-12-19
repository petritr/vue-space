export interface Player {
  name: string
  avatarId: string
  xp: number
  unlockedShipIds: string[]
  selectedShipId: string
  unlockedBadgeIds: string[]
}

export interface Avatar {
  id: string
  name: string
  emoji: string
}

export interface Badge {
  id: string
  name: string
  description: string
  icon: string
  unlockCriteria: string
}

export interface Ship {
  id: string
  name: string
  emoji: string
  /** Rotation in radians that makes the emoji fly to the right. */
  rotation?: number
  /** Set when the emoji faces left and has to be mirrored. */
  mirrored?: boolean
  unlockRequirement: string
  requiredXp?: number
  requiredBadgeId?: string
}

export interface LeaderboardEntry {
  playerName: string
  score: number
  planetId: string
  gameType: string
  date: string
}
