import { computed, watch } from 'vue'
import { planets } from '@/data/planets'
import { usePlayerStore } from '@/stores/playerStore'
import { useProgressStore } from '@/stores/progressStore'

const PLANET_BADGES: Record<string, string> = {
  mercury: 'mercury-maven',
  venus: 'venus-voyager',
  earth: 'earth-expert',
  mars: 'mars-master',
  jupiter: 'jupiter-genius',
  saturn: 'saturn-sage',
  uranus: 'uranus-unicorn',
  neptune: 'neptune-navigator',
}

/**
 * Awards badges whenever saved progress meets their criteria, including progress
 * made earlier. The asteroid-ace badge depends on how a round ended, so GameView
 * awards that one.
 */
export function useAchievements() {
  const playerStore = usePlayerStore()
  const progressStore = useProgressStore()

  const earnedBadgeIds = computed(() => {
    const progress = progressStore.planetProgress
    const games = Object.values(progress).flatMap((planet) => Object.entries(planet.games))
    const visitedCount = progressStore.visitedPlanets.length

    const criteria: Record<string, boolean> = {
      'first-steps': visitedCount >= 1,
      explorer: visitedCount >= planets.length,
      'rock-star': games.some(([type, g]) => type === 'rock-collector' && g.bestScore >= 500),
      'quiz-whiz': games.some(([type, g]) => type === 'quiz-challenge' && g.bestScore >= 100),
      'star-collector': games.some(([, g]) => g.stars >= 3),
      'grand-tour': planets.every((p) => Object.keys(progress[p.id]?.games ?? {}).length > 0),
      'level-5': playerStore.currentLevel >= 5,
      'level-10': playerStore.currentLevel >= 10,
      'fact-finder': planets.some(
        (p) => (progress[p.id]?.readFacts?.length ?? 0) >= p.facts.length,
      ),
      'high-scorer': games.some(([, g]) => g.bestScore > 4000),
      dedicated: playerStore.totalGamesPlayed >= 20,
    }
    for (const planet of planets) {
      criteria[PLANET_BADGES[planet.id]] = progressStore.isPlanetComplete(planet.id)
    }

    return Object.keys(criteria).filter((id) => criteria[id])
  })

  watch(earnedBadgeIds, (ids) => ids.forEach((id) => playerStore.unlockBadge(id)), {
    immediate: true,
  })
}
