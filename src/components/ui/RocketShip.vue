<script setup lang="ts">
import { computed } from 'vue'
import { usePlayerStore } from '@/stores/playerStore'
import { rocketImageUrl } from '@/utils/rocketArt'

const props = defineProps<{
  flame?: boolean
}>()

const playerStore = usePlayerStore()

const src = computed(() =>
  rocketImageUrl({
    color: playerStore.rocketColor,
    pilot: playerStore.pilotEmoji,
    flame: props.flame,
  }),
)
</script>

<template>
  <img :src="src" alt="" draggable="false" />
</template>
