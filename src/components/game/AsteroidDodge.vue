<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import { useCanvas } from '@/composables/useCanvas'
import { useGameLoop } from '@/composables/useGameLoop'
import { useInput } from '@/composables/useInput'
import { useKeys } from '@/composables/useKeys'
import { useGameStore } from '@/stores/gameStore'
import { usePlayerStore } from '@/stores/playerStore'
import { useAudio } from '@/composables/useAudio'
import { randomRange, clamp } from '@/utils/math'
import { ROCKET_ID } from '@/data/ships'
import { rocketImageUrl } from '@/utils/rocketArt'
import { checkAABB } from '@/utils/collision'
import type { CanvasEntity } from '@/types/canvas'

const canvasRef = ref<HTMLCanvasElement | null>(null)
const { ctx, width, height, clear } = useCanvas(canvasRef)
const { pointer } = useInput(canvasRef)
const gameStore = useGameStore()
const playerStore = usePlayerStore()
const keys = useKeys(() => !gameStore.isPaused && !gameStore.isGameOver)
const audio = useAudio()

interface Asteroid extends CanvasEntity {
  rotation: number
  rotationSpeed: number
  size: number
}

const SHIP_WIDTH = 40
const SHIP_HEIGHT = 30
const KEY_SPEED = 400
const ROCKET_SIZE = 60

const rocketImage = new Image()
rocketImage.src = rocketImageUrl({
  color: playerStore.rocketColor,
  pilot: playerStore.pilotEmoji,
  pilotRotation: -90,
})

const ship = { x: 80, y: 0, targetY: 0 }
let asteroids: Asteroid[] = []
let particles: Array<{ x: number; y: number; vx: number; vy: number; life: number; color: string }> = []
let spawnTimer = 0
let difficultyTimer = 0
let spawnInterval = 1.2
let asteroidSpeed = 150
let shakeAmount = 0
let distanceTraveled = 0

function spawnAsteroid() {
  const size = randomRange(15, 40)
  asteroids.push({
    x: width.value + size,
    y: randomRange(size, height.value - size),
    vx: -(asteroidSpeed + randomRange(0, 80)),
    vy: randomRange(-30, 30),
    width: size * 2,
    height: size * 2,
    active: true,
    rotation: Math.random() * Math.PI * 2,
    rotationSpeed: randomRange(-3, 3),
    size,
  })
}

function spawnHitParticles(x: number, y: number) {
  for (let i = 0; i < 12; i++) {
    particles.push({
      x,
      y,
      vx: randomRange(-200, 200),
      vy: randomRange(-200, 200),
      life: randomRange(0.3, 0.7),
      color: ['#ff5757', '#ff9d3d', '#ffdd44'][Math.floor(Math.random() * 3)],
    })
  }
}

const { start, pause, resume } = useGameLoop({
  onUpdate(dt) {
    if (gameStore.isPaused || gameStore.isGameOver) return

    gameStore.updateTime(dt)
    difficultyTimer += dt

    // Ramp difficulty
    if (difficultyTimer > 5) {
      difficultyTimer = 0
      spawnInterval = Math.max(0.3, spawnInterval - 0.08)
      asteroidSpeed = Math.min(400, asteroidSpeed + 15)
    }

    ship.targetY = clamp(ship.targetY + keys.direction().y * KEY_SPEED * dt, 0, height.value)
    ship.y += (ship.targetY - ship.y) * 8 * dt
    ship.y = clamp(ship.y, SHIP_HEIGHT / 2, height.value - SHIP_HEIGHT / 2)

    // Score
    distanceTraveled += dt * 100
    gameStore.score = Math.floor(distanceTraveled)

    // Spawn asteroids
    spawnTimer += dt
    if (spawnTimer >= spawnInterval) {
      spawnTimer = 0
      spawnAsteroid()
    }

    // Update asteroids
    for (const a of asteroids) {
      a.x += a.vx * dt
      a.y += a.vy * dt
      a.rotation += a.rotationSpeed * dt

      if (a.x < -a.size * 2) {
        a.active = false
      }

      // Collision with ship
      if (
        a.active &&
        checkAABB(
          { x: ship.x - SHIP_WIDTH / 2 + 5, y: ship.y - SHIP_HEIGHT / 2 + 5, width: SHIP_WIDTH - 10, height: SHIP_HEIGHT - 10 },
          { x: a.x - a.size * 0.7, y: a.y - a.size * 0.7, width: a.size * 1.4, height: a.size * 1.4 },
        )
      ) {
        a.active = false
        spawnHitParticles(ship.x, ship.y)
        shakeAmount = 8
        audio.playHit()
        gameStore.loseLife()
      }
    }

    asteroids = asteroids.filter((a) => a.active || a.x > -100)

    // Update particles
    for (const p of particles) {
      p.x += p.vx * dt
      p.y += p.vy * dt
      p.life -= dt
    }
    particles = particles.filter((p) => p.life > 0)

    // Decay shake
    shakeAmount *= 0.9
    if (shakeAmount < 0.5) shakeAmount = 0
  },

  onRender() {
    if (!ctx.value) return
    clear()
    const c = ctx.value

    c.save()
    if (shakeAmount > 0) {
      c.translate(randomRange(-shakeAmount, shakeAmount), randomRange(-shakeAmount, shakeAmount))
    }

    // Background gradient (space)
    const bg = c.createLinearGradient(0, 0, width.value, 0)
    bg.addColorStop(0, '#0d0b2e')
    bg.addColorStop(1, '#1d0f4a')
    c.fillStyle = bg
    c.fillRect(0, 0, width.value, height.value)

    // Stars background
    for (let i = 0; i < 50; i++) {
      const sx = ((i * 137.5 + distanceTraveled * 0.2) % (width.value + 20)) - 10
      const sy = (i * 97.3) % height.value
      c.beginPath()
      c.arc(sx, sy, 1, 0, Math.PI * 2)
      c.fillStyle = `rgba(255,255,255,${0.2 + (i % 5) * 0.15})`
      c.fill()
    }

    // Draw asteroids
    for (const a of asteroids) {
      if (!a.active) continue
      c.save()
      c.translate(a.x, a.y)
      c.rotate(a.rotation)
      c.beginPath()
      // Rough asteroid shape
      const points = 7
      for (let i = 0; i <= points; i++) {
        const angle = (i / points) * Math.PI * 2
        const r = a.size * (0.7 + 0.3 * Math.sin(i * 2.5))
        const px = Math.cos(angle) * r
        const py = Math.sin(angle) * r
        if (i === 0) c.moveTo(px, py)
        else c.lineTo(px, py)
      }
      c.closePath()
      c.fillStyle = '#8b7355'
      c.fill()
      c.strokeStyle = '#6b5335'
      c.lineWidth = 2
      c.stroke()
      c.restore()
    }

    // Draw ship
    c.save()
    c.translate(ship.x, ship.y)
    const isRocket = playerStore.selectedShipId === ROCKET_ID
    // Engine flame
    const flameStart = isRocket ? -ROCKET_SIZE * 0.38 : -SHIP_WIDTH / 3
    const flameEnd = isRocket ? -ROCKET_SIZE * 0.55 : -SHIP_WIDTH / 2
    const flameSize = 5 + Math.random() * 8
    c.beginPath()
    c.moveTo(flameStart, -6)
    c.lineTo(flameEnd - flameSize, 0)
    c.lineTo(flameStart, 6)
    c.fillStyle = '#ffaa00'
    c.fill()
    // Ship body: the one chosen on the ship page
    if (isRocket) {
      c.rotate(Math.PI / 2)
      if (rocketImage.complete && rocketImage.naturalWidth > 0) {
        c.drawImage(rocketImage, -ROCKET_SIZE / 2, -ROCKET_SIZE / 2, ROCKET_SIZE, ROCKET_SIZE)
      }
    } else {
      const { emoji, rotation = 0, mirrored } = playerStore.selectedShip
      c.rotate(rotation)
      if (mirrored) c.scale(-1, 1)
      c.font = `${SHIP_WIDTH}px sans-serif`
      c.textAlign = 'center'
      c.textBaseline = 'middle'
      c.fillStyle = '#fff'
      c.fillText(emoji, 0, 0)
    }
    c.restore()

    // Draw particles
    for (const p of particles) {
      const alpha = p.life / 0.7
      c.beginPath()
      c.arc(p.x, p.y, 3 * alpha, 0, Math.PI * 2)
      c.fillStyle = p.color + Math.floor(alpha * 255).toString(16).padStart(2, '0')
      c.fill()
    }

    c.restore()
  },
})

watch(
  () => gameStore.isPaused,
  (paused) => {
    if (paused) pause()
    else resume()
  },
)

// Follow the finger, or the mouse without holding its button
watch(pointer, (p) => {
  ship.targetY = p.y
})

onMounted(() => {
  ship.y = height.value / 2
  ship.targetY = height.value / 2
  start()
})
</script>

<template>
  <canvas ref="canvasRef" class="asteroid-dodge-canvas" />
</template>

<style scoped>
.asteroid-dodge-canvas {
  width: 100%;
  height: 100%;
}
</style>
