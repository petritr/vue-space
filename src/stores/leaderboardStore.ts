import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { LeaderboardEntry } from '@/types/player'

export const useLeaderboardStore = defineStore(
  'leaderboard',
  () => {
    const entries = ref<LeaderboardEntry[]>([])

    function addEntry(entry: Omit<LeaderboardEntry, 'date'>) {
      entries.value.push({
        ...entry,
        date: new Date().toISOString(),
      })
      entries.value.sort((a, b) => b.score - a.score)
      if (entries.value.length > 100) {
        entries.value = entries.value.slice(0, 100)
      }
    }

    function topScores(limit = 10): LeaderboardEntry[] {
      return entries.value.slice(0, limit)
    }

    function scoresByPlanet(planetId: string, limit = 10): LeaderboardEntry[] {
      return entries.value.filter((e) => e.planetId === planetId).slice(0, limit)
    }

    function scoresByGameType(gameType: string, limit = 10): LeaderboardEntry[] {
      return entries.value.filter((e) => e.gameType === gameType).slice(0, limit)
    }

    function clearEntries() {
      entries.value = []
    }

    return {
      entries,
      addEntry,
      topScores,
      scoresByPlanet,
      scoresByGameType,
      clearEntries,
    }
  },
  {
    persist: {
      key: 'space-explorer-leaderboard',
    },
  },
)
