import { onMounted, onUnmounted } from 'vue'

const GAME_KEYS = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd', ' ']

/** Arrow keys or WASD for moving, space for an action. */
export function useKeys(isActive: () => boolean, onAction?: () => void) {
  const pressed = new Set<string>()

  function keyName(e: KeyboardEvent) {
    return e.key.length === 1 ? e.key.toLowerCase() : e.key
  }

  function onKeydown(e: KeyboardEvent) {
    const key = keyName(e)
    if (!isActive() || !GAME_KEYS.includes(key) || e.ctrlKey || e.metaKey || e.altKey) return
    // Space must still press a focused button
    if (key === ' ' && e.target instanceof HTMLButtonElement) return
    e.preventDefault()
    pressed.add(key)
    if (key === ' ' && !e.repeat) onAction?.()
  }

  function onKeyup(e: KeyboardEvent) {
    pressed.delete(keyName(e))
  }

  function clear() {
    pressed.clear()
  }

  function axis(negative: string[], positive: string[]) {
    return Number(positive.some((k) => pressed.has(k))) - Number(negative.some((k) => pressed.has(k)))
  }

  function direction() {
    return {
      x: axis(['ArrowLeft', 'a'], ['ArrowRight', 'd']),
      y: axis(['ArrowUp', 'w'], ['ArrowDown', 's']),
    }
  }

  onMounted(() => {
    window.addEventListener('keydown', onKeydown)
    window.addEventListener('keyup', onKeyup)
    window.addEventListener('blur', clear)
  })

  onUnmounted(() => {
    window.removeEventListener('keydown', onKeydown)
    window.removeEventListener('keyup', onKeyup)
    window.removeEventListener('blur', clear)
  })

  return { direction }
}
