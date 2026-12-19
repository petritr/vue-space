<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { randomRange } from '@/utils/math'

const SIZE = 1000
const ARMS = 4
const canvas = ref<HTMLCanvasElement | null>(null)

function glow(c: CanvasRenderingContext2D, x: number, y: number, r: number, color: string) {
  const gradient = c.createRadialGradient(x, y, 0, x, y, r)
  gradient.addColorStop(0, color)
  gradient.addColorStop(1, 'rgba(0, 0, 0, 0)')
  c.fillStyle = gradient
  c.fillRect(x - r, y - r, r * 2, r * 2)
}

// Drawn once; the slow turning is a CSS animation
onMounted(() => {
  const c = canvas.value?.getContext('2d')
  if (!c) return
  const center = SIZE / 2
  c.globalCompositeOperation = 'lighter'

  function armPoint(arm: number, progress: number, spread: number) {
    const angle = (arm / ARMS) * Math.PI * 2 + progress * 4.6
    const radius = 50 + progress * 420
    return {
      x: center + Math.cos(angle) * radius + randomRange(-spread, spread),
      y: center + Math.sin(angle) * radius + randomRange(-spread, spread),
    }
  }

  const clouds = ['rgba(80, 110, 255, 0.16)', 'rgba(190, 90, 255, 0.15)', 'rgba(255, 110, 190, 0.09)']
  for (let i = 0; i < 560; i++) {
    const progress = Math.random()
    const { x, y } = armPoint(i % ARMS, progress, 22)
    glow(c, x, y, randomRange(26, 62) * (1.15 - progress * 0.5), clouds[i % clouds.length])
  }

  const colors = ['#ffffff', '#cfe0ff', '#ffe9c4', '#ffc9ec']
  for (let i = 0; i < 2600; i++) {
    const progress = Math.random()
    const { x, y } = armPoint(i % ARMS, progress, 18 + progress * 30)
    c.globalAlpha = randomRange(0.3, 1)
    c.fillStyle = colors[i % colors.length]
    c.beginPath()
    c.arc(x, y, randomRange(0.6, 2.4), 0, Math.PI * 2)
    c.fill()
  }
  c.globalAlpha = 1

  glow(c, center, center, 190, 'rgba(255, 200, 120, 0.75)')
  glow(c, center, center, 80, 'rgba(255, 245, 215, 0.9)')
})
</script>

<template>
  <canvas ref="canvas" class="spiral" :width="SIZE" :height="SIZE" aria-hidden="true" />
</template>

<style scoped>
.spiral {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  animation: turn 300s linear infinite;
}

@keyframes turn {
  to {
    transform: rotate(-360deg);
  }
}
</style>
