<script setup lang="ts">
defineProps<{
  icon: string
  name: string
  description: string
  unlocked: boolean
}>()
</script>

<template>
  <div class="badge" :class="{ 'badge--unlocked': unlocked, 'badge--locked': !unlocked }">
    <div class="badge-icon">
      <span v-if="unlocked">{{ icon }}</span>
      <span v-else class="badge-lock">&#128274;</span>
    </div>
    <div class="badge-info">
      <span class="badge-name">{{ unlocked ? name : '???' }}</span>
      <span class="badge-desc">{{ description }}</span>
    </div>
  </div>
</template>

<style scoped>
.badge {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  padding: var(--space-sm) var(--space-md);
  border-radius: var(--border-radius-md);
  transition: transform var(--transition-fast);
}

.badge--unlocked {
  background: rgba(255, 215, 0, 0.1);
  border: 1px solid rgba(255, 215, 0, 0.3);
}

.badge--locked {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  opacity: 0.6;
}

.badge-icon {
  font-size: 2rem;
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--border-radius-full);
  background: rgba(255, 255, 255, 0.05);
  flex-shrink: 0;
}

.badge-lock {
  font-size: 1.4rem;
  opacity: 0.4;
}

.badge-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.badge-name {
  font-family: var(--font-heading);
  font-weight: 600;
  font-size: var(--font-size-sm);
}

.badge-desc {
  font-size: var(--font-size-xs);
  color: var(--color-text-muted);
}
</style>
