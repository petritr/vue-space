<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useI18n } from '@/i18n'

defineProps<{
  title?: string
}>()

defineEmits<{
  close: []
}>()

const { t } = useI18n()
const dialog = ref<HTMLDialogElement | null>(null)

// A native dialog keeps focus inside, closes with Escape and returns focus afterwards
onMounted(() => dialog.value?.showModal())
onBeforeUnmount(() => dialog.value?.close())
</script>

<template>
  <Teleport to="body">
    <dialog
      ref="dialog"
      class="modal"
      :aria-label="title"
      @cancel.prevent="$emit('close')"
      @click.self="$emit('close')"
    >
      <div class="modal-content">
        <div class="modal-header" v-if="title">
          <h2 class="modal-title">{{ title }}</h2>
          <button class="modal-close" @click="$emit('close')" :aria-label="t('close')">
            &#10005;
          </button>
        </div>
        <div class="modal-body">
          <slot />
        </div>
      </div>
    </dialog>
  </Teleport>
</template>

<style scoped>
.modal {
  margin: auto;
  width: calc(100% - 2 * var(--game-padding));
  max-width: 420px;
  max-height: 85vh;
  overflow-y: auto;
  color: var(--color-text);
  background: linear-gradient(135deg, #1a1a4e, #2a1a5e);
  border-radius: var(--border-radius-lg);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
  animation: modal-in 0.25s ease;
}

.modal::backdrop {
  background: rgba(0, 0, 0, 0.7);
}

.modal-content {
  padding: var(--space-lg);
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: var(--space-md);
}

.modal-title {
  font-size: var(--font-size-xl);
}

.modal-close {
  width: 48px;
  height: 48px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--border-radius-full);
  background: rgba(255, 255, 255, 0.1);
  font-size: 1rem;
  transition: background var(--transition-fast);
}

.modal-close:hover {
  background: rgba(255, 255, 255, 0.2);
}

@keyframes modal-in {
  from {
    opacity: 0;
    transform: scale(0.9);
  }
}
</style>
