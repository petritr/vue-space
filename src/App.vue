<script setup lang="ts">
import { watchEffect } from 'vue'
import { RouterView } from 'vue-router'
import { useSettingsStore } from '@/stores/settingsStore'
import { useAchievements } from '@/composables/useAchievements'
import { useBackgroundMusic } from '@/composables/useBackgroundMusic'
import BadgeToast from '@/components/ui/BadgeToast.vue'

const settingsStore = useSettingsStore()

useAchievements()
useBackgroundMusic()

watchEffect(() => {
  const root = document.documentElement
  root.lang = settingsStore.locale
  root.classList.toggle('large-text', settingsStore.largeTextMode)
  root.classList.toggle('color-blind', settingsStore.colorBlindMode)
})
</script>

<template>
  <RouterView />
  <BadgeToast />
</template>
