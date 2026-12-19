<script setup lang="ts">
import { useRouter } from 'vue-router'
import { usePlayerStore } from '@/stores/playerStore'
import { useI18n } from '@/i18n'
import Starfield from '@/components/canvas/Starfield.vue'
import GameButton from '@/components/ui/GameButton.vue'

const router = useRouter()
const playerStore = usePlayerStore()
const { t } = useI18n()

function startAdventure() {
  if (playerStore.isProfileSetup) {
    router.push({ name: 'solar-system' })
  } else {
    router.push({ name: 'profile' })
  }
}
</script>

<template>
  <div class="home">
    <Starfield :star-count="250" :speed="0.2" />

    <div class="home-content">
      <div class="title-section">
        <span class="title-emoji">&#128640;</span>
        <h1 class="title">{{ t('appTitle') }}</h1>
        <p class="subtitle">{{ t('appSubtitle') }}</p>
      </div>

      <div class="actions">
        <GameButton size="lg" block @click="startAdventure">
          {{ playerStore.isProfileSetup ? t('continueAdventure') : t('startAdventure') }}
        </GameButton>

        <div class="secondary-actions">
          <GameButton
            v-if="playerStore.isProfileSetup"
            variant="secondary"
            size="sm"
            @click="router.push({ name: 'leaderboard' })"
          >
            {{ t('leaderboard') }}
          </GameButton>
          <GameButton variant="secondary" size="sm" @click="router.push({ name: 'settings' })">
            {{ t('settings') }}
          </GameButton>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.home {
  height: 100%;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

.home-content {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-2xl);
  padding: var(--game-padding);
  text-align: center;
}

.title-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-sm);
}

.title-emoji {
  font-size: 4rem;
  animation: float 3s ease-in-out infinite;
}

.title {
  font-size: var(--font-size-3xl);
  background: linear-gradient(135deg, var(--color-primary), var(--color-secondary), var(--color-primary));
  background-size: 200% auto;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: shimmer 3s linear infinite;
}

.subtitle {
  font-size: var(--font-size-lg);
  color: var(--color-text-muted);
  font-family: var(--font-heading);
}

.actions {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
  width: 100%;
  max-width: 320px;
}

.secondary-actions {
  display: flex;
  gap: var(--space-sm);
  justify-content: center;
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

@keyframes shimmer {
  0% { background-position: 0% center; }
  100% { background-position: 200% center; }
}
</style>
