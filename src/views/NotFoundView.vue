<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useI18n } from '@/i18n'
import GameButton from '@/components/ui/GameButton.vue'

const router = useRouter()
const { t } = useI18n()
</script>

<template>
  <div class="not-found">
    <span class="lost-emoji">&#128125;</span>
    <h1>{{ t('lostInSpace') }}</h1>
    <p>{{ t('galaxyNotDiscovered') }}</p>
    <GameButton @click="router.push({ name: 'home' })">{{ t('backToHome') }}</GameButton>
  </div>
</template>

<style scoped>
.not-found {
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--space-md);
  text-align: center;
  padding: var(--game-padding);
}

.lost-emoji {
  font-size: 4rem;
}

h1 {
  font-size: var(--font-size-2xl);
}

p {
  color: var(--color-text-muted);
}
</style>
