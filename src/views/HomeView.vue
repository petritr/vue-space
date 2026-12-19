<script setup lang="ts">
import { ref, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { usePlayerStore } from '@/stores/playerStore'
import { useI18n } from '@/i18n'
import Starfield from '@/components/canvas/Starfield.vue'
import GameButton from '@/components/ui/GameButton.vue'
import RocketShip from '@/components/ui/RocketShip.vue'

const router = useRouter()
const playerStore = usePlayerStore()
const { t } = useI18n()

const LAUNCH_MS = 650
const isLaunching = ref(false)
let launchTimer: ReturnType<typeof setTimeout> | undefined

function startAdventure() {
  if (isLaunching.value) return
  const open = () => router.push({ name: playerStore.isProfileSetup ? 'solar-system' : 'profile' })
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    open()
    return
  }
  isLaunching.value = true
  launchTimer = setTimeout(open, LAUNCH_MS)
}

onUnmounted(() => clearTimeout(launchTimer))
</script>

<template>
  <div class="home">
    <Starfield :star-count="250" :speed="0.2" />

    <div class="home-content">
      <div class="title-section">
        <div class="rocket" :class="{ 'rocket--launching': isLaunching }">
          <RocketShip class="rocket-art" flame />
        </div>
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
  gap: min(var(--space-2xl), 5vh);
  max-width: 100%;
  padding: var(--game-padding);
  text-align: center;
}

.title-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-sm);
}

.rocket-art {
  height: clamp(110px, 30vh, 260px);
  animation: float 3s ease-in-out infinite;
}

.rocket--launching {
  transform: translateY(-110vh);
  transition: transform 0.65s cubic-bezier(0.6, -0.15, 0.8, 0.4);
}

/* Toy lettering: solid color with the dark outline and edge of the buttons */
.title {
  font-size: clamp(2.2rem, 12vw, 4.5rem);
  font-weight: 700;
  line-height: 1;
  color: var(--color-gold);
  -webkit-text-stroke: 10px var(--color-ink);
  paint-order: stroke fill;
  filter: drop-shadow(0 5px 0 var(--color-ink));
}

.subtitle {
  font-size: var(--font-size-lg);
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
  flex-wrap: wrap;
  gap: var(--space-sm);
  justify-content: center;
}

@keyframes float {
  0%, 100% { transform: translateY(0) rotate(-4deg); }
  50% { transform: translateY(-12px) rotate(4deg); }
}

/* Phones held sideways: rocket beside the buttons */
@media (max-height: 480px) and (min-width: 560px) {
  .home-content {
    display: grid;
    grid-template-columns: auto minmax(0, 340px);
    align-items: center;
    column-gap: var(--space-2xl);
  }

  .title-section {
    display: contents;
  }

  .rocket {
    grid-row: 1 / 4;
  }

  .rocket-art {
    height: min(70vh, 240px);
  }

  .title {
    font-size: 2.6rem;
  }

  .home-content {
    row-gap: 12px;
  }
}
</style>
