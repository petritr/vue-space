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
    class="game-btn"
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
  border-radius: var(--border-radius-md);
  font-family: var(--font-heading);
  font-weight: 600;
  letter-spacing: 0.5px;
  transition: transform var(--transition-fast), box-shadow var(--transition-fast);
  position: relative;
  overflow: hidden;
}

.game-btn:active:not(.game-btn--disabled) {
  transform: scale(0.95);
}

.game-btn--block {
  width: 100%;
}

.game-btn--sm {
  min-height: 44px;
  padding: 8px 20px;
  font-size: var(--font-size-sm);
}

.game-btn--md {
  min-height: var(--button-min-height);
  padding: 12px 28px;
  font-size: var(--font-size-base);
}

.game-btn--lg {
  min-height: 64px;
  padding: 16px 36px;
  font-size: var(--font-size-lg);
}

.game-btn--primary {
  background: linear-gradient(135deg, #00d4ff 0%, #0099cc 100%);
  color: #fff;
  box-shadow: 0 4px 15px rgba(0, 212, 255, 0.3);
}

.game-btn--primary:hover:not(.game-btn--disabled) {
  box-shadow: 0 6px 25px rgba(0, 212, 255, 0.5);
}

.game-btn--secondary {
  background: linear-gradient(135deg, #a855f7 0%, #7c3aed 100%);
  color: #fff;
  box-shadow: 0 4px 15px rgba(168, 85, 247, 0.3);
}

.game-btn--secondary:hover:not(.game-btn--disabled) {
  box-shadow: 0 6px 25px rgba(168, 85, 247, 0.5);
}

.game-btn--success {
  background: var(--color-success);
  color: #0a2e0a;
  box-shadow: 0 4px 15px rgba(125, 255, 107, 0.3);
}

.game-btn--danger {
  background: var(--color-danger);
  color: #1a0a0a;
  box-shadow: 0 4px 15px rgba(255, 87, 87, 0.3);
}

.game-btn--disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
