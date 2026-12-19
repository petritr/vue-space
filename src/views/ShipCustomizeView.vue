<script setup lang="ts">
import { usePlayerStore } from '@/stores/playerStore'
import { ships, ROCKET_ID } from '@/data/ships'
import { rocketColors } from '@/utils/rocketArt'
import { useI18n } from '@/i18n'
import GameButton from '@/components/ui/GameButton.vue'
import RocketShip from '@/components/ui/RocketShip.vue'

const playerStore = usePlayerStore()
const { t } = useI18n()

function isShipUnlocked(ship: (typeof ships)[0]): boolean {
  return playerStore.unlockedShipIds.includes(ship.id)
}

function canUnlockShip(ship: (typeof ships)[0]): boolean {
  if (isShipUnlocked(ship)) return false
  if (ship.requiredXp && playerStore.xp >= ship.requiredXp) return true
  if (ship.requiredBadgeId && playerStore.hasBadge(ship.requiredBadgeId)) return true
  return false
}

function unlockAndSelect(ship: (typeof ships)[0]) {
  playerStore.unlockShip(ship.id)
  playerStore.selectShip(ship.id)
}

function selectShip(ship: (typeof ships)[0]) {
  playerStore.selectShip(ship.id)
}
</script>

<template>
  <div class="ship-view page">
    <h1>{{ t('yourShip') }}</h1>
    <p class="ship-subtitle">{{ t('chooseRide') }}</p>

    <section class="paint-shop panel">
      <RocketShip class="paint-rocket" flame />
      <div>
        <h2 id="paint-title">{{ t('paintRocket') }}</h2>
        <div class="paint-colors" role="group" aria-labelledby="paint-title">
          <button
            v-for="(shades, color) in rocketColors"
            :key="color"
            class="paint-color"
            :style="{ background: shades.main }"
            :aria-label="t(`color.${color}`)"
            :aria-pressed="playerStore.rocketColor === color"
            @click="playerStore.rocketColor = color"
          >
            <span v-if="playerStore.rocketColor === color" aria-hidden="true">&#10003;</span>
          </button>
        </div>
      </div>
    </section>

    <div class="ships-grid">
      <div
        v-for="ship in ships"
        :key="ship.id"
        class="ship-card panel"
        :class="{
          'ship-card--selected': playerStore.selectedShipId === ship.id,
          'ship-card--locked': !isShipUnlocked(ship),
          'ship-card--unlockable': canUnlockShip(ship),
        }"
      >
        <RocketShip v-if="ship.id === ROCKET_ID" class="ship-rocket" />
        <span v-else class="ship-emoji" :class="{ 'ship-emoji--locked': !isShipUnlocked(ship) }">
          {{ isShipUnlocked(ship) ? ship.emoji : '&#128274;' }}
        </span>
        <span class="ship-name">{{ t(`ship.${ship.id}` as any) }}</span>

        <span v-if="!isShipUnlocked(ship)" class="ship-requirement">
          {{ t(`ship.${ship.id}.requirement` as any) }}
        </span>

        <GameButton
          v-if="isShipUnlocked(ship) && playerStore.selectedShipId !== ship.id"
          size="sm"
          @click="selectShip(ship)"
        >
          {{ t('select') }}
        </GameButton>

        <GameButton
          v-if="canUnlockShip(ship)"
          size="sm"
          variant="success"
          @click="unlockAndSelect(ship)"
        >
          {{ t('unlock') }}
        </GameButton>

        <span v-if="playerStore.selectedShipId === ship.id" class="selected-label">
          {{ t('active') }}
        </span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.ship-view {
  max-width: 760px;
}

.ship-view h1 {
  margin-bottom: 4px;
}

.ship-subtitle {
  color: var(--color-text-muted);
  margin-bottom: var(--space-lg);
}

.paint-shop {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-lg);
  padding: var(--space-md);
  margin-bottom: var(--space-lg);
}

.paint-rocket {
  height: 180px;
  min-width: 0;
}

.paint-shop h2 {
  margin-bottom: var(--space-md);
  font-size: var(--font-size-lg);
}

.paint-colors {
  display: grid;
  grid-template-columns: repeat(3, 50px);
  gap: 10px;
}

.paint-color {
  width: 50px;
  height: 50px;
  border: 4px solid var(--color-ink);
  border-radius: 50%;
  color: var(--color-ink);
  font-size: 1.4rem;
  font-weight: 700;
  line-height: 1;
  transition: transform var(--transition-fast);
}

.paint-color[aria-pressed='true'] {
  border-color: #fff;
  transform: scale(1.1);
}

.paint-color:focus-visible {
  border-radius: 50%;
}

.ship-rocket {
  height: 64px;
}

.ships-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-md);
}

@media (min-width: 500px) {
  .ships-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

.ship-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--space-sm);
  padding: var(--space-md) var(--space-sm);
  text-align: center;
}

.ship-card--selected {
  border-color: var(--color-gold);
}

.ship-card--locked {
  background: var(--color-bg-well);
}

.ship-card--unlockable {
  border-color: var(--color-success);
}

.ship-emoji {
  font-size: 3rem;
}

.ship-emoji--locked {
  font-size: 2.4rem;
}

.ship-name {
  font-family: var(--font-heading);
  font-size: var(--font-size-lg);
  font-weight: 600;
  line-height: 1.2;
}

.ship-requirement {
  font-size: var(--font-size-xs);
  line-height: 1.35;
  color: var(--color-text-muted);
}

.selected-label {
  font-family: var(--font-heading);
  font-weight: 600;
  color: var(--color-gold);
}

.ship-card .game-btn {
  max-width: 100%;
  padding: 6px 12px;
  hyphens: auto;
}

/* Long words on tiny screens, mostly German with large text */
@media (max-width: 360px) {
  .ship-view {
    hyphens: auto;
  }

  .paint-shop {
    gap: 12px;
  }

  .ship-card {
    min-width: 0;
    padding-inline: 4px;
  }
}
</style>
