<script setup lang="ts">
import { useGameStore } from '@/stores/gameStore'
import { useI18n } from '@/i18n'
import ScoreDisplay from '@/components/ui/ScoreDisplay.vue'

const gameStore = useGameStore()
const { t } = useI18n()
</script>

<template>
  <div class="game-overlay">
    <div class="hud-left">
      <ScoreDisplay :score="gameStore.score" :label="t('score')" />
    </div>
    <div class="hud-center" v-if="gameStore.timeLimit > 0">
      <span class="time-label">{{ t('time') }}</span>
      <span class="time-value" :class="{ 'time-low': gameStore.timeRemaining < 10 }">
        {{ Math.ceil(gameStore.timeRemaining) }}s
      </span>
    </div>
    <div class="hud-right">
      <div class="lives" v-if="gameStore.currentGameType === 'asteroid-dodge'">
        <span v-for="i in 3" :key="i" class="heart" :class="{ 'heart--lost': i > gameStore.lives }">
          &#10084;&#65039;
        </span>
      </div>
      <button class="pause-btn" @click="gameStore.pauseGame()" aria-label="Pause">
        &#9646;&#9646;
      </button>
    </div>
  </div>
</template>

<style scoped>
.game-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  padding: var(--space-sm) var(--game-padding);
  padding-top: env(safe-area-inset-top, 8px);
  z-index: 5;
  pointer-events: none;
}

.game-overlay > * {
  pointer-events: auto;
}

.hud-center {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.time-label {
  font-size: var(--font-size-xs);
  color: var(--color-text-muted);
  text-transform: uppercase;
}

.time-value {
  font-family: var(--font-heading);
  font-size: var(--font-size-xl);
  font-weight: 700;
}

.time-low {
  color: var(--color-danger);
  animation: pulse 0.5s ease-in-out infinite alternate;
}

.hud-right {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
}

.lives {
  display: flex;
  gap: 2px;
}

.heart {
  font-size: 1.2rem;
  transition: opacity 0.3s ease;
}

.heart--lost {
  opacity: 0.2;
  filter: grayscale(1);
}

.pause-btn {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--border-radius-full);
  background: rgba(0, 0, 0, 0.4);
  font-size: 0.8rem;
  letter-spacing: -2px;
  backdrop-filter: blur(4px);
}

@keyframes pulse {
  from { transform: scale(1); }
  to { transform: scale(1.1); }
}
</style>
