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
  perspective: 800px;
  cursor: pointer;
  min-height: 140px;
}

.fact-card-inner {
  display: block;
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 140px;
  transition: transform 0.5s ease;
  transform-style: preserve-3d;
}

.fact-card--flipped .fact-card-inner {
  transform: rotateY(180deg);
}

.fact-front,
.fact-back {
  position: absolute;
  inset: 0;
  backface-visibility: hidden;
  border-radius: var(--border-radius-md);
  padding: var(--space-md);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--space-sm);
}

.fact-front {
  background: var(--color-bg-card);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.fact-back {
  background: linear-gradient(135deg, rgba(0, 212, 255, 0.15), rgba(168, 85, 247, 0.15));
  border: 1px solid rgba(0, 212, 255, 0.3);
  transform: rotateY(180deg);
}

.fact-icon {
  font-size: 2.5rem;
}

.fact-title {
  font-family: var(--font-heading);
  font-size: var(--font-size-base);
  font-weight: 600;
}

.tap-hint {
  font-size: var(--font-size-xs);
  color: var(--color-text-dim);
}

.fact-description {
  font-size: var(--font-size-sm);
  text-align: center;
  line-height: 1.5;
}
</style>
