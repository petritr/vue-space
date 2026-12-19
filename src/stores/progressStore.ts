import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { planets } from '@/data/planets'

interface GameProgress {
  bestScore: number
  stars: number
  timesPlayed: number
}

interface PlanetProgress {
  visited: boolean
  /** Positions of the fact cards opened. Missing in older saves. */
  readFacts?: number[]
  games: Record<string, GameProgress>
}

export const useProgressStore = defineStore(
  'progress',
  () => {
    const planetProgress = ref<Record<string, PlanetProgress>>({})

    const visitedPlanets = computed(() =>
      Object.entries(planetProgress.value)
        .filter(([, p]) => p.visited)
        .map(([id]) => id),
    )

    const totalStars = computed(() => {
      let total = 0
      for (const planet of Object.values(planetProgress.value)) {
        for (const game of Object.values(planet.games)) {
          total += game.stars
        }
      }
      return total
    })

    const completionPercentage = computed(() => {
      const totalPlanets = planets.length
      const visited = visitedPlanets.value.length
      return Math.round((visited / totalPlanets) * 100)
    })

    function ensurePlanet(planetId: string) {
      if (!planetProgress.value[planetId]) {
        planetProgress.value[planetId] = {
          visited: false,
          games: {},
        }
      }
    }

    function markVisited(planetId: string) {
      ensurePlanet(planetId)
      planetProgress.value[planetId].visited = true
    }

    function recordFactRead(planetId: string, factIndex: number) {
      ensurePlanet(planetId)
      const progress = planetProgress.value[planetId]
      const readFacts = progress.readFacts ?? []
      if (!readFacts.includes(factIndex)) {
        progress.readFacts = [...readFacts, factIndex]
      }
    }

    function recordGameResult(
      planetId: string,
      gameType: string,
      score: number,
      stars: number,
    ): boolean {
      ensurePlanet(planetId)
      const planet = planetProgress.value[planetId]
      const existing = planet.games[gameType]

      const isNewBest = !existing || score > existing.bestScore

      planet.games[gameType] = {
        bestScore: isNewBest ? score : existing.bestScore,
        stars: Math.max(stars, existing?.stars ?? 0),
        timesPlayed: (existing?.timesPlayed ?? 0) + 1,
      }

      return isNewBest
    }

    function getPlanetProgress(planetId: string): PlanetProgress | undefined {
      return planetProgress.value[planetId]
    }

    function getGameProgress(planetId: string, gameType: string): GameProgress | undefined {
      return planetProgress.value[planetId]?.games[gameType]
    }

    function isPlanetComplete(planetId: string): boolean {
      const planet = planets.find((p) => p.id === planetId)
      if (!planet) return false
      const progress = planetProgress.value[planetId]
      if (!progress) return false
      return planet.availableGames.every((game) => progress.games[game]?.stars > 0)
    }

    function getTotalGamesPlayed(): number {
      let total = 0
      for (const planet of Object.values(planetProgress.value)) {
        for (const game of Object.values(planet.games)) {
          total += game.timesPlayed
        }
      }
      return total
    }

    function resetProgress() {
      planetProgress.value = {}
    }

    return {
      planetProgress,
      visitedPlanets,
      totalStars,
      completionPercentage,
      markVisited,
      recordFactRead,
      recordGameResult,
      getPlanetProgress,
      getGameProgress,
      isPlanetComplete,
      getTotalGamesPlayed,
      resetProgress,
    }
  },
  {
    persist: {
      key: 'space-explorer-progress',
    },
  },
)
