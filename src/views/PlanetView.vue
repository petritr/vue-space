<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { getPlanetById } from '@/data/planets'
import { gameConfigs } from '@/data/gameConfig'
import { useProgressStore } from '@/stores/progressStore'
import { useI18n } from '@/i18n'
import PlanetFactCard from '@/components/planet/PlanetFactCard.vue'
import GameButton from '@/components/ui/GameButton.vue'
import StarRating from '@/components/ui/StarRating.vue'

const props = defineProps<{
  planetId: string
}>()

const router = useRouter()
const progressStore = useProgressStore()
const { t } = useI18n()

const planetName = computed(() => t(`planet.${props.planetId}` as any) ?? planet.value?.name ?? '')
const planetDesc = computed(() => t(`planet.${props.planetId}.desc` as any) ?? planet.value?.description ?? '')
const planetComparison = computed(() => t(`planet.${props.planetId}.comparison` as any) ?? planet.value?.funComparison ?? '')

const localizedFacts = computed(() => {
  if (!planet.value) return []
  return planet.value.facts.map((fact, i) => ({
    ...fact,
    title: t(`planet.${props.planetId}.fact${i + 1}.title` as any) ?? fact.title,
    description: t(`planet.${props.planetId}.fact${i + 1}.desc` as any) ?? fact.description,
  }))
})

function getGameLabel(gameType: string): string {
  const key = gameType === 'asteroid-dodge' ? 'asteroidDodge' : gameType === 'rock-collector' ? 'rockCollector' : 'quizChallenge'
  return t(key as any)
}

function getGameDesc(gameType: string): string {
  const key = gameType === 'asteroid-dodge' ? 'asteroidDodgeDesc' : gameType === 'rock-collector' ? 'rockCollectorDesc' : 'quizChallengeDesc'
  return t(key as any)
}

const planet = computed(() => getPlanetById(props.planetId))

// Mark visited on entry
if (planet.value) {
  progressStore.markVisited(props.planetId)
}

function launchGame(gameType: string) {
  router.push({
    name: 'game',
    params: { planetId: props.planetId, gameType },
  })
}

function getGameStars(gameType: string): number {
  return progressStore.getGameProgress(props.planetId, gameType)?.stars ?? 0
}

function getGameBestScore(gameType: string): number {
  return progressStore.getGameProgress(props.planetId, gameType)?.bestScore ?? 0
}
</script>

<template>
  <div class="planet-view" v-if="planet">
    <div class="planet-header">
      <div class="planet-visual">
        <img v-if="planet.image" :src="planet.image" :alt="planetName" class="planet-image" />
        <div v-else class="planet-circle" :style="{ background: planet.color }">
          <span class="planet-initial">{{ planetName[0] }}</span>
        </div>
      </div>
      <div class="planet-info">
        <h1 class="planet-name">{{ planetName }}</h1>
        <p class="planet-desc">{{ planetDesc }}</p>
      </div>
    </div>

    <div class="planet-stats">
      <div class="stat-item">
        <span class="stat-label">{{ t('distanceFromSun') }}</span>
        <span class="stat-value">{{ t(`planet.${planetId}.distanceFromSun` as any) }}</span>
      </div>
      <div class="stat-item">
        <span class="stat-label">{{ t('diameter') }}</span>
        <span class="stat-value">{{ t(`planet.${planetId}.diameter` as any) }}</span>
      </div>
      <div class="stat-item">
        <span class="stat-label">{{ t('dayLength') }}</span>
        <span class="stat-value">{{ t(`planet.${planetId}.dayLength` as any) }}</span>
      </div>
      <div class="stat-item">
        <span class="stat-label">{{ t('yearLength') }}</span>
        <span class="stat-value">{{ t(`planet.${planetId}.yearLength` as any) }}</span>
      </div>
    </div>

    <div class="fun-fact-callout">
      <span class="callout-icon">&#128161;</span>
      <p>{{ planetComparison }}</p>
    </div>

    <section class="facts-section">
      <h2 class="section-title">{{ t('funFacts') }}</h2>
      <div class="facts-grid">
        <PlanetFactCard
          v-for="(fact, i) in localizedFacts"
          :key="fact.title"
          :fact="fact"
          @read="progressStore.recordFactRead(planetId, i)"
        />
      </div>
    </section>

    <section class="games-section">
      <h2 class="section-title">{{ t('miniGames') }}</h2>
      <div class="games-list">
        <div
          v-for="gameType in planet.availableGames"
          :key="gameType"
          class="game-card"
        >
          <div class="game-card-info">
            <span class="game-icon">{{ gameConfigs[gameType]?.icon }}</span>
            <div>
              <h3 class="game-name">{{ getGameLabel(gameType) }}</h3>
              <p class="game-desc">{{ getGameDesc(gameType) }}</p>
              <div class="game-progress" v-if="getGameBestScore(gameType) > 0">
                <StarRating :stars="getGameStars(gameType)" size="sm" />
                <span class="best-score">{{ t('best') }}: {{ getGameBestScore(gameType) }}</span>
              </div>
            </div>
          </div>
          <GameButton size="sm" @click="launchGame(gameType)">{{ t('play') }}</GameButton>
        </div>
      </div>
    </section>
  </div>

  <div v-else class="planet-not-found">
    <p>{{ t('planetNotFound') }}</p>
    <GameButton @click="router.push({ name: 'solar-system' })">{{ t('backToMap') }}</GameButton>
  </div>
</template>

<style scoped>
.planet-view {
  padding: var(--space-md) var(--game-padding) var(--space-2xl);
  max-width: 600px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
}

.planet-header {
  display: flex;
  align-items: center;
  gap: var(--space-md);
}

.planet-visual {
  position: relative;
  flex-shrink: 0;
}

.planet-circle {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: 0 0 30px currentColor;
  overflow: hidden;
  position: relative;
}

.planet-image {
  width: 120px;
  height: 120px;
  filter: drop-shadow(0 0 14px rgba(255, 255, 255, 0.25));
  animation: planet-float 4s ease-in-out infinite;
}

@keyframes planet-float {
  50% {
    transform: translateY(-6px) rotate(3deg);
  }
}

.planet-initial {
  font-family: var(--font-heading);
  font-size: var(--font-size-2xl);
  font-weight: 700;
  color: rgba(255, 255, 255, 0.9);
  text-shadow: 0 1px 4px rgba(0, 0, 0, 0.5);
}

.planet-name {
  font-size: var(--font-size-2xl);
}

.planet-desc {
  color: var(--color-text-muted);
  margin-top: 4px;
}

.planet-stats {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-sm);
}

.stat-item {
  background: var(--color-bg-card);
  border-radius: var(--border-radius-sm);
  padding: var(--space-sm) var(--space-md);
}

.stat-label {
  font-size: var(--font-size-xs);
  color: var(--color-text-dim);
  display: block;
}

.stat-value {
  font-family: var(--font-heading);
  font-size: var(--font-size-sm);
  font-weight: 600;
}

.fun-fact-callout {
  display: flex;
  align-items: flex-start;
  gap: var(--space-sm);
  background: linear-gradient(135deg, rgba(255, 215, 0, 0.1), rgba(255, 157, 61, 0.1));
  border: 1px solid rgba(255, 215, 0, 0.2);
  border-radius: var(--border-radius-md);
  padding: var(--space-md);
}

.callout-icon {
  font-size: 1.5rem;
  flex-shrink: 0;
}

.section-title {
  font-size: var(--font-size-lg);
  margin-bottom: var(--space-sm);
}

.facts-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-sm);
}

@media (max-width: 400px) {
  .facts-grid {
    grid-template-columns: 1fr;
  }
}

.games-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}

.game-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-md);
  background: var(--color-bg-card);
  border-radius: var(--border-radius-md);
  padding: var(--space-md);
  border: 1px solid rgba(255, 255, 255, 0.08);
}

.game-card-info {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  min-width: 0;
}

.game-icon {
  font-size: 2rem;
  flex-shrink: 0;
}

.game-name {
  font-size: var(--font-size-base);
  font-family: var(--font-heading);
}

.game-desc {
  font-size: var(--font-size-xs);
  color: var(--color-text-muted);
}

.game-progress {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  margin-top: 4px;
}

.best-score {
  font-size: var(--font-size-xs);
  color: var(--color-text-dim);
}

.planet-not-found {
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--space-md);
}
</style>
