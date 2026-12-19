import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import type { MiniGameType } from '@/types/game'
import { gameConfigs } from '@/data/gameConfig'

export const useGameStore = defineStore('game', () => {
  const currentPlanetId = ref<string | null>(null)
  const currentGameType = ref<MiniGameType | null>(null)
  const score = ref(0)
  /** Increases with every started round, so the view can mount a fresh game. */
  const roundId = ref(0)
  const lives = ref(3)
  const isPaused = ref(false)
  const isGameOver = ref(false)
  const timeElapsed = ref(0)
  const timeLimit = ref(60)

  const timeRemaining = computed(() => Math.max(0, timeLimit.value - timeElapsed.value))
  const isTimeUp = computed(() => timeLimit.value > 0 && timeElapsed.value >= timeLimit.value)

  function startGame(planetId: string, gameType: MiniGameType) {
    const config = gameConfigs[gameType]
    roundId.value++
    currentPlanetId.value = planetId
    currentGameType.value = gameType
    score.value = 0
    lives.value = config?.maxLives ?? 3
    isPaused.value = false
    isGameOver.value = false
    timeElapsed.value = 0
    timeLimit.value = config?.timeLimit ?? 60
  }

  function addScore(points: number) {
    score.value += points
  }

  function loseLife() {
    lives.value--
    if (lives.value <= 0) {
      isGameOver.value = true
    }
  }

  function updateTime(dt: number) {
    if (!isPaused.value && !isGameOver.value) {
      timeElapsed.value += dt
      if (timeLimit.value > 0 && timeElapsed.value >= timeLimit.value) {
        isGameOver.value = true
      }
    }
  }

  function pauseGame() {
    isPaused.value = true
  }

  function resumeGame() {
    isPaused.value = false
  }

  function endGame() {
    isGameOver.value = true
  }

  function reset() {
    currentPlanetId.value = null
    currentGameType.value = null
    score.value = 0
    lives.value = 3
    isPaused.value = false
    isGameOver.value = false
    timeElapsed.value = 0
    timeLimit.value = 60
  }

  return {
    currentPlanetId,
    currentGameType,
    roundId,
    score,
    lives,
    isPaused,
    isGameOver,
    timeElapsed,
    timeLimit,
    timeRemaining,
    isTimeUp,
    startGame,
    addScore,
    loseLife,
    updateTime,
    pauseGame,
    resumeGame,
    endGame,
    reset,
  }
})
