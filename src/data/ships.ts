import type { Ship } from '@/types/player'

/** The main ship has its own artwork, see RocketShip.vue. The others are emojis. */
export const ROCKET_ID = 'rocket'

export const ships: Ship[] = [
  {
    id: ROCKET_ID,
    name: 'Classic Rocket',
    emoji: '🚀',
    unlockRequirement: 'Available from the start',
  },
  {
    id: 'ufo',
    name: 'UFO Cruiser',
    emoji: '🛸',
    unlockRequirement: 'Reach level 3',
    requiredXp: 250,
  },
  {
    id: 'shuttle',
    name: 'Space Shuttle',
    emoji: '🛩️',
    rotation: -Math.PI / 4,
    unlockRequirement: 'Reach level 5',
    requiredXp: 800,
  },
  {
    id: 'star-cruiser',
    name: 'Star Cruiser',
    emoji: '✨',
    unlockRequirement: 'Earn the Star Collector badge',
    requiredBadgeId: 'star-collector',
  },
  {
    id: 'dragon-ship',
    name: 'Dragon Ship',
    emoji: '🐉',
    mirrored: true,
    unlockRequirement: 'Reach level 8',
    requiredXp: 2500,
  },
  {
    id: 'comet-racer',
    name: 'Comet Racer',
    emoji: '☄️',
    rotation: (3 * Math.PI) / 4,
    unlockRequirement: 'Visit all 8 planets',
    requiredBadgeId: 'explorer',
  },
]

export const avatars = [
  { id: 'astronaut-1', name: 'Commander', emoji: '👨‍🚀' },
  { id: 'astronaut-2', name: 'Pilot', emoji: '👩‍🚀' },
  { id: 'alien-1', name: 'Ziggy', emoji: '👽' },
  { id: 'robot-1', name: 'Beep', emoji: '🤖' },
  { id: 'star-1', name: 'Twinkle', emoji: '⭐' },
  { id: 'moon-1', name: 'Luna', emoji: '🌙' },
  { id: 'sun-1', name: 'Sunny', emoji: '☀️' },
  { id: 'rocket-1', name: 'Blaze', emoji: '🔥' },
]
