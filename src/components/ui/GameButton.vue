<script setup lang="ts">
import { useAudio } from '@/composables/useAudio'

defineProps<{
  variant?: 'primary' | 'secondary' | 'success' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  block?: boolean
}>()

const emit = defineEmits<{
  click: []
}>()

const audio = useAudio()

function handleClick() {
  audio.playClick()
  emit('click')
}
</script>

<template>
  <button
    class="game-btn toy"
    :class="[
      `game-btn--${variant ?? 'primary'}`,
      `game-btn--${size ?? 'md'}`,
      { 'game-btn--block': block, 'game-btn--disabled': disabled },
    ]"
    :disabled="disabled"
    @click="handleClick"
  >
    <slot />
  </button>
</template>

<style scoped>
.game-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: #fff;
}

.game-btn--block {
  width: 100%;
}

.game-btn--sm {
  min-height: 44px;
  padding: 6px 18px;
  font-size: var(--font-size-base);
}

.game-btn--md {
  min-height: 54px;
  padding: 10px 26px;
  font-size: var(--font-size-lg);
}

.game-btn--lg {
  min-height: 68px;
  padding: 14px 32px;
  font-size: var(--font-size-xl);
  border-radius: 22px;
  --ledge: 7px;
}

.game-btn--primary {
  --face: var(--color-primary);
  color: var(--color-ink);
}

.game-btn--secondary {
  --face: var(--color-secondary);
}

.game-btn--success {
  --face: var(--color-success);
  color: var(--color-ink);
}

.game-btn--danger {
  --face: var(--color-danger);
  color: var(--color-ink);
}

.game-btn--disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
</style>
