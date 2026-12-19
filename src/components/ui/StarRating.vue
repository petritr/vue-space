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
  gap: 4px;
}

.star {
  transition: transform 0.3s ease, color 0.3s ease;
}

.star--filled {
  color: var(--color-gold);
  text-shadow: 0 0 10px rgba(255, 215, 0, 0.5);
}

.star--empty {
  color: rgba(255, 255, 255, 0.2);
}

.star-rating--sm .star {
  font-size: 1.2rem;
}

.star-rating--md .star {
  font-size: 1.8rem;
}

.star-rating--lg .star {
  font-size: 2.5rem;
}
</style>
