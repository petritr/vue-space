<script setup lang="ts">
export type IconName = 'back' | 'pause' | 'sound' | 'muted' | 'galaxy' | 'close'

defineProps<{
  name: IconName
}>()
</script>

<template>
  <svg
    class="app-icon"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="3"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path v-if="name === 'back'" d="M20 12H5M11 5L4 12L11 19" />
    <path v-else-if="name === 'pause'" d="M8 6V18M16 6V18" stroke-width="4.5" />
    <path v-else-if="name === 'close'" d="M6 6L18 18M18 6L6 18" />
    <template v-else-if="name === 'galaxy'">
      <path d="M12 12C12 9 16 9 16.500 12.500C17 17 10 18 7.500 14C4.500 9 9 3.500 15 4" />
      <path d="M12 12C12 15 8 15 7.500 11.500M16.500 12.500C18 10.500 20 12 20 15" stroke-width="2" />
    </template>
    <template v-else>
      <path d="M4 9.500V14.500H7.500L12 18.500V5.500L7.500 9.500Z" fill="currentColor" stroke-width="2" />
      <path v-if="name === 'sound'" d="M15.500 9.500C16.800 11 16.800 13 15.500 14.500M18.500 7C21 10 21 14 18.500 17" stroke-width="2.500" />
      <path v-else d="M16 10L21 15M21 10L16 15" stroke-width="2.500" />
    </template>
  </svg>
</template>

<style scoped>
.app-icon {
  display: block;
  width: 24px;
  height: 24px;
  flex-shrink: 0;
}
</style>
