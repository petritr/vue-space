<script setup lang="ts">
defineProps<{
  score: number
  label?: string
}>()
</script>

<template>
  <div class="score-display">
    <span class="score-label">{{ label ?? 'Score' }}</span>
    <span class="score-value">{{ score.toLocaleString() }}</span>
  </div>
</template>

<style scoped>
.score-display {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
}

.score-label {
  font-size: var(--font-size-xs);
  color: var(--color-text-muted);
  text-transform: uppercase;
  letter-spacing: 1px;
}

.score-value {
  font-family: var(--font-heading);
  font-size: var(--font-size-xl);
  font-weight: 700;
  color: var(--color-gold);
  text-shadow: 0 0 10px rgba(255, 215, 0, 0.3);
}
</style>
