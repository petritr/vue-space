import { beforeEach, afterEach, describe, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { effectScope, nextTick, type EffectScope } from 'vue'
import { useAchievements } from '@/composables/useAchievements'
import { achievements } from '@/data/achievements'
import { planets } from '@/data/planets'
import { ships } from '@/data/ships'
import { usePlayerStore } from '@/stores/playerStore'
import { useProgressStore } from '@/stores/progressStore'
import en from '@/i18n/en'
import de from '@/i18n/de'

let scope: EffectScope

beforeEach(() => {
  setActivePinia(createPinia())
  scope = effectScope()
})

afterEach(() => {
  scope.stop()
})

describe('achievements', () => {
  it('awards nothing to a new player', () => {
    scope.run(useAchievements)
    expect(usePlayerStore().unlockedBadgeIds).toEqual([])
  })

  it('awards badges for progress saved before the app started', () => {
    useProgressStore().markVisited('mars')
    scope.run(useAchievements)
    expect(usePlayerStore().unlockedBadgeIds).toEqual(['first-steps'])
  })

  it('needs every different fact, not repeated flips', async () => {
    scope.run(useAchievements)
    const progress = useProgressStore()
    for (let i = 0; i < 5; i++) progress.recordFactRead('mars', 0)
    await nextTick()
    expect(usePlayerStore().hasBadge('fact-finder')).toBe(false)
    planets.find((p) => p.id === 'mars')!.facts.forEach((_, i) => progress.recordFactRead('mars', i))
    await nextTick()
    expect(usePlayerStore().hasBadge('fact-finder')).toBe(true)
  })

  it('makes every badge reachable', async () => {
    scope.run(useAchievements)
    const player = usePlayerStore()
    const progress = useProgressStore()
    for (const planet of planets) {
      progress.markVisited(planet.id)
      planet.facts.forEach((_, i) => progress.recordFactRead(planet.id, i))
      planet.availableGames.forEach((game) =>
        progress.recordGameResult(planet.id, game, game === 'quiz-challenge' ? 100 : 6000, 3),
      )
    }
    player.addXp(5000)
    for (let i = 0; i < 20; i++) player.incrementGamesPlayed()
    await nextTick()
    // GameView awards this one, see gameView.test.ts
    player.unlockBadge('asteroid-ace')
    expect([...player.unlockedBadgeIds].sort()).toEqual(achievements.map((a) => a.id).sort())
  })
})

describe('translations', () => {
  it('has the same keys in English and German', () => {
    expect(Object.keys(de).sort()).toEqual(Object.keys(en).sort())
  })

  it('covers every badge and ship', () => {
    const keys = [
      ...achievements.flatMap((a) => [`achievement.${a.id}`, `achievement.${a.id}.desc`]),
      ...ships.flatMap((s) => [`ship.${s.id}`, `ship.${s.id}.requirement`]),
    ]
    expect(keys.filter((key) => !(key in en))).toEqual([])
  })
})
