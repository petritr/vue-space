<script setup lang="ts">
defineProps<{
  icon: string
  name: string
  description: string
  unlocked: boolean
}>()
</script>

<template>
  <div class="badge panel" :class="{ 'badge--locked': !unlocked }">
    <div class="badge-medal" aria-hidden="true">{{ icon }}</div>
    <p class="badge-name">{{ name }}</p>
    <p class="badge-desc">{{ description }}</p>
  </div>
</template>

<style scoped>
.badge {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: var(--space-md) var(--space-sm);
  text-align: center;
}

.badge-medal {
  width: 72px;
  height: 72px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: var(--space-xs);
  border: var(--outline);
  border-radius: 50%;
  background: var(--color-gold);
  font-size: 2.2rem;
}

.badge-name {
  font-family: var(--font-heading);
  font-weight: 600;
}

.badge-desc {
  font-size: var(--font-size-xs);
  line-height: 1.35;
  color: var(--color-text-muted);
}

/* Still to earn: an empty slot that shows what is waiting */
.badge--locked {
  background: var(--color-bg-well);
}

.badge--locked .badge-medal {
  background: var(--color-bg-card);
  color: transparent;
  text-shadow: 0 0 0 var(--color-ink);
}
</style>
