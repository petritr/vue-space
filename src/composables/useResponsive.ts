import { ref, readonly, onMounted, onUnmounted } from 'vue'

export function useResponsive() {
  const isMobile = ref(true)
  const isTablet = ref(false)
  const isDesktop = ref(false)
  const gameScale = ref(1)
  const touchTargetSize = ref(56)

  let mqTablet: MediaQueryList | null = null
  let mqDesktop: MediaQueryList | null = null

  function update() {
    const tablet = mqTablet?.matches ?? false
    const desktop = mqDesktop?.matches ?? false

    isDesktop.value = desktop
    isTablet.value = tablet && !desktop
    isMobile.value = !tablet

    if (desktop) {
      gameScale.value = 1.2
      touchTargetSize.value = 44
    } else if (tablet) {
      gameScale.value = 1.0
      touchTargetSize.value = 48
    } else {
      gameScale.value = 0.8
      touchTargetSize.value = 56
    }
  }

  onMounted(() => {
    mqTablet = window.matchMedia('(min-width: 768px)')
    mqDesktop = window.matchMedia('(min-width: 1024px)')

    mqTablet.addEventListener('change', update)
    mqDesktop.addEventListener('change', update)
    update()
  })

  onUnmounted(() => {
    mqTablet?.removeEventListener('change', update)
    mqDesktop?.removeEventListener('change', update)
  })

  return {
    isMobile: readonly(isMobile),
    isTablet: readonly(isTablet),
    isDesktop: readonly(isDesktop),
    gameScale: readonly(gameScale),
    touchTargetSize: readonly(touchTargetSize),
  }
}
