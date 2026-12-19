import { ref, readonly, onMounted, onUnmounted, type Ref } from 'vue'

export interface Pointer {
  x: number
  y: number
  isDown: boolean
}

export function useInput(elementRef: Ref<HTMLElement | null>) {
  const pointer = ref<Pointer>({ x: 0, y: 0, isDown: false })
  const tapCallbacks: Array<(pos: { x: number; y: number }) => void> = []

  function getPosition(e: MouseEvent | Touch): { x: number; y: number } {
    const el = elementRef.value
    if (!el) return { x: 0, y: 0 }
    const rect = el.getBoundingClientRect()
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    }
  }

  function onMouseDown(e: MouseEvent) {
    const pos = getPosition(e)
    pointer.value = { ...pos, isDown: true }
  }

  function onMouseMove(e: MouseEvent) {
    const pos = getPosition(e)
    pointer.value = { ...pos, isDown: pointer.value.isDown }
  }

  function onMouseUp(e: MouseEvent) {
    const pos = getPosition(e)
    pointer.value = { ...pos, isDown: false }
    tapCallbacks.forEach((cb) => cb(pos))
  }

  function onTouchStart(e: TouchEvent) {
    e.preventDefault()
    const touch = e.touches[0]
    if (touch) {
      const pos = getPosition(touch)
      pointer.value = { ...pos, isDown: true }
    }
  }

  function onTouchMove(e: TouchEvent) {
    e.preventDefault()
    const touch = e.touches[0]
    if (touch) {
      const pos = getPosition(touch)
      pointer.value = { ...pos, isDown: true }
    }
  }

  function onTouchEnd(e: TouchEvent) {
    e.preventDefault()
    pointer.value = { ...pointer.value, isDown: false }
    const touch = e.changedTouches[0]
    if (touch) {
      const pos = getPosition(touch)
      tapCallbacks.forEach((cb) => cb(pos))
    }
  }

  function onTap(callback: (pos: { x: number; y: number }) => void) {
    tapCallbacks.push(callback)
  }

  onMounted(() => {
    const el = elementRef.value
    if (!el) return

    el.addEventListener('mousedown', onMouseDown)
    el.addEventListener('mousemove', onMouseMove)
    el.addEventListener('mouseup', onMouseUp)
    el.addEventListener('touchstart', onTouchStart, { passive: false })
    el.addEventListener('touchmove', onTouchMove, { passive: false })
    el.addEventListener('touchend', onTouchEnd, { passive: false })
  })

  onUnmounted(() => {
    const el = elementRef.value
    if (!el) return

    el.removeEventListener('mousedown', onMouseDown)
    el.removeEventListener('mousemove', onMouseMove)
    el.removeEventListener('mouseup', onMouseUp)
    el.removeEventListener('touchstart', onTouchStart)
    el.removeEventListener('touchmove', onTouchMove)
    el.removeEventListener('touchend', onTouchEnd)
  })

  return {
    pointer: readonly(pointer),
    onTap,
  }
}
