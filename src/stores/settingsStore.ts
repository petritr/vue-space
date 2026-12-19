import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useSettingsStore = defineStore(
  'settings',
  () => {
    const locale = ref<'en' | 'de'>('en')
    const musicVolume = ref(0.5)
    const sfxVolume = ref(0.7)
    const isMusicMuted = ref(false)
    const isSfxMuted = ref(false)
    const colorBlindMode = ref(false)
    const largeTextMode = ref(false)

    function setLocale(lang: 'en' | 'de') {
      locale.value = lang
    }

    function setMusicVolume(vol: number) {
      musicVolume.value = Math.max(0, Math.min(1, vol))
    }

    function setSfxVolume(vol: number) {
      sfxVolume.value = Math.max(0, Math.min(1, vol))
    }

    function toggleMusicMute() {
      isMusicMuted.value = !isMusicMuted.value
    }

    function toggleSfxMute() {
      isSfxMuted.value = !isSfxMuted.value
    }

    function resetSettings() {
      locale.value = 'en'
      musicVolume.value = 0.5
      sfxVolume.value = 0.7
      isMusicMuted.value = false
      isSfxMuted.value = false
      colorBlindMode.value = false
      largeTextMode.value = false
    }

    return {
      locale,
      musicVolume,
      sfxVolume,
      isMusicMuted,
      isSfxMuted,
      colorBlindMode,
      largeTextMode,
      setLocale,
      setMusicVolume,
      setSfxVolume,
      toggleMusicMute,
      toggleSfxMute,
      resetSettings,
    }
  },
  {
    persist: {
      key: 'space-explorer-settings',
    },
  },
)
