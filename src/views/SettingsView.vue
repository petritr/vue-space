<script setup lang="ts">
import { ref } from 'vue'
import { useSettingsStore } from '@/stores/settingsStore'
import { usePlayerStore } from '@/stores/playerStore'
import { useProgressStore } from '@/stores/progressStore'
import { useLeaderboardStore } from '@/stores/leaderboardStore'
import { useI18n } from '@/i18n'
import GameButton from '@/components/ui/GameButton.vue'
import AppIcon from '@/components/ui/AppIcon.vue'
import Modal from '@/components/ui/Modal.vue'

const settingsStore = useSettingsStore()
const playerStore = usePlayerStore()
const progressStore = useProgressStore()
const leaderboardStore = useLeaderboardStore()
const { t } = useI18n()

const showResetConfirm = ref(false)

function resetAllProgress() {
  playerStore.resetProgress()
  progressStore.resetProgress()
  leaderboardStore.clearEntries()
  showResetConfirm.value = false
}
</script>

<template>
  <div class="settings-view page">
    <h1>{{ t('settingsTitle') }}</h1>

    <section class="settings-section panel">
      <h2 class="section-title">{{ t('language') }}</h2>
      <div class="language-switcher">
        <button
          class="lang-btn toy"
          :aria-pressed="settingsStore.locale === 'en'"
          @click="settingsStore.setLocale('en')"
        >
          English
        </button>
        <button
          class="lang-btn toy"
          :aria-pressed="settingsStore.locale === 'de'"
          @click="settingsStore.setLocale('de')"
        >
          Deutsch
        </button>
      </div>
    </section>

    <section class="settings-section panel">
      <h2 class="section-title">{{ t('audio') }}</h2>

      <div class="setting-row">
        <span class="setting-label">{{ t('musicVolume') }}</span>
        <input
          type="range"
          min="0"
          max="1"
          step="0.1"
          :value="settingsStore.musicVolume"
          :aria-label="t('musicVolume')"
          @input="settingsStore.setMusicVolume(Number(($event.target as HTMLInputElement).value))"
          class="slider"
        />
        <button class="mute-btn toy toy--round" @click="settingsStore.toggleMusicMute()" :aria-label="t('musicVolume')" :aria-pressed="!settingsStore.isMusicMuted">
          <AppIcon :name="settingsStore.isMusicMuted ? 'muted' : 'sound'" />
        </button>
      </div>

      <div class="setting-row">
        <span class="setting-label">{{ t('soundEffects') }}</span>
        <input
          type="range"
          min="0"
          max="1"
          step="0.1"
          :value="settingsStore.sfxVolume"
          :aria-label="t('soundEffects')"
          @input="settingsStore.setSfxVolume(Number(($event.target as HTMLInputElement).value))"
          class="slider"
        />
        <button class="mute-btn toy toy--round" @click="settingsStore.toggleSfxMute()" :aria-label="t('soundEffects')" :aria-pressed="!settingsStore.isSfxMuted">
          <AppIcon :name="settingsStore.isSfxMuted ? 'muted' : 'sound'" />
        </button>
      </div>
    </section>

    <section class="settings-section panel">
      <h2 class="section-title">{{ t('accessibility') }}</h2>

      <label class="toggle-row">
        <span>{{ t('colorBlindMode') }}</span>
        <input type="checkbox" v-model="settingsStore.colorBlindMode" class="toggle" />
      </label>

      <label class="toggle-row">
        <span>{{ t('largeText') }}</span>
        <input type="checkbox" v-model="settingsStore.largeTextMode" class="toggle" />
      </label>
    </section>

    <section class="settings-section panel">
      <h2 class="section-title">{{ t('progress') }}</h2>
      <GameButton size="sm" variant="danger" @click="showResetConfirm = true">
        {{ t('resetAllProgress') }}
      </GameButton>
    </section>

    <Modal v-if="showResetConfirm" :title="t('resetConfirmTitle')" @close="showResetConfirm = false">
      <p>{{ t('resetConfirmText') }}</p>
      <div class="modal-actions">
        <GameButton variant="danger" @click="resetAllProgress">{{ t('yesReset') }}</GameButton>
        <GameButton variant="secondary" @click="showResetConfirm = false">{{ t('cancel') }}</GameButton>
      </div>
    </Modal>
  </div>
</template>

<style scoped>
.settings-view h1 {
  margin-bottom: var(--space-md);
}

.settings-section {
  padding: var(--space-md);
  margin-bottom: var(--space-md);
}

.section-title {
  font-size: var(--font-size-lg);
  margin-bottom: 12px;
}

.language-switcher {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-sm);
}

.lang-btn {
  min-height: 50px;
  font-size: var(--font-size-base);
}

.lang-btn[aria-pressed='false'] {
  --face: var(--color-secondary);
}

.setting-row {
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  gap: 2px var(--space-md);
}

.setting-row + .setting-row {
  margin-top: 12px;
}

.setting-label {
  grid-column: 1 / -1;
}

.slider {
  width: 100%;
  height: 18px;
  -webkit-appearance: none;
  appearance: none;
  background: var(--color-bg-well);
  border: var(--outline);
  border-radius: var(--border-radius-full);
}

.slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 34px;
  height: 34px;
  border: var(--outline);
  border-radius: 50%;
  background: var(--color-gold);
  cursor: pointer;
}

.slider::-moz-range-thumb {
  width: 28px;
  height: 28px;
  border: var(--outline);
  border-radius: 50%;
  background: var(--color-gold);
  cursor: pointer;
}

/* Sound on is the normal state, so only muted stands out */
.mute-btn[aria-pressed='true'] {
  --face: var(--color-secondary);
  color: #fff;
}

.mute-btn[aria-pressed='false'] {
  --face: var(--color-danger);
  color: var(--color-ink);
}

.toggle-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 48px;
  cursor: pointer;
}

.toggle {
  width: 64px;
  height: 36px;
  flex-shrink: 0;
  position: relative;
  -webkit-appearance: none;
  appearance: none;
  border: var(--outline);
  border-radius: var(--border-radius-full);
  background: var(--color-bg-well);
  cursor: pointer;
  transition: background var(--transition-fast);
}

.toggle::before {
  content: '';
  position: absolute;
  top: 3px;
  left: 3px;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: #fff;
  transition: transform var(--transition-fast);
}

.toggle:checked {
  background: var(--color-success);
}

.toggle:checked::before {
  transform: translateX(28px);
}

.slider:focus-visible,
.toggle:focus-visible {
  outline: 3px solid #fff;
  outline-offset: 3px;
}

.modal-actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-sm);
  margin-top: var(--space-md);
}
</style>
