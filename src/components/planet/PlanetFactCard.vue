<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from '@/i18n'
import type { PlanetFact } from '@/types/planet'

defineProps<{
  fact: PlanetFact
}>()

const emit = defineEmits<{
  read: []
}>()

const { t } = useI18n()
const flipped = ref(false)

function flip() {
  flipped.value = !flipped.value
  if (flipped.value) emit('read')
}
</script>

<template>
  <button
    type="button"
    class="fact-card"
    :class="{ 'fact-card--flipped': flipped }"
    :aria-expanded="flipped"
    @click="flip"
  >
    <span class="fact-card-inner">
      <span class="fact-front" :aria-hidden="flipped">
        <span class="fact-icon">{{ fact.icon }}</span>
        <span class="fact-title">{{ fact.title }}</span>
        <span class="tap-hint">{{ t('tapToReveal') }}</span>
      </span>
      <span class="fact-back" :aria-hidden="!flipped">
        <span class="fact-description">{{ fact.description }}</span>
      </span>
    </span>
  </button>
</template>

<style scoped>
.fact-card {
  display: block;
  width: 100%;
  perspective: 900px;
  border-radius: var(--border-radius-lg);
}

/* Both sides share one grid cell, so the card is as tall as its longer side */
.fact-card-inner {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  height: 100%;
  min-height: 92px;
  transition: transform 0.45s ease;
  transform-style: preserve-3d;
}

.fact-card--flipped .fact-card-inner {
  transform: rotateX(180deg);
}

.fact-front,
.fact-back {
  grid-area: 1 / 1;
  backface-visibility: hidden;
  border: var(--outline);
  border-radius: var(--border-radius-lg);
  padding: 12px var(--space-md);
}

.fact-front {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-content: center;
  align-items: center;
  column-gap: 14px;
  text-align: left;
  background: var(--color-bg-card);
}

.fact-back {
  display: flex;
  align-items: center;
  background: #fffaf0;
  color: var(--color-ink);
  transform: rotateX(180deg);
}

.fact-icon {
  grid-row: span 2;
  font-size: 2.4rem;
}

.fact-title {
  align-self: end;
  font-family: var(--font-heading);
  font-size: var(--font-size-lg);
  font-weight: 600;
  line-height: 1.2;
}

.tap-hint {
  align-self: start;
  font-size: var(--font-size-xs);
  color: var(--color-text-muted);
}

.fact-description {
  width: 100%;
  font-size: var(--font-size-sm);
  font-weight: 600;
  line-height: 1.4;
  text-align: left;
}
</style>
