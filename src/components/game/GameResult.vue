<script setup lang="ts">
import { computed, onMounted, onUnmounted } from 'vue'
import { useGameStore } from '@/stores/gameStore'
import { useAudio } from '@/composables/useAudio'
import { useI18n } from '@/i18n'
import { calculateStars, calculateXp } from '@/data/gameConfig'
import StarRating from '@/components/ui/StarRating.vue'
import GameButton from '@/components/ui/GameButton.vue'

const emit = defineEmits<{
  playAgain: []
  backToPlanet: []
}>()

const gameStore = useGameStore()
const audio = useAudio()
const { t } = useI18n()

const stars = computed(() =>
  calculateStars(gameStore.score, gameStore.currentGameType ?? ''),
)

const xpEarned = computed(() => calculateXp(stars.value))

const encouragement = computed(() => {
  if (stars.value === 3) return t('amazing')
  if (stars.value === 2) return t('great')
  return t('goodEffort')
})

onMounted(() => {
  if (stars.value >= 2) {
    audio.playFanfare()
  } else {
    audio.playSuccess()
  }
  audio.speakLater(
    t('resultSpeech', { encouragement: encouragement.value, stars: stars.value, xp: xpEarned.value }),
    800,
  )
})

onUnmounted(() => audio.stopSpeaking())
</script>

<template>
  <div class="game-result">
    <div class="result-content">
      <h2 class="result-title">{{ t('missionComplete') }}</h2>

      <p class="encouragement">{{ encouragement }}</p>

      <div class="score-section">
        <span class="final-score-label">{{ t('score') }}</span>
        <span class="final-score">{{ gameStore.score.toLocaleString() }}</span>
      </div>

      <StarRating :stars="stars" size="lg" />

      <div class="xp-earned">
        <span>{{ t('xpEarned', { xp: xpEarned }) }}</span>
      </div>

      <div class="result-actions">
        <GameButton block @click="emit('playAgain')">{{ t('playAgain') }}</GameButton>
        <GameButton block variant="secondary" @click="emit('backToPlanet')">
          {{ t('backToPlanet') }}
        </GameButton>
      </div>
    </div>
  </div>
</template>

<style scoped>
.game-result {
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.85);
  display: flex;
  overflow-y: auto;
  z-index: 20;
  backdrop-filter: blur(8px);
  animation: fadeIn 0.3s ease;
}

.result-content {
  margin: auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-md);
  padding: var(--space-xl);
  text-align: center;
  max-width: 360px;
  width: 100%;
}

.result-title {
  font-size: var(--font-size-2xl);
  background: linear-gradient(135deg, var(--color-gold), var(--color-warning));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.encouragement {
  color: var(--color-text-muted);
  font-size: var(--font-size-lg);
  font-family: var(--font-heading);
}

.score-section {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.final-score-label {
  font-size: var(--font-size-sm);
  color: var(--color-text-dim);
  text-transform: uppercase;
  letter-spacing: 2px;
}

.final-score {
  font-family: var(--font-heading);
  font-size: 3rem;
  font-weight: 700;
  color: var(--color-gold);
  text-shadow: 0 0 20px rgba(255, 215, 0, 0.4);
}

.xp-earned {
  background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
  padding: 6px 20px;
  border-radius: var(--border-radius-full);
  font-family: var(--font-heading);
  font-weight: 600;
}

.result-actions {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
  margin-top: var(--space-sm);
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
</style>
