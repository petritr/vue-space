<script setup lang="ts">
import type { GalaxyIcon } from '@/data/galaxy'

defineProps<{
  icon: GalaxyIcon
  color: string
}>()
</script>

<template>
  <svg viewBox="0 0 60 60" aria-hidden="true" stroke="#180c40" stroke-width="3" stroke-linejoin="round">
    <template v-if="icon === 'sun'">
      <path
        v-for="i in 8"
        :key="i"
        d="M25 12L30 1L35 12Z"
        :transform="`rotate(${i * 45} 30 30)`"
        fill="#ff9d3d"
      />
      <circle cx="30" cy="30" r="18" :fill="color" />
    </template>
    <template v-else-if="icon === 'black-hole'">
      <circle cx="30" cy="30" r="27" :fill="color" />
      <circle cx="30" cy="30" r="20" fill="#ffe9a8" stroke="none" />
      <circle cx="30" cy="30" r="15" fill="#05030f" stroke="none" />
      <path
        d="M30 6A24 24 0 0 1 54 30M30 54A24 24 0 0 1 6 30"
        fill="none"
        stroke="#fff3cf"
        stroke-linecap="round"
      />
    </template>
    <path
      v-else-if="icon === 'nebula'"
      d="M14 42a10 10 0 0 1-3-19a12 12 0 0 1 21-10a11 11 0 0 1 17 11a10 10 0 0 1-4 19a11 11 0 0 1-17 3a11 11 0 0 1-14-4Z"
      :fill="color"
    />
    <template v-else-if="icon === 'cluster'">
      <circle
        v-for="[x, y, r] in [[18, 20, 9], [38, 14, 7], [44, 33, 10], [26, 39, 8], [12, 44, 5], [42, 50, 5]]"
        :key="`${x}-${y}`"
        :cx="x"
        :cy="y"
        :r="r"
        :fill="color"
      />
    </template>
    <template v-else-if="icon === 'planets'">
      <ellipse cx="30" cy="30" rx="27" ry="13" fill="none" stroke="#cfd8ff" stroke-width="2" />
      <circle cx="30" cy="30" r="11" :fill="color" />
      <circle cx="7" cy="25" r="5" fill="#5fd0ff" />
      <circle cx="46" cy="40" r="6" fill="#7dd87d" />
    </template>
    <circle v-else cx="30" cy="30" r="20" :fill="color" />
    <!-- Shine -->
    <template v-if="icon === 'nebula'">
      <g fill="#fff" stroke="none">
        <circle cx="24" cy="24" r="3" />
        <circle cx="37" cy="31" r="4" />
        <circle cx="25" cy="38" r="2" />
      </g>
    </template>
    <ellipse
      v-else-if="icon === 'sun' || icon === 'star'"
      cx="23"
      cy="22"
      rx="6"
      ry="3"
      transform="rotate(-38 23 22)"
      fill="#fff"
      stroke="none"
      opacity="0.8"
    />
  </svg>
</template>
