<script setup lang="ts">
import { computed, nextTick, ref, watch, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from '@/i18n'
import { useGameStore } from '@/stores/gameStore'
import { usePlayerStore } from '@/stores/playerStore'
import { useProgressStore } from '@/stores/progressStore'
import { useLeaderboardStore } from '@/stores/leaderboardStore'
import { calculateStars, calculateXp } from '@/data/gameConfig'
import type { MiniGameType } from '@/types/game'
import GameOverlay from '@/components/game/GameOverlay.vue'
import GameResult from '@/components/game/GameResult.vue'
import GameButton from '@/components/ui/GameButton.vue'
import AsteroidDodge from '@/components/game/AsteroidDodge.vue'
import RockCollector from '@/components/game/RockCollector.vue'
import QuizChallenge from '@/components/game/QuizChallenge.vue'

const props = defineProps<{
  planetId: string
  gameType: string
}>()

const router = useRouter()
const { t } = useI18n()
const gameStore = useGameStore()
const playerStore = usePlayerStore()
const progressStore = useProgressStore()
const leaderboardStore = useLeaderboardStore()

const gameComponent = computed(() => {
  switch (props.gameType) {
    case 'asteroid-dodge':
      return AsteroidDodge
    case 'rock-collector':
      return RockCollector
    case 'quiz-challenge':
      return QuizChallenge
    default:
      return null
  }
})

// Start the game
gameStore.startGame(props.planetId, props.gameType as MiniGameType)

// When game ends, record results
watch(
  () => gameStore.isGameOver,
  (isOver) => {
    if (isOver) {
      const stars = calculateStars(gameStore.score, props.gameType)
      const xp = calculateXp(stars)

      progressStore.recordGameResult(props.planetId, props.gameType, gameStore.score, stars)
      playerStore.addXp(xp)
      playerStore.incrementGamesPlayed()
      if (props.gameType === 'asteroid-dodge' && gameStore.isTimeUp && gameStore.lives > 0) {
        playerStore.unlockBadge('asteroid-ace')
      }
      leaderboardStore.addEntry({
        playerName: playerStore.name,
        score: gameStore.score,
        planetId: props.planetId,
        gameType: props.gameType,
      })
    }
  },
)

function playAgain() {
  gameStore.startGame(props.planetId, props.gameType as MiniGameType)
}

function backToPlanet() {
  gameStore.reset()
  router.replace({ name: 'planet', params: { planetId: props.planetId } })
}

function resumeGame() {
  gameStore.resumeGame()
}

const resumeButton = ref<InstanceType<typeof GameButton> | null>(null)

watch(
  () => gameStore.isPaused,
  async (paused) => {
    if (!paused) return
    await nextTick()
    resumeButton.value?.$el.focus()
  },
)

function onKeydown(e: KeyboardEvent) {
  if (e.key !== 'Escape' || gameStore.isGameOver || !gameComponent.value) return
  if (gameStore.isPaused) gameStore.resumeGame()
  else gameStore.pauseGame()
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <div class="game-view">
    <component :is="gameComponent" v-if="gameComponent" :key="gameStore.roundId" />

    <div v-else class="no-game">
      <p>Game not found!</p>
      <GameButton @click="backToPlanet">Back to Planet</GameButton>
    </div>

    <GameOverlay v-if="!gameStore.isGameOver && gameComponent" />

    <!-- Pause overlay -->
    <Transition name="fade">
      <div v-if="gameStore.isPaused && !gameStore.isGameOver" class="pause-overlay">
        <div class="pause-content">
          <h2>{{ t('paused') }}</h2>
          <div class="pause-actions">
            <GameButton ref="resumeButton" block @click="resumeGame">{{ t('resume') }}</GameButton>
            <GameButton block variant="secondary" @click="backToPlanet">{{ t('quit') }}</GameButton>
          </div>
        </div>
      </div>
    </Transition>

    <!-- Result screen -->
    <GameResult
      v-if="gameStore.isGameOver"
      @play-again="playAgain"
      @back-to-planet="backToPlanet"
    />
  </div>
</template>

<style scoped>
.game-view {
  height: 100%;
  position: relative;
  overflow: hidden;
}

.no-game {
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--space-md);
}

.pause-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 15;
  backdrop-filter: blur(8px);
}

.pause-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-lg);
  padding: var(--space-xl);
}

.pause-content h2 {
  font-size: var(--font-size-2xl);
}

.pause-actions {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
  width: 200px;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
