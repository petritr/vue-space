<script setup lang="ts">
defineProps<{
  stars: number
  maxStars?: number
  size?: 'sm' | 'md' | 'lg'
}>()
</script>

<template>
  <div class="star-rating" :class="`star-rating--${size ?? 'md'}`">
    <span
      v-for="i in (maxStars ?? 3)"
      :key="i"
      class="star"
      :class="{ 'star--filled': i <= stars, 'star--empty': i > stars }"
    >
      &#9733;
    </span>
  </div>
</template>

<style scoped>
.star-rating {
  display: inline-flex;
  gap: 6px;
  line-height: 1;
}

.star {
  -webkit-text-stroke: 5px var(--color-ink);
  paint-order: stroke fill;
}

.star--filled {
  color: var(--color-gold);
}

.star--empty {
  color: var(--color-secondary);
}

.star-rating--sm {
  gap: 5px;
}

.star-rating--sm .star {
  -webkit-text-stroke-width: 3px;
  font-size: 1.4rem;
}

.star-rating--md .star {
  font-size: 2rem;
}

.star-rating--lg .star {
  font-size: 3.4rem;
}
</style>
