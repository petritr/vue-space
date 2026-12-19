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
    <div class="result-content panel">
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
  display: flex;
  overflow-y: auto;
  padding: var(--space-md);
  z-index: 20;
  background: rgba(13, 11, 46, 0.88);
  animation: fadeIn 0.3s ease;
}

.result-content {
  margin: auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  width: 100%;
  max-width: 380px;
  padding: var(--space-lg);
  text-align: center;
  background: var(--color-bg-card);
  box-shadow: 0 8px 0 var(--color-ink);
}

.result-title {
  font-size: var(--font-size-2xl);
}

.encouragement {
  font-size: var(--font-size-lg);
  line-height: 1.35;
  color: var(--color-text-muted);
}

.score-section {
  display: flex;
  align-items: baseline;
  gap: 10px;
}

.final-score-label {
  font-size: var(--font-size-lg);
}

.final-score {
  font-family: var(--font-heading);
  font-size: 3rem;
  font-weight: 700;
  line-height: 1;
  color: var(--color-gold);
}

.game-result :deep(.star-rating) {
  order: -1;
}

.xp-earned {
  padding: 4px 18px;
  border: var(--outline);
  border-radius: var(--border-radius-full);
  background: var(--color-success);
  color: var(--color-ink);
  font-family: var(--font-heading);
  font-size: var(--font-size-lg);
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
  from {
    opacity: 0;
  }
}
</style>
