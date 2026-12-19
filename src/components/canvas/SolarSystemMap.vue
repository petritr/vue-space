<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useCanvas } from '@/composables/useCanvas'
import { useGameLoop } from '@/composables/useGameLoop'
import { useInput } from '@/composables/useInput'
import { planets } from '@/data/planets'
import { useProgressStore } from '@/stores/progressStore'
import { useI18n } from '@/i18n'
import { usePlanetImages } from '@/composables/usePlanetImages'
import { distance } from '@/utils/math'
import type { Planet } from '@/types/planet'

const emit = defineEmits<{
  selectPlanet: [planet: Planet]
}>()

const canvasRef = ref<HTMLCanvasElement | null>(null)
const { ctx, width, height, clear } = useCanvas(canvasRef)
const { onTap } = useInput(canvasRef)
const progressStore = useProgressStore()
const { t } = useI18n()
const planetImages = usePlanetImages()

let elapsed = 0

/** Orbits stretch with the screen, so the map fills tall phones and wide monitors. */
function getOrbitSize(planet: Planet): { x: number; y: number } {
  const MAX_STRETCH = 1.55
  const halfWidth = width.value / 2 - 34
  const halfHeight = height.value / 2 - 44
  // Keep the innermost planets clear of the Sun
  const SUN_ROOM = 18
  const spread = (half: number) => SUN_ROOM + planet.orbitRadius * (half - SUN_ROOM)
  return {
    x: spread(Math.min(halfWidth, Math.max(halfHeight * MAX_STRETCH, 300))),
    y: spread(Math.min(halfHeight, halfWidth * MAX_STRETCH)),
  }
}

function getPlanetScreenPos(planet: Planet): { x: number; y: number } {
  const cx = width.value / 2
  const cy = height.value / 2
  const orbit = getOrbitSize(planet)
  // Spread the starting positions, otherwise all planets begin in one line
  const startAngle = planets.indexOf(planet) * 2.4
  const angle = startAngle + elapsed * planet.orbitSpeed * 0.1
  return {
    x: cx + Math.cos(angle) * orbit.x,
    y: cy + Math.sin(angle) * orbit.y,
  }
}

function getPlanetRadius(planet: Planet): number {
  const scale = Math.min(width.value, height.value) / 500
  return Math.max(13, planet.size * scale)
}

// Small planets stay easy to hit: the nearest one within reach is chosen
const MIN_TAP_RADIUS = 36

onTap((pos) => {
  let nearest: Planet | null = null
  let nearestDistance = Infinity
  for (const planet of planets) {
    const p = getPlanetScreenPos(planet)
    const d = distance(pos.x, pos.y, p.x, p.y)
    if (d < Math.max(MIN_TAP_RADIUS, getPlanetRadius(planet) + 10) && d < nearestDistance) {
      nearest = planet
      nearestDistance = d
    }
  }
  if (nearest) emit('selectPlanet', nearest)
})

const focusedPlanetId = ref<string | null>(null)

const { start } = useGameLoop({
  onUpdate(dt) {
    elapsed += dt
  },
  onRender() {
    if (!ctx.value) return
    clear()
    const c = ctx.value
    const cx = width.value / 2
    const cy = height.value / 2
    const maxRadius = Math.min(cx, cy) * 0.9

    // Draw sun
    const sunR = Math.max(14, maxRadius * 0.08)
    c.fillStyle = 'rgba(255, 165, 46, 0.25)'
    c.beginPath()
    c.arc(cx, cy, sunR * 1.45, 0, Math.PI * 2)
    c.fill()
    c.fillStyle = '#ffd23f'
    c.strokeStyle = '#180c40'
    c.lineWidth = 3
    c.beginPath()
    c.arc(cx, cy, sunR, 0, Math.PI * 2)
    c.fill()
    c.stroke()
    c.fillStyle = 'rgba(255, 255, 255, 0.8)'
    c.beginPath()
    c.ellipse(cx - sunR * 0.4, cy - sunR * 0.45, sunR * 0.28, sunR * 0.14, -0.7, 0, Math.PI * 2)
    c.fill()

    // Draw orbits and planets
    for (const planet of planets) {
      const orbit = getOrbitSize(planet)

      // Orbit ring
      c.beginPath()
      c.ellipse(cx, cy, orbit.x, orbit.y, 0, 0, Math.PI * 2)
      c.strokeStyle = 'rgba(185, 175, 240, 0.22)'
      c.lineWidth = 2
      c.stroke()

      // Planet
      const pos = getPlanetScreenPos(planet)
      const r = getPlanetRadius(planet)
      const visited = progressStore.visitedPlanets.includes(planet.id)

      // Glow for visited planets
      if (visited) {
        const glow = c.createRadialGradient(pos.x, pos.y, 0, pos.x, pos.y, r * 2.5)
        glow.addColorStop(0, planet.color + '40')
        glow.addColorStop(1, 'rgba(0,0,0,0)')
        c.beginPath()
        c.arc(pos.x, pos.y, r * 2.5, 0, Math.PI * 2)
        c.fillStyle = glow
        c.fill()
      }

      // Keyboard focus ring
      if (focusedPlanetId.value === planet.id) {
        c.beginPath()
        c.arc(pos.x, pos.y, r + 7, 0, Math.PI * 2)
        c.strokeStyle = '#ffffff'
        c.lineWidth = 3
        c.stroke()
      }

      // Planet body
      const img = planetImages.getImage(planet)
      if (img) {
        const size = r * 2 * (planet.imageScale ?? 1)
        c.drawImage(img, pos.x - size / 2, pos.y - size / 2, size, size)
      } else {
        // Fallback: colored circle
        c.beginPath()
        c.arc(pos.x, pos.y, r, 0, Math.PI * 2)
        c.fillStyle = planet.color
        c.fill()
      }

      // Planet name (localized)
      const planetLabel = t(`planet.${planet.id}` as any) ?? planet.name
      c.font = `600 ${Math.max(14, Math.min(20, r * 0.7))}px "Fredoka Variable", sans-serif`
      c.textAlign = 'center'
      c.fillStyle = '#fff'
      if (height.value < 320) {
        // Phones held sideways: names beside the planets, so rows do not collide
        c.textAlign = 'left'
        c.fillText(planetLabel, pos.x + r * (planet.id === 'saturn' ? 1.7 : 1) + 5, pos.y + 5)
      } else {
        c.fillText(planetLabel, pos.x, pos.y + r + 18)
      }
    }
  },
})

onMounted(() => {
  start()
})
</script>

<template>
  <canvas ref="canvasRef" class="solar-system-map" aria-hidden="true" />
  <!-- The canvas shows the planets; these buttons make them reachable by keyboard -->
  <div class="planet-buttons">
    <button
      v-for="planet in planets"
      :key="planet.id"
      @focus="focusedPlanetId = planet.id"
      @blur="focusedPlanetId = null"
      @click="emit('selectPlanet', planet)"
    >
      {{ t(`planet.${planet.id}` as any) }}
    </button>
  </div>
</template>

<style scoped>
.planet-buttons {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}

.solar-system-map {
  width: 100%;
  height: 100%;
  cursor: pointer;
}
</style>
