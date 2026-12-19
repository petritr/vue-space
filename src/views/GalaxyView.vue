<script setup lang="ts">
import { ref, computed, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { galaxyPlaces, FACTS_PER_PLACE, HOME_PLACE_ID, type GalaxyPlace } from '@/data/galaxy'
import { useAudio } from '@/composables/useAudio'
import { useI18n } from '@/i18n'
import Starfield from '@/components/canvas/Starfield.vue'
import GalaxySpiral from '@/components/galaxy/GalaxySpiral.vue'
import GalaxyPlaceIcon from '@/components/galaxy/GalaxyPlaceIcon.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import GameButton from '@/components/ui/GameButton.vue'
import Modal from '@/components/ui/Modal.vue'

const router = useRouter()
const audio = useAudio()
const { t } = useI18n()

const selected = ref<GalaxyPlace | null>(null)

const facts = computed(() => {
  const place = selected.value
  if (!place) return []
  return Array.from({ length: FACTS_PER_PLACE }, (_, i) => t(`galaxy.${place.id}.fact${i + 1}` as any))
})

function openPlace(place: GalaxyPlace) {
  if (place.id === HOME_PLACE_ID) {
    router.push({ name: 'solar-system' })
  } else {
    selected.value = place
  }
}

function closePlace() {
  audio.stopSpeaking()
  selected.value = null
}

onUnmounted(() => audio.stopSpeaking())
</script>

<template>
  <div class="galaxy-view">
    <Starfield :star-count="120" :speed="0.02" />
    <div class="galaxy-text">
      <h1>{{ t('galaxyTitle') }}</h1>
      <p>{{ t('galaxyIntro') }}</p>
    </div>

    <div class="galaxy-map">
      <GalaxySpiral />
      <button
        v-for="place in galaxyPlaces"
        :key="place.id"
        class="place"
        :class="{ 'place--home': place.id === HOME_PLACE_ID }"
        :style="{ left: `${place.x}%`, top: `${place.y}%` }"
        @click="openPlace(place)"
      >
        <GalaxyPlaceIcon class="place-icon" :icon="place.icon" :color="place.color" />
        <span class="place-name">{{ t(`galaxy.${place.id}` as any) }}</span>
        <span v-if="place.id === HOME_PLACE_ID" class="place-here">{{ t('youAreHere') }}</span>
      </button>
    </div>

    <p class="galaxy-note">{{ t('galaxyNote') }}</p>

    <Modal v-if="selected" :title="t(`galaxy.${selected.id}` as any)" @close="closePlace">
      <div class="detail-top">
        <GalaxyPlaceIcon class="detail-icon" :icon="selected.icon" :color="selected.color" />
        <div>
          <p class="detail-label">{{ t('distanceAway') }}</p>
          <p class="detail-distance">{{ t(`galaxy.${selected.id}.distance` as any) }}</p>
        </div>
      </div>
      <ul class="detail-facts">
        <li v-for="fact in facts" :key="fact">{{ fact }}</li>
      </ul>
      <GameButton block @click="audio.speak(facts.join(' '))">
        <AppIcon name="sound" /> {{ t('listen') }}
      </GameButton>
    </Modal>
  </div>
</template>

<style scoped>
.galaxy-view {
  min-height: 100%;
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--space-md);
  padding: var(--space-md) 0;
  overflow: hidden;
}

.galaxy-text {
  position: relative;
  max-width: 560px;
  padding: 0 var(--game-padding);
  text-align: center;
}

.galaxy-text p {
  margin-top: var(--space-xs);
  color: var(--color-text-muted);
}

.galaxy-map {
  position: relative;
  width: min(100%, max(360px, 100vh - 250px), 760px);
  aspect-ratio: 1;
}

.galaxy-text h1 {
  font-size: var(--font-size-2xl);
}

.place {
  position: absolute;
  transform: translate(-50%, -30px);
  width: 104px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
}

.place-icon {
  width: 56px;
  height: 56px;
  transition: transform var(--transition-fast);
}

.place:hover .place-icon,
.place:focus-visible .place-icon {
  transform: scale(1.15);
}

.place-name,
.place-here {
  padding: 1px 8px;
  border-radius: var(--border-radius-full);
  font-family: var(--font-heading);
  font-size: var(--font-size-xs);
  font-weight: 600;
  line-height: 1.25;
  background: var(--color-bg-well);
}

.place-here {
  background: var(--color-gold);
  color: var(--color-ink);
}

.place--home .place-icon {
  animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
  50% {
    transform: scale(1.12);
  }
}

.galaxy-note {
  position: relative;
  padding: 0 var(--game-padding);
  text-align: center;
  font-size: var(--font-size-xs);
  color: var(--color-text-dim);
}

.detail-top {
  display: flex;
  align-items: center;
  gap: var(--space-md);
}

.detail-icon {
  width: 80px;
  height: 80px;
  flex-shrink: 0;
}

.detail-label {
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);
}

.detail-distance {
  font-family: var(--font-heading);
  font-size: var(--font-size-lg);
}

.detail-facts {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
  margin: var(--space-md) 0;
  list-style: none;
}

.detail-facts li {
  padding: var(--space-sm) var(--space-md);
  border-radius: var(--border-radius-md);
  background: var(--color-bg-card);
  line-height: 1.5;
}
</style>
