import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { getLevelForXp, getXpForNextLevel } from '@/data/gameConfig'
import { ships, avatars } from '@/data/ships'
import type { RocketColor } from '@/utils/rocketArt'

export const usePlayerStore = defineStore(
  'player',
  () => {
    const name = ref('')
    const avatarId = ref('')
    const xp = ref(0)
    const unlockedShipIds = ref<string[]>(['rocket'])
    const selectedShipId = ref('rocket')
    const rocketColor = ref<RocketColor>('red')
    const unlockedBadgeIds = ref<string[]>([])
    const totalGamesPlayed = ref(0)

    const isProfileSetup = computed(() => name.value.length > 0 && avatarId.value.length > 0)
    const currentLevel = computed(() => getLevelForXp(xp.value))
    const xpProgress = computed(() => getXpForNextLevel(xp.value))
    const selectedShip = computed(() => ships.find((s) => s.id === selectedShipId.value) ?? ships[0])

    const pilotEmoji = computed(() => avatars.find((a) => a.id === avatarId.value)?.emoji ?? '👩‍🚀')

    function setupProfile(playerName: string, avatar: string) {
      name.value = playerName
      avatarId.value = avatar
    }

    function addXp(amount: number) {
      xp.value += amount
    }

    function unlockBadge(badgeId: string) {
      if (!unlockedBadgeIds.value.includes(badgeId)) {
        unlockedBadgeIds.value.push(badgeId)
      }
    }

    function hasBadge(badgeId: string): boolean {
      return unlockedBadgeIds.value.includes(badgeId)
    }

    function unlockShip(shipId: string) {
      if (!unlockedShipIds.value.includes(shipId)) {
        unlockedShipIds.value.push(shipId)
      }
    }

    function selectShip(shipId: string) {
      if (unlockedShipIds.value.includes(shipId)) {
        selectedShipId.value = shipId
      }
    }

    function incrementGamesPlayed() {
      totalGamesPlayed.value++
    }

    function resetProgress() {
      xp.value = 0
      unlockedShipIds.value = ['rocket']
      selectedShipId.value = 'rocket'
      unlockedBadgeIds.value = []
      totalGamesPlayed.value = 0
    }

    return {
      name,
      avatarId,
      xp,
      unlockedShipIds,
      selectedShipId,
      rocketColor,
      pilotEmoji,
      unlockedBadgeIds,
      totalGamesPlayed,
      isProfileSetup,
      currentLevel,
      xpProgress,
      selectedShip,
      setupProfile,
      addXp,
      unlockBadge,
      hasBadge,
      unlockShip,
      selectShip,
      incrementGamesPlayed,
      resetProgress,
    }
  },
  {
    persist: {
      key: 'space-explorer-player',
    },
  },
)
