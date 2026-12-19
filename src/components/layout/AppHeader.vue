<script setup lang="ts">
import { computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { usePlayerStore } from '@/stores/playerStore'
import { useI18n } from '@/i18n'
import AppIcon from '@/components/ui/AppIcon.vue'

const router = useRouter()
const route = useRoute()
const playerStore = usePlayerStore()
const { t } = useI18n()

// The last level has nothing left to reach
const levelProgress = computed(() => {
  const { current, needed } = playerStore.xpProgress
  return needed > 0 ? Math.min(100, (current / needed) * 100) : 100
})

const showBack = computed(() => route.name !== 'home')

// Fixed targets: the browser history may still contain a finished game
const PARENT_ROUTES: Record<string, string> = {
  planet: 'solar-system',
  galaxy: 'solar-system',
  achievements: 'solar-system',
  ship: 'solar-system',
}

function goBack() {
  router.push({ name: PARENT_ROUTES[String(route.name)] ?? 'home' })
}
</script>

<template>
  <header class="app-header">
    <button v-if="showBack" class="back-btn toy toy--round" @click="goBack" :aria-label="t('goBack')">
      <AppIcon name="back" />
    </button>
    <div v-else class="header-spacer" />

    <p class="header-title">{{ t('appTitle') }}</p>

    <div class="header-stats" v-if="playerStore.isProfileSetup">
      <span class="level">{{ t('level', { n: playerStore.currentLevel }) }}</span>
      <span class="level-track" aria-hidden="true">
        <span class="level-fill" :style="{ width: `${levelProgress}%` }" />
      </span>
    </div>
    <div v-else class="header-spacer" />
  </header>
</template>

<style scoped>
.app-header {
  display: grid;
  grid-template-columns: 80px minmax(0, 1fr) 80px;
  gap: 4px;
  align-items: center;
  padding: 8px var(--game-padding);
  background: var(--color-bg-well);
  border-bottom: var(--outline);
  z-index: 10;
}

.header-title {
  font-family: var(--font-heading);
  font-size: clamp(1rem, 5vw, var(--font-size-lg));
  font-weight: 600;
  line-height: 1.15;
  text-align: center;
}

.header-stats {
  display: flex;
  flex-direction: column;
  gap: 3px;
  text-align: center;
}

.level {
  font-family: var(--font-heading);
  font-size: var(--font-size-sm);
  font-weight: 600;
  line-height: 1.1;
}

.level-track {
  height: 14px;
  overflow: hidden;
  border: var(--outline);
  border-radius: var(--border-radius-full);
  background: var(--color-bg-primary);
}

.level-fill {
  display: block;
  height: 100%;
  border-radius: var(--border-radius-full);
  background: var(--color-gold);
  transition: width 0.5s ease;
}
</style>
