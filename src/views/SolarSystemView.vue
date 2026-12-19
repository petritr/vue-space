<script setup lang="ts">
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import SolarSystemMap from '@/components/canvas/SolarSystemMap.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import RocketShip from '@/components/ui/RocketShip.vue'
import { ROCKET_ID } from '@/data/ships'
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
      <button class="nav-link galaxy-link toy" @click="router.push({ name: 'galaxy' })">
        <AppIcon name="galaxy" /> {{ t('milkyWay') }}
      </button>
    </div>

    <div class="bottom-bar">
      <div class="stats">
        <span class="stat">
          {{ progressStore.visitedPlanets.length }}/8 {{ t('planets') }}
        </span>
        <span class="stat">{{ progressStore.totalStars }} {{ t('stars') }}</span>
      </div>
      <div class="nav-links">
        <button class="nav-link toy" @click="router.push({ name: 'achievements' })">
          {{ t('badges') }}
        </button>
        <button class="nav-link toy" @click="router.push({ name: 'ship' })">
          <RocketShip v-if="playerStore.selectedShipId === ROCKET_ID" class="ship-icon" />
          <template v-else>{{ playerStore.selectedShip.emoji }}</template>
          {{ t('ship') }}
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
  min-height: 0;
}

.galaxy-link {
  position: absolute;
  top: var(--space-md);
  right: var(--game-padding);
}

.bottom-bar {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: var(--space-sm);
  padding: var(--space-sm) var(--game-padding);
  background: var(--color-bg-well);
  border-top: var(--outline);
  z-index: 1;
}

.stats {
  display: flex;
  flex-wrap: wrap;
  column-gap: var(--space-md);
  font-family: var(--font-heading);
  font-weight: 500;
  line-height: 1.3;
}

.nav-links {
  display: flex;
  gap: var(--space-sm);
}

.nav-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 46px;
  padding: 4px 14px;
  font-size: var(--font-size-base);
  --ledge: 4px;
}

.nav-link .ship-icon {
  height: 30px;
}
</style>
