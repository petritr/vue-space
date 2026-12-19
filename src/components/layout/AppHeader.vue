<script setup lang="ts">
import { computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { usePlayerStore } from '@/stores/playerStore'
import { useI18n } from '@/i18n'

const router = useRouter()
const route = useRoute()
const playerStore = usePlayerStore()
const { t } = useI18n()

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
    <button v-if="showBack" class="back-btn" @click="goBack" :aria-label="t('goBack')">
      <span class="back-arrow">&#8592;</span>
    </button>
    <div v-else class="header-spacer" />

    <h1 class="header-title">{{ t('appTitle') }}</h1>

    <div class="header-stats" v-if="playerStore.isProfileSetup">
      <span class="level-badge">Lv.{{ playerStore.currentLevel }}</span>
    </div>
    <div v-else class="header-spacer" />
  </header>
</template>

<style scoped>
.app-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px var(--game-padding);
  background: rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(10px);
  z-index: 10;
  min-height: 48px;
}

.back-btn {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--border-radius-full);
  background: rgba(255, 255, 255, 0.1);
  transition: background var(--transition-fast);
  font-size: 1.2rem;
}

.back-btn:hover {
  background: rgba(255, 255, 255, 0.2);
}

.back-arrow {
  line-height: 1;
}

.header-title {
  font-size: var(--font-size-lg);
  font-family: var(--font-heading);
  background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.header-stats {
  display: flex;
  align-items: center;
  gap: 8px;
}

.level-badge {
  background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
  padding: 4px 12px;
  border-radius: var(--border-radius-full);
  font-size: var(--font-size-sm);
  font-weight: 700;
}

.header-spacer {
  width: 40px;
}
</style>
