<script setup lang="ts">
import { ref, computed, watch, onUnmounted } from 'vue'
import { usePlayerStore } from '@/stores/playerStore'
import { achievements } from '@/data/achievements'
import { useI18n } from '@/i18n'

const SHOW_MS = 3000

const playerStore = usePlayerStore()
const { t } = useI18n()

const queue = ref<string[]>([])
const current = computed(() => achievements.find((a) => a.id === queue.value[0]))
let timer: ReturnType<typeof setTimeout> | undefined

watch(
  () => [...playerStore.unlockedBadgeIds],
  (ids, previous) => {
    queue.value.push(...ids.filter((id) => !previous.includes(id)))
  },
)

watch(
  () => queue.value[0],
  (id) => {
    clearTimeout(timer)
    if (id) timer = setTimeout(() => queue.value.shift(), SHOW_MS)
  },
)

onUnmounted(() => clearTimeout(timer))
</script>

<template>
  <div class="toast-region" role="status">
    <Transition name="toast" mode="out-in">
      <div v-if="current" :key="current.id" class="toast">
        <span class="toast-icon">{{ current.icon }}</span>
        <div>
          <p class="toast-label">{{ t('badgeUnlocked') }}</p>
          <p class="toast-name">{{ t(`achievement.${current.id}` as any) }}</p>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.toast-region {
  position: fixed;
  top: 72px;
  left: 0;
  right: 0;
  display: flex;
  justify-content: center;
  pointer-events: none;
  z-index: 90;
}

.toast {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  padding: var(--space-sm) var(--space-lg);
  border-radius: var(--border-radius-lg);
  background: #2a1a5e;
  border: 2px solid var(--color-gold);
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.5);
}

.toast-icon {
  font-size: 2rem;
}

.toast-label {
  font-size: var(--font-size-xs);
  color: var(--color-gold);
}

.toast-name {
  font-family: var(--font-heading);
  font-weight: 600;
}

.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s ease;
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}
</style>
