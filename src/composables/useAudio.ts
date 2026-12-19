import { ref, watch, onUnmounted } from 'vue'
import { useSettingsStore } from '@/stores/settingsStore'

let audioContext: AudioContext | null = null

function getAudioContext(): AudioContext {
  if (!audioContext || audioContext.state === 'closed') {
    audioContext = new AudioContext()
  }
  if (audioContext.state === 'suspended') {
    audioContext.resume()
  }
  return audioContext
}

export function useAudio() {
  const settingsStore = useSettingsStore()
  const isMusicPlaying = ref(false)

  // --- Procedural Sound Effects (no files needed) ---

  function playTone(frequency: number, duration: number, type: OscillatorType = 'sine', volume = 1) {
    if (settingsStore.isSfxMuted) return
    const ctx = getAudioContext()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = type
    osc.frequency.setValueAtTime(frequency, ctx.currentTime)
    gain.gain.setValueAtTime(volume * settingsStore.sfxVolume * 0.3, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(ctx.currentTime)
    osc.stop(ctx.currentTime + duration)
  }

  function playNoise(duration: number, volume = 0.3) {
    if (settingsStore.isSfxMuted) return
    const ctx = getAudioContext()
    const bufferSize = ctx.sampleRate * duration
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
    const data = buffer.getChannelData(0)
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * volume
    }
    const source = ctx.createBufferSource()
    source.buffer = buffer
    const gain = ctx.createGain()
    gain.gain.setValueAtTime(volume * settingsStore.sfxVolume, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration)
    source.connect(gain)
    gain.connect(ctx.destination)
    source.start()
  }

  /** Button click / tap */
  function playClick() {
    playTone(800, 0.08, 'sine', 0.5)
    setTimeout(() => playTone(1000, 0.05, 'sine', 0.3), 30)
  }

  /** Collect item (rock, star) */
  function playCollect() {
    playTone(523, 0.1, 'sine', 0.6)
    setTimeout(() => playTone(659, 0.1, 'sine', 0.5), 60)
    setTimeout(() => playTone(784, 0.15, 'sine', 0.4), 120)
  }

  /** Collect rare crystal */
  function playCrystal() {
    playTone(880, 0.1, 'sine', 0.6)
    setTimeout(() => playTone(1109, 0.1, 'sine', 0.5), 80)
    setTimeout(() => playTone(1319, 0.15, 'sine', 0.5), 160)
    setTimeout(() => playTone(1760, 0.2, 'sine', 0.4), 240)
  }

  /** Correct answer / success */
  function playSuccess() {
    playTone(523, 0.12, 'sine', 0.5)
    setTimeout(() => playTone(659, 0.12, 'sine', 0.5), 100)
    setTimeout(() => playTone(784, 0.12, 'sine', 0.5), 200)
    setTimeout(() => playTone(1047, 0.25, 'sine', 0.6), 300)
  }

  /** Wrong answer / fail */
  function playFail() {
    playTone(300, 0.15, 'square', 0.4)
    setTimeout(() => playTone(250, 0.2, 'square', 0.3), 150)
  }

  /** Hit / damage */
  function playHit() {
    playNoise(0.15, 0.5)
    playTone(150, 0.2, 'sawtooth', 0.4)
  }

  /** Lava rock penalty */
  function playLava() {
    playTone(200, 0.1, 'sawtooth', 0.5)
    setTimeout(() => playTone(150, 0.15, 'sawtooth', 0.4), 80)
  }

  /** Badge unlock fanfare */
  function playFanfare() {
    const notes = [523, 659, 784, 1047, 784, 1047]
    notes.forEach((freq, i) => {
      setTimeout(() => playTone(freq, 0.18, 'sine', 0.5), i * 120)
    })
  }

  /** Star earned */
  function playStar() {
    playTone(1047, 0.1, 'sine', 0.4)
    setTimeout(() => playTone(1319, 0.15, 'sine', 0.5), 100)
  }

  /** Countdown beep (3, 2, 1) */
  function playBeep() {
    playTone(600, 0.1, 'sine', 0.4)
  }

  /** Go! sound after countdown */
  function playGo() {
    playTone(800, 0.08, 'sine', 0.5)
    setTimeout(() => playTone(1200, 0.15, 'sine', 0.6), 80)
  }

  /** Whoosh / navigation transition */
  function playWhoosh() {
    if (settingsStore.isSfxMuted) return
    const ctx = getAudioContext()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'sine'
    osc.frequency.setValueAtTime(300, ctx.currentTime)
    osc.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.15)
    gain.gain.setValueAtTime(0.15 * settingsStore.sfxVolume, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start()
    osc.stop(ctx.currentTime + 0.2)
  }

  // --- Text-to-Speech for kids ---

  let speechTimeout: ReturnType<typeof setTimeout> | null = null

  function cancelPendingSpeech() {
    if (speechTimeout !== null) {
      clearTimeout(speechTimeout)
      speechTimeout = null
    }
  }

  /** Speak after a short delay. A later speak or stop call cancels it. */
  function speakLater(text: string, delayMs: number) {
    cancelPendingSpeech()
    speechTimeout = setTimeout(() => speak(text), delayMs)
  }

  function speak(text: string) {
    cancelPendingSpeech()
    if (settingsStore.isSfxMuted) return
    if (!('speechSynthesis' in window)) return

    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.rate = 0.85
    utterance.pitch = 1.1
    utterance.volume = settingsStore.sfxVolume

    const langPrefix = settingsStore.locale === 'de' ? 'de' : 'en'
    utterance.lang = langPrefix

    const voices = window.speechSynthesis.getVoices()
    const preferred = voices.find(
      (v) =>
        v.lang.startsWith(langPrefix) &&
        (v.name.includes('Google') || v.name.includes('Samantha') || v.name.includes('Anna') || v.name.includes('Karen')),
    )
    if (preferred) {
      utterance.voice = preferred
    } else {
      const match = voices.find((v) => v.lang.startsWith(langPrefix))
      if (match) utterance.voice = match
    }

    window.speechSynthesis.speak(utterance)
  }

  function stopSpeaking() {
    cancelPendingSpeech()
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel()
    }
  }

  // --- Music (soft procedural pad, no files needed) ---

  const MUSIC_NOTES = [220, 277.18, 329.63, 493.88]
  const MUSIC_LEVEL = 0.12

  let musicNodes: OscillatorNode[] = []
  let musicGain: GainNode | null = null

  function playMusic() {
    stopMusic()
    if (settingsStore.isMusicMuted) return

    const ctx = getAudioContext()
    const master = ctx.createGain()
    master.gain.setValueAtTime(MUSIC_LEVEL * settingsStore.musicVolume, ctx.currentTime)
    master.connect(ctx.destination)
    musicGain = master

    MUSIC_NOTES.forEach((frequency, i) => {
      const note = ctx.createOscillator()
      const noteGain = ctx.createGain()
      note.frequency.value = frequency
      noteGain.gain.value = 0.15

      // Each note slowly swells at its own pace, so the chord keeps changing
      const swell = ctx.createOscillator()
      const swellDepth = ctx.createGain()
      swell.frequency.value = 0.05 + i * 0.023
      swellDepth.gain.value = 0.1
      swell.connect(swellDepth)
      swellDepth.connect(noteGain.gain)

      note.connect(noteGain)
      noteGain.connect(master)
      note.start()
      swell.start()
      musicNodes.push(note, swell)
    })
    isMusicPlaying.value = true
  }

  function stopMusic() {
    musicNodes.forEach((node) => node.stop())
    musicNodes = []
    musicGain?.disconnect()
    musicGain = null
    isMusicPlaying.value = false
  }

  function setMusicVolume(vol: number) {
    if (musicGain) {
      musicGain.gain.setValueAtTime(MUSIC_LEVEL * vol, getAudioContext().currentTime)
    }
  }

  watch(
    () => settingsStore.musicVolume,
    (vol) => {
      if (!settingsStore.isMusicMuted) setMusicVolume(vol)
    },
  )

  watch(
    () => settingsStore.isMusicMuted,
    (muted) => {
      if (muted) stopMusic()
    },
  )

  onUnmounted(() => {
    // Speech is shared by the whole page, so only the component that speaks stops it.
    stopMusic()
    cancelPendingSpeech()
  })

  return {
    // Procedural SFX
    playClick,
    playCollect,
    playCrystal,
    playSuccess,
    playFail,
    playHit,
    playLava,
    playFanfare,
    playStar,
    playBeep,
    playGo,
    playWhoosh,
    // Speech
    speak,
    speakLater,
    stopSpeaking,
    // Music
    playMusic,
    stopMusic,
    setMusicVolume,
    isMusicPlaying,
  }
}
