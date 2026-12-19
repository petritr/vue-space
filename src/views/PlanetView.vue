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
  <div class="planet-view page" v-if="planet">
    <div class="planet-intro">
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
        <div class="stat-item panel">
          <span class="stat-label">{{ t('distanceFromSun') }}</span>
          <span class="stat-value">{{ t(`planet.${planetId}.distanceFromSun` as any) }}</span>
        </div>
        <div class="stat-item panel">
          <span class="stat-label">{{ t('diameter') }}</span>
          <span class="stat-value">{{ t(`planet.${planetId}.diameter` as any) }}</span>
        </div>
        <div class="stat-item panel">
          <span class="stat-label">{{ t('dayLength') }}</span>
          <span class="stat-value">{{ t(`planet.${planetId}.dayLength` as any) }}</span>
        </div>
        <div class="stat-item panel">
          <span class="stat-label">{{ t('yearLength') }}</span>
          <span class="stat-value">{{ t(`planet.${planetId}.yearLength` as any) }}</span>
        </div>
      </div>

      <div class="fun-fact-callout panel">
        <span class="callout-icon">&#128161;</span>
        <p>{{ planetComparison }}</p>
      </div>
    </div>

    <div class="planet-activities">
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
            class="game-card panel"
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
  </div>

  <div v-else class="planet-not-found">
    <p>{{ t('planetNotFound') }}</p>
    <GameButton @click="router.push({ name: 'solar-system' })">{{ t('backToMap') }}</GameButton>
  </div>
</template>

<style scoped>
.planet-view {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--space-lg);
}

.planet-intro,
.planet-activities {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
  min-width: 0;
}

.planet-activities {
  gap: var(--space-lg);
}

.planet-header {
  display: flex;
  align-items: center;
  gap: var(--space-md);
}

.planet-visual {
  flex-shrink: 0;
}

.planet-circle {
  width: 120px;
  height: 120px;
  border: var(--outline);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.planet-image {
  width: 130px;
  height: 130px;
  animation: planet-float 4s ease-in-out infinite;
}

@keyframes planet-float {
  50% {
    transform: translateY(-6px) rotate(3deg);
  }
}

.planet-initial {
  font-family: var(--font-heading);
  font-size: var(--font-size-3xl);
  font-weight: 700;
}

.planet-view .planet-name {
  font-size: var(--font-size-3xl);
}

.planet-desc {
  margin-top: 4px;
  line-height: 1.4;
  color: var(--color-text-muted);
}

.planet-stats {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-sm);
}

.stat-item {
  padding: var(--space-sm) 14px;
  border-radius: var(--border-radius-md);
  background: var(--color-bg-well);
}

.stat-label {
  display: block;
  font-size: var(--font-size-xs);
  color: var(--color-text-muted);
}

.stat-value {
  font-family: var(--font-heading);
  font-weight: 600;
}

.fun-fact-callout {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px var(--space-md);
  background: var(--color-gold);
  color: var(--color-ink);
  font-weight: 700;
  line-height: 1.4;
}

.callout-icon {
  font-size: 1.8rem;
  flex-shrink: 0;
}

.section-title {
  font-size: var(--font-size-xl);
  margin-bottom: 12px;
}

.facts-grid,
.games-list {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 12px;
}

.game-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px;
}

.game-card .game-btn {
  flex-shrink: 0;
}

.game-card-info {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}

.game-icon {
  font-size: 2.4rem;
  flex-shrink: 0;
}

.game-name {
  font-size: var(--font-size-lg);
}

.game-desc,
.best-score {
  font-size: var(--font-size-xs);
  line-height: 1.35;
  color: var(--color-text-muted);
}

.game-progress {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  column-gap: var(--space-sm);
  margin-top: 4px;
}

.planet-not-found {
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--space-md);
}

/* Wide screens: the planet stays in view beside its facts and games */
@media (min-width: 900px) {
  .planet-view {
    max-width: 1080px;
    grid-template-columns: 360px minmax(0, 1fr);
    gap: var(--space-2xl);
    align-items: start;
  }

  .planet-intro {
    position: sticky;
    top: var(--space-lg);
  }

  .planet-header {
    flex-direction: column;
    text-align: center;
  }

  .planet-image {
    width: 220px;
    height: 220px;
  }

  .facts-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 360px) {
  .planet-image {
    width: 92px;
    height: 92px;
  }

  .planet-view .planet-name {
    font-size: var(--font-size-2xl);
  }
}
</style>
