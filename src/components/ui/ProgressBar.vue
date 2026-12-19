<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  value: number
  max: number
  color?: string
  showLabel?: boolean
}>()

const percentage = computed(() => {
  if (props.max === 0) return 0
  return Math.min(100, Math.round((props.value / props.max) * 100))
})
</script>

<template>
  <div class="progress-bar">
    <div class="progress-track">
      <div
        class="progress-fill"
        :style="{ width: `${percentage}%`, background: color ?? 'var(--color-primary)' }"
      />
    </div>
    <span v-if="showLabel" class="progress-label">{{ percentage }}%</span>
  </div>
</template>

<style scoped>
.progress-bar {
  display: flex;
  align-items: center;
  gap: 8px;
}

.progress-track {
  flex: 1;
  height: 8px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 4px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  border-radius: 4px;
  transition: width 0.5s ease;
}

.progress-label {
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);
  min-width: 36px;
  text-align: right;
}
</style>
