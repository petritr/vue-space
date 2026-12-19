import { ref, readonly, onMounted, onUnmounted, type Ref } from 'vue'

export function useCanvas(canvasRef: Ref<HTMLCanvasElement | null>) {
  const ctx = ref<CanvasRenderingContext2D | null>(null)
  const width = ref(0)
  const height = ref(0)
  const dpr = ref(1)

  let resizeObserver: ResizeObserver | null = null

  function updateSize() {
    const canvas = canvasRef.value
    if (!canvas) return

    const parent = canvas.parentElement
    if (!parent) return

    const rect = parent.getBoundingClientRect()
    dpr.value = window.devicePixelRatio || 1

    width.value = rect.width
    height.value = rect.height

    canvas.width = rect.width * dpr.value
    canvas.height = rect.height * dpr.value
    canvas.style.width = `${rect.width}px`
    canvas.style.height = `${rect.height}px`

    const context = canvas.getContext('2d')
    if (context) {
      context.scale(dpr.value, dpr.value)
      ctx.value = context
    }
  }

  function clear() {
    if (ctx.value) {
      ctx.value.save()
      ctx.value.setTransform(1, 0, 0, 1, 0, 0)
      ctx.value.clearRect(0, 0, (canvasRef.value?.width ?? 0), (canvasRef.value?.height ?? 0))
      ctx.value.restore()
    }
  }

  onMounted(() => {
    updateSize()

    const parent = canvasRef.value?.parentElement
    if (parent) {
      resizeObserver = new ResizeObserver(() => {
        updateSize()
      })
      resizeObserver.observe(parent)
    }
  })

  onUnmounted(() => {
    resizeObserver?.disconnect()
    resizeObserver = null
  })

  return {
    ctx,
    width: readonly(width),
    height: readonly(height),
    dpr: readonly(dpr),
    clear,
    updateSize,
  }
}
