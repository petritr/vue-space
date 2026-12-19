<script setup lang="ts">
import { useGameStore } from '@/stores/gameStore'
import { useI18n } from '@/i18n'
import AppIcon from '@/components/ui/AppIcon.vue'
import ScoreDisplay from '@/components/ui/ScoreDisplay.vue'

const gameStore = useGameStore()
const { t } = useI18n()
</script>

<template>
  <div class="game-overlay">
    <div class="hud-left hud-chip">
      <ScoreDisplay :score="gameStore.score" :label="t('score')" />
    </div>
    <div class="hud-center hud-chip" v-if="gameStore.timeLimit > 0">
      <span class="time-label">{{ t('time') }}</span>
      <span class="time-value" :class="{ 'time-low': gameStore.timeRemaining < 10 }">
        {{ Math.ceil(gameStore.timeRemaining) }}s
      </span>
    </div>
    <div class="hud-right">
      <div class="lives hud-chip" v-if="gameStore.currentGameType === 'asteroid-dodge'">
        <span v-for="i in 3" :key="i" class="heart" :class="{ 'heart--lost': i > gameStore.lives }">
          &#10084;&#65039;
        </span>
      </div>
      <button class="pause-btn toy toy--round" @click="gameStore.pauseGame()" aria-label="Pause">
        <AppIcon name="pause" />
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
  align-items: center;
  justify-content: space-between;
  gap: var(--space-sm);
  padding: max(12px, env(safe-area-inset-top)) var(--game-padding) 0;
  z-index: 5;
  pointer-events: none;
}

.hud-chip {
  display: flex;
  align-items: center;
  min-height: 42px;
  padding: 0 12px;
  border: var(--outline);
  border-radius: var(--border-radius-full);
  background: var(--color-bg-well);
}

.hud-center {
  gap: 6px;
}

.time-label {
  font-size: var(--font-size-xs);
  color: var(--color-text-muted);
}

.time-value {
  min-width: 2em;
  text-align: center;
  font-family: var(--font-heading);
  font-size: var(--font-size-lg);
  font-weight: 700;
}

.time-low {
  color: var(--color-danger);
}

.hud-right {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
}

.heart {
  font-size: 1.1rem;
}

.heart--lost {
  opacity: 0.35;
  filter: grayscale(1);
}

.pause-btn {
  pointer-events: auto;
}

/* Three chips and a button need the room on narrow phones */
@media (max-width: 480px) {
  .time-label,
  .hud-left :deep(.score-label) {
    display: none;
  }

  .hud-chip {
    padding: 0 10px;
  }
}
</style>
