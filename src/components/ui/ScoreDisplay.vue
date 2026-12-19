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
  align-items: baseline;
  gap: 6px;
}

.score-label {
  font-size: var(--font-size-xs);
  color: var(--color-text-muted);
}

.score-value {
  font-family: var(--font-heading);
  font-size: var(--font-size-lg);
  font-weight: 700;
  color: var(--color-gold);
}
</style>
