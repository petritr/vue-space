<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useI18n } from '@/i18n'
import AppIcon from '@/components/ui/AppIcon.vue'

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
          <button class="toy toy--round" @click="$emit('close')" :aria-label="t('close')">
            <AppIcon name="close" />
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
  background: var(--color-bg-well);
  border-radius: var(--border-radius-lg);
  border: var(--outline);
  box-shadow: 0 8px 0 var(--color-ink);
  animation: modal-in 0.25s ease;
}

.modal::backdrop {
  background: rgba(13, 11, 46, 0.8);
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

@keyframes modal-in {
  from {
    opacity: 0;
    transform: scale(0.9);
  }
}
</style>
