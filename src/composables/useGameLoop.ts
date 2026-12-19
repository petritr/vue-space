import { ref, readonly, onUnmounted } from 'vue'

export interface GameLoopOptions {
  onUpdate: (deltaTime: number) => void
  onRender: () => void
}

export function useGameLoop(options: GameLoopOptions) {
  let animFrameId: number | null = null
  let lastTimestamp = 0
  const isRunning = ref(false)
  const fps = ref(0)

  function loop(timestamp: number) {
    if (!isRunning.value) return

    const rawDelta = (timestamp - lastTimestamp) / 1000
    const deltaTime = Math.min(rawDelta, 0.05)
    lastTimestamp = timestamp

    if (rawDelta > 0) {
      fps.value = Math.round(1 / rawDelta)
    }

    options.onUpdate(deltaTime)
    options.onRender()

    animFrameId = requestAnimationFrame(loop)
  }

  function start() {
    if (isRunning.value) return
    isRunning.value = true
    lastTimestamp = performance.now()
    animFrameId = requestAnimationFrame(loop)
  }

  function stop() {
    isRunning.value = false
    if (animFrameId !== null) {
      cancelAnimationFrame(animFrameId)
      animFrameId = null
    }
  }

  function pause() {
    stop()
  }

  function resume() {
    start()
  }

  onUnmounted(stop)

  return {
    start,
    stop,
    pause,
    resume,
    isRunning: readonly(isRunning),
    fps: readonly(fps),
  }
}
