<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useCanvas } from '@/composables/useCanvas'
import { useGameLoop } from '@/composables/useGameLoop'
import type { Star } from '@/types/canvas'
import { randomRange } from '@/utils/math'

const props = defineProps<{
  starCount?: number
  speed?: number
}>()

const canvasRef = ref<HTMLCanvasElement | null>(null)
const { ctx, width, height, clear } = useCanvas(canvasRef)

let stars: Star[] = []
let elapsed = 0

function createStars() {
  const count = props.starCount ?? 200
  stars = Array.from({ length: count }, () => ({
    x: Math.random() * (width.value || window.innerWidth),
    y: Math.random() * (height.value || window.innerHeight),
    size: randomRange(0.5, 2.5),
    brightness: randomRange(0.3, 1),
    twinkleSpeed: randomRange(0.5, 3),
    twinkleOffset: Math.random() * Math.PI * 2,
  }))
}

const { start } = useGameLoop({
  onUpdate(dt) {
    elapsed += dt
    const speed = props.speed ?? 0.3
    for (const star of stars) {
      star.y += speed * star.size * dt * 20
      if (star.y > height.value) {
        star.y = 0
        star.x = Math.random() * width.value
      }
    }
  },
  onRender() {
    if (!ctx.value) return
    clear()
    const c = ctx.value

    for (const star of stars) {
      const twinkle = 0.5 + 0.5 * Math.sin(elapsed * star.twinkleSpeed + star.twinkleOffset)
      const alpha = star.brightness * twinkle
      c.beginPath()
      c.arc(star.x, star.y, star.size, 0, Math.PI * 2)
      c.fillStyle = `rgba(255, 255, 255, ${alpha})`
      c.fill()
    }
  },
})

onMounted(() => {
  createStars()
  start()
})
</script>

<template>
  <canvas ref="canvasRef" class="starfield" />
</template>

<style scoped>
.starfield {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}
</style>
