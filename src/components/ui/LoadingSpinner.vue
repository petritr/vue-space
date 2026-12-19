<script setup lang="ts">
defineProps<{
  text?: string
}>()
</script>

<template>
  <div class="loading-spinner">
    <div class="rocket-container">
      <span class="rocket">&#128640;</span>
    </div>
    <p v-if="text" class="loading-text">{{ text }}</p>
    <p v-else class="loading-text">Loading...</p>
  </div>
</template>

<style scoped>
.loading-spinner {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--space-md);
  padding: var(--space-xl);
}

.rocket-container {
  animation: bounce 1.5s ease-in-out infinite;
}

.rocket {
  font-size: 3rem;
  display: block;
  transform: rotate(-45deg);
}

.loading-text {
  color: var(--color-text-muted);
  font-size: var(--font-size-lg);
  font-family: var(--font-heading);
}

@keyframes bounce {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-15px);
  }
}
</style>
