<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import { useCanvas } from '@/composables/useCanvas'
import { useGameLoop } from '@/composables/useGameLoop'
import { useInput } from '@/composables/useInput'
import { useKeys } from '@/composables/useKeys'
import { useGameStore } from '@/stores/gameStore'
import { useAudio } from '@/composables/useAudio'
import { randomRange, distance, clamp } from '@/utils/math'

const canvasRef = ref<HTMLCanvasElement | null>(null)
const { ctx, width, height, clear } = useCanvas(canvasRef)
const { onTap } = useInput(canvasRef)
const gameStore = useGameStore()
const audio = useAudio()

interface Rock {
  x: number
  y: number
  radius: number
  type: 'normal' | 'crystal' | 'lava'
  life: number
  maxLife: number
  spawnTime: number
  collected: boolean
  alpha: number
}

let rocks: Rock[] = []
let floatingTexts: Array<{
  x: number; y: number; text: string; color: string; life: number; vy: number
}> = []
let spawnTimer = 0
let spawnInterval = 1.0
let elapsed = 0
let difficultyTimer = 0

function spawnRock() {
  const pad = 50
  const rand = Math.random()
  let type: Rock['type'] = 'normal'
  if (rand > 0.85) type = 'lava'
  else if (rand > 0.7) type = 'crystal'

  rocks.push({
    x: randomRange(pad, width.value - pad),
    y: randomRange(pad + 60, height.value - pad),
    radius: type === 'crystal' ? 18 : randomRange(16, 28),
    type,
    life: type === 'lava' ? 3.0 : randomRange(2.0, 3.5),
    maxLife: 3.0,
    spawnTime: elapsed,
    collected: false,
    alpha: 0,
  })
}

function addFloatingText(x: number, y: number, text: string, color: string) {
  floatingTexts.push({ x, y, text, color, life: 1.0, vy: -60 })
}

// Keyboard play: the arrow keys move a target, space collects
const KEY_SPEED = 380
let target: { x: number; y: number } | null = null
const keys = useKeys(
  () => !gameStore.isPaused && !gameStore.isGameOver,
  () => target && collectAt(target),
)

onTap((pos) => {
  target = null
  collectAt(pos)
})

function collectAt(pos: { x: number; y: number }) {
  if (gameStore.isPaused || gameStore.isGameOver) return

  for (let i = rocks.length - 1; i >= 0; i--) {
    const rock = rocks[i]
    if (rock.collected) continue
    const d = distance(pos.x, pos.y, rock.x, rock.y)
    if (d < rock.radius + 15) {
      rock.collected = true
      if (rock.type === 'lava') {
        gameStore.addScore(-20)
        addFloatingText(rock.x, rock.y, '-20', '#ff5757')
        audio.playLava()
      } else if (rock.type === 'crystal') {
        gameStore.addScore(50)
        addFloatingText(rock.x, rock.y, '+50', '#a855f7')
        audio.playCrystal()
      } else {
        gameStore.addScore(10)
        addFloatingText(rock.x, rock.y, '+10', '#7dff6b')
        audio.playCollect()
      }
      return
    }
  }
}

const { start, pause, resume } = useGameLoop({
  onUpdate(dt) {
    if (gameStore.isPaused || gameStore.isGameOver) return

    elapsed += dt
    gameStore.updateTime(dt)

    const move = keys.direction()
    if (move.x || move.y) {
      target ??= { x: width.value / 2, y: height.value / 2 }
      target.x = clamp(target.x + move.x * KEY_SPEED * dt, 0, width.value)
      target.y = clamp(target.y + move.y * KEY_SPEED * dt, 0, height.value)
    }

    // Difficulty ramp
    difficultyTimer += dt
    if (difficultyTimer > 8) {
      difficultyTimer = 0
      spawnInterval = Math.max(0.4, spawnInterval - 0.1)
    }

    // Spawn
    spawnTimer += dt
    if (spawnTimer >= spawnInterval) {
      spawnTimer = 0
      spawnRock()
    }

    // Update rocks
    for (const rock of rocks) {
      if (rock.collected) {
        rock.alpha -= dt * 4
      } else {
        rock.life -= dt
        if (rock.life <= 0) {
          rock.alpha -= dt * 3
        } else {
          rock.alpha = Math.min(1, rock.alpha + dt * 5)
        }
      }
    }
    rocks = rocks.filter((r) => r.alpha > -0.5)

    // Update floating texts
    for (const ft of floatingTexts) {
      ft.y += ft.vy * dt
      ft.life -= dt
    }
    floatingTexts = floatingTexts.filter((ft) => ft.life > 0)
  },

  onRender() {
    if (!ctx.value) return
    clear()
    const c = ctx.value

    // Mars-like background
    const bg = c.createLinearGradient(0, 0, 0, height.value)
    bg.addColorStop(0, '#1a0a0a')
    bg.addColorStop(0.4, '#3d1a0a')
    bg.addColorStop(1, '#5c2a10')
    c.fillStyle = bg
    c.fillRect(0, 0, width.value, height.value)

    // Ground texture (simple dots)
    c.fillStyle = 'rgba(0,0,0,0.15)'
    for (let i = 0; i < 40; i++) {
      const gx = (i * 97.3) % width.value
      const gy = height.value * 0.5 + (i * 43.7) % (height.value * 0.5)
      c.beginPath()
      c.arc(gx, gy, randomRange(1, 3), 0, Math.PI * 2)
      c.fill()
    }

    // Draw rocks
    for (const rock of rocks) {
      const alpha = Math.max(0, Math.min(1, rock.alpha))
      if (alpha <= 0) continue

      c.save()
      c.globalAlpha = alpha

      if (rock.type === 'crystal') {
        // Purple sparkly crystal
        c.beginPath()
        const points = 6
        for (let i = 0; i <= points; i++) {
          const angle = (i / points) * Math.PI * 2 - Math.PI / 2
          const r = i % 2 === 0 ? rock.radius : rock.radius * 0.5
          const px = rock.x + Math.cos(angle) * r
          const py = rock.y + Math.sin(angle) * r
          if (i === 0) c.moveTo(px, py)
          else c.lineTo(px, py)
        }
        c.closePath()
        c.fillStyle = '#c084fc'
        c.fill()
        c.strokeStyle = '#a855f7'
        c.lineWidth = 2
        c.stroke()
        // Sparkle
        c.fillStyle = '#fff'
        c.beginPath()
        c.arc(rock.x - 4, rock.y - 4, 2, 0, Math.PI * 2)
        c.fill()
      } else if (rock.type === 'lava') {
        // Red glowing lava rock
        const glow = c.createRadialGradient(rock.x, rock.y, 0, rock.x, rock.y, rock.radius * 1.5)
        glow.addColorStop(0, 'rgba(255, 87, 87, 0.3)')
        glow.addColorStop(1, 'rgba(255, 87, 87, 0)')
        c.beginPath()
        c.arc(rock.x, rock.y, rock.radius * 1.5, 0, Math.PI * 2)
        c.fillStyle = glow
        c.fill()

        c.beginPath()
        c.arc(rock.x, rock.y, rock.radius, 0, Math.PI * 2)
        c.fillStyle = '#8b2020'
        c.fill()
        c.strokeStyle = '#ff5757'
        c.lineWidth = 2
        c.stroke()
        // Warning symbol
        c.fillStyle = '#ff5757'
        c.font = `${rock.radius}px sans-serif`
        c.textAlign = 'center'
        c.textBaseline = 'middle'
        c.fillText('!', rock.x, rock.y)
      } else {
        // Normal gray/brown rock
        c.beginPath()
        c.arc(rock.x, rock.y, rock.radius, 0, Math.PI * 2)
        c.fillStyle = '#8b7355'
        c.fill()
        c.strokeStyle = '#6b5335'
        c.lineWidth = 2
        c.stroke()
        // Texture dot
        c.beginPath()
        c.arc(rock.x + 3, rock.y - 3, rock.radius * 0.25, 0, Math.PI * 2)
        c.fillStyle = 'rgba(0,0,0,0.2)'
        c.fill()
      }

      c.restore()
    }

    if (target) {
      c.strokeStyle = '#fff'
      c.lineWidth = 3
      c.beginPath()
      c.arc(target.x, target.y, 24, 0, Math.PI * 2)
      c.moveTo(target.x - 8, target.y)
      c.lineTo(target.x + 8, target.y)
      c.moveTo(target.x, target.y - 8)
      c.lineTo(target.x, target.y + 8)
      c.stroke()
    }

    // Draw floating texts
    for (const ft of floatingTexts) {
      c.save()
      c.globalAlpha = ft.life
      c.font = `bold 20px "Fredoka Variable", sans-serif`
      c.textAlign = 'center'
      c.fillStyle = ft.color
      c.fillText(ft.text, ft.x, ft.y)
      c.restore()
    }
  },
})

watch(
  () => gameStore.isPaused,
  (paused) => {
    if (paused) pause()
    else resume()
  },
)

onMounted(() => {
  start()
})
</script>

<template>
  <canvas ref="canvasRef" class="rock-collector-canvas" />
</template>

<style scoped>
.rock-collector-canvas {
  width: 100%;
  height: 100%;
  cursor: pointer;
}
</style>
