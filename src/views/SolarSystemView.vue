<script setup lang="ts">
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import SolarSystemMap from '@/components/canvas/SolarSystemMap.vue'
import Starfield from '@/components/canvas/Starfield.vue'
import { usePlayerStore } from '@/stores/playerStore'
import { useProgressStore } from '@/stores/progressStore'
import { usePlanetImages } from '@/composables/usePlanetImages'
import { useI18n } from '@/i18n'
import type { Planet } from '@/types/planet'

const router = useRouter()
const playerStore = usePlayerStore()
const progressStore = useProgressStore()
const { t } = useI18n()
const { loadAll } = usePlanetImages()

onMounted(() => {
  loadAll()
})

function onSelectPlanet(planet: Planet) {
  router.push({ name: 'planet', params: { planetId: planet.id } })
}
</script>

<template>
  <div class="solar-system">
    <Starfield :star-count="120" :speed="0.05" />

    <div class="map-container">
      <SolarSystemMap @select-planet="onSelectPlanet" />
      <button class="nav-link galaxy-link" @click="router.push({ name: 'galaxy' })">
        <span aria-hidden="true">&#127756;</span> {{ t('milkyWay') }}
      </button>
    </div>

    <div class="bottom-bar">
      <div class="stats">
        <span class="stat">
          {{ progressStore.visitedPlanets.length }}/8 {{ t('planets') }}
        </span>
        <span class="stat-divider">|</span>
        <span class="stat">{{ progressStore.totalStars }} {{ t('stars') }}</span>
      </div>
      <div class="nav-links">
        <button class="nav-link" @click="router.push({ name: 'achievements' })">
          {{ t('badges') }}
        </button>
        <button class="nav-link" @click="router.push({ name: 'ship' })">
          {{ playerStore.selectedShip.emoji }} {{ t('ship') }}
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.solar-system {
  height: 100%;
  position: relative;
  display: flex;
  flex-direction: column;
}

.map-container {
  flex: 1;
  position: relative;
}

.galaxy-link {
  position: absolute;
  top: var(--space-md);
  right: var(--game-padding);
}

.bottom-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-sm) var(--game-padding);
  background: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(10px);
  z-index: 1;
}

.stats {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);
}

.stat-divider {
  opacity: 0.3;
}

.nav-links {
  display: flex;
  gap: var(--space-sm);
}

.nav-link {
  min-height: 44px;
  padding: 6px 14px;
  border-radius: var(--border-radius-full);
  background: rgba(255, 255, 255, 0.1);
  font-size: var(--font-size-sm);
  transition: background var(--transition-fast);
}

.nav-link:hover {
  background: rgba(255, 255, 255, 0.2);
}
</style>
