<script setup lang="ts">
import { usePlayerStore } from '@/stores/playerStore'
import { ships } from '@/data/ships'
import { useI18n } from '@/i18n'
import GameButton from '@/components/ui/GameButton.vue'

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
  <div class="ship-view">
    <h1>{{ t('yourShip') }}</h1>
    <p class="ship-subtitle">{{ t('chooseRide') }}</p>

    <div class="ships-grid">
      <div
        v-for="ship in ships"
        :key="ship.id"
        class="ship-card"
        :class="{
          'ship-card--selected': playerStore.selectedShipId === ship.id,
          'ship-card--locked': !isShipUnlocked(ship),
          'ship-card--unlockable': canUnlockShip(ship),
        }"
      >
        <span class="ship-emoji" :class="{ 'ship-emoji--locked': !isShipUnlocked(ship) }">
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
  padding: var(--space-md) var(--game-padding) var(--space-2xl);
  max-width: 600px;
  margin: 0 auto;
}

.ship-view h1 {
  font-size: var(--font-size-2xl);
}

.ship-subtitle {
  color: var(--color-text-muted);
  margin-bottom: var(--space-lg);
}

.ships-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-md);
}

@media (min-width: 500px) {
  .ships-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.ship-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-sm);
  padding: var(--space-md);
  border-radius: var(--border-radius-md);
  background: var(--color-bg-card);
  border: 2px solid rgba(255, 255, 255, 0.08);
  text-align: center;
  transition: all var(--transition-fast);
}

.ship-card--selected {
  border-color: var(--color-primary);
  background: rgba(0, 212, 255, 0.1);
}

.ship-card--locked {
  opacity: 0.6;
}

.ship-card--unlockable {
  border-color: var(--color-success);
  opacity: 1;
  animation: glow 2s ease-in-out infinite alternate;
}

.ship-emoji {
  font-size: 3rem;
}

.ship-emoji--locked {
  font-size: 2rem;
  opacity: 0.5;
}

.ship-name {
  font-family: var(--font-heading);
  font-size: var(--font-size-sm);
  font-weight: 600;
}

.ship-requirement {
  font-size: var(--font-size-xs);
  color: var(--color-text-dim);
}

.selected-label {
  font-size: var(--font-size-xs);
  color: var(--color-primary);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
}

@keyframes glow {
  from { box-shadow: 0 0 5px rgba(125, 255, 107, 0.2); }
  to { box-shadow: 0 0 15px rgba(125, 255, 107, 0.4); }
}
</style>
