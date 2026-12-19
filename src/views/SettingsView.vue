<script setup lang="ts">
import { ref } from 'vue'
import { useSettingsStore } from '@/stores/settingsStore'
import { usePlayerStore } from '@/stores/playerStore'
import { useProgressStore } from '@/stores/progressStore'
import { useLeaderboardStore } from '@/stores/leaderboardStore'
import { useI18n } from '@/i18n'
import GameButton from '@/components/ui/GameButton.vue'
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
  <div class="settings-view">
    <h1>{{ t('settingsTitle') }}</h1>

    <section class="settings-section">
      <h2 class="section-title">{{ t('language') }}</h2>
      <div class="language-switcher">
        <button
          class="lang-btn"
          :class="{ 'lang-btn--active': settingsStore.locale === 'en' }"
          @click="settingsStore.setLocale('en')"
        >
          English
        </button>
        <button
          class="lang-btn"
          :class="{ 'lang-btn--active': settingsStore.locale === 'de' }"
          @click="settingsStore.setLocale('de')"
        >
          Deutsch
        </button>
      </div>
    </section>

    <section class="settings-section">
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
        <button class="mute-btn" @click="settingsStore.toggleMusicMute()" :aria-label="t('musicVolume')" :aria-pressed="!settingsStore.isMusicMuted">
          {{ settingsStore.isMusicMuted ? '&#128263;' : '&#128266;' }}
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
        <button class="mute-btn" @click="settingsStore.toggleSfxMute()" :aria-label="t('soundEffects')" :aria-pressed="!settingsStore.isSfxMuted">
          {{ settingsStore.isSfxMuted ? '&#128263;' : '&#128264;' }}
        </button>
      </div>
    </section>

    <section class="settings-section">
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

    <section class="settings-section">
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
.settings-view {
  padding: var(--space-md) var(--game-padding) var(--space-2xl);
  max-width: 500px;
  margin: 0 auto;
}

.settings-view h1 {
  font-size: var(--font-size-2xl);
  margin-bottom: var(--space-lg);
}

.settings-section {
  margin-bottom: var(--space-xl);
}

.language-switcher {
  display: flex;
  gap: var(--space-sm);
}

.lang-btn {
  flex: 1;
  padding: 12px;
  border-radius: var(--border-radius-md);
  background: rgba(255, 255, 255, 0.08);
  font-size: var(--font-size-base);
  font-weight: 600;
  transition: all var(--transition-fast);
  border: 2px solid transparent;
}

.lang-btn--active {
  background: rgba(0, 212, 255, 0.15);
  border-color: var(--color-primary);
  color: var(--color-primary);
}

.section-title {
  font-size: var(--font-size-lg);
  margin-bottom: var(--space-md);
  color: var(--color-text-muted);
}

.setting-row {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  margin-bottom: var(--space-md);
}

.setting-label {
  min-width: 120px;
  font-size: var(--font-size-sm);
}

.slider {
  flex: 1;
  height: 4px;
  -webkit-appearance: none;
  appearance: none;
  background: rgba(255, 255, 255, 0.15);
  border-radius: 2px;
  outline: none;
}

.slider::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: var(--color-primary);
  cursor: pointer;
}

.mute-btn {
  font-size: 1.4rem;
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: var(--border-radius-full);
  background: rgba(255, 255, 255, 0.08);
}

.toggle-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-sm) 0;
  cursor: pointer;
}

.toggle {
  width: 48px;
  height: 26px;
  -webkit-appearance: none;
  appearance: none;
  border-radius: 13px;
  background: rgba(255, 255, 255, 0.15);
  position: relative;
  cursor: pointer;
  transition: background var(--transition-fast);
}

.toggle::before {
  content: '';
  position: absolute;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: #fff;
  top: 2px;
  left: 2px;
  transition: transform var(--transition-fast);
}

.toggle:checked {
  background: var(--color-primary);
}

.toggle:checked::before {
  transform: translateX(22px);
}

.modal-actions {
  display: flex;
  gap: var(--space-sm);
  margin-top: var(--space-md);
}
</style>
