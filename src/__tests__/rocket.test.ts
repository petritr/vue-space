import { beforeEach, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { usePlayerStore } from '@/stores/playerStore'
import { rocketColors, rocketImageUrl, type RocketColor } from '@/utils/rocketArt'

beforeEach(() => setActivePinia(createPinia()))

it('draws a valid picture in every color', () => {
  for (const color of Object.keys(rocketColors) as RocketColor[]) {
    const svg = decodeURIComponent(rocketImageUrl({ color, pilot: '🤖', flame: true }).split(',')[1])
    const doc = new DOMParser().parseFromString(svg, 'image/svg+xml')
    expect(doc.querySelector('parsererror')).toBeNull()
    expect(svg).toContain(rocketColors[color].main)
    expect(doc.querySelector('text')?.textContent).toBe('🤖')
  }
})

it('puts the chosen character in the window and keeps the paint after a reset', () => {
  const player = usePlayerStore()
  player.setupProfile('T', 'alien-1')
  player.rocketColor = 'pink'
  player.resetProgress()
  expect(player.pilotEmoji).toBe('👽')
  expect(player.rocketColor).toBe('pink')
})
