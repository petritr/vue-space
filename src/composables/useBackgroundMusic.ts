import { watch, onMounted, onUnmounted } from 'vue'
import { useAudio } from '@/composables/useAudio'
import { useSettingsStore } from '@/stores/settingsStore'

/** Plays music while the app is visible. Browsers only allow it after a first tap or key press. */
export function useBackgroundMusic() {
  const audio = useAudio()
  const settingsStore = useSettingsStore()
  let hasInteracted = false

  function update() {
    if (hasInteracted && !document.hidden && !settingsStore.isMusicMuted) {
      if (!audio.isMusicPlaying.value) audio.playMusic()
    } else {
      audio.stopMusic()
    }
  }

  function onFirstInteraction() {
    removeInteractionListeners()
    hasInteracted = true
    update()
  }

  function removeInteractionListeners() {
    window.removeEventListener('click', onFirstInteraction, true)
    window.removeEventListener('touchend', onFirstInteraction, true)
    window.removeEventListener('keydown', onFirstInteraction, true)
  }

  watch(() => settingsStore.isMusicMuted, update)

  onMounted(() => {
    window.addEventListener('click', onFirstInteraction, true)
    window.addEventListener('touchend', onFirstInteraction, true)
    window.addEventListener('keydown', onFirstInteraction, true)
    document.addEventListener('visibilitychange', update)
  })

  onUnmounted(() => {
    removeInteractionListeners()
    document.removeEventListener('visibilitychange', update)
  })
}
