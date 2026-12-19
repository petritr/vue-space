<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { usePlayerStore } from '@/stores/playerStore'
import { useI18n } from '@/i18n'
import { avatars } from '@/data/ships'
import GameButton from '@/components/ui/GameButton.vue'

const router = useRouter()
const playerStore = usePlayerStore()
const { t } = useI18n()

const playerName = ref(playerStore.name || '')
const selectedAvatar = ref(playerStore.avatarId || '')

function selectAvatar(id: string) {
  selectedAvatar.value = id
}

function startAdventure() {
  if (playerName.value.trim() && selectedAvatar.value) {
    playerStore.setupProfile(playerName.value.trim(), selectedAvatar.value)
    router.push({ name: 'solar-system' })
  }
}
</script>

<template>
  <div class="profile-setup">
    <h1 class="setup-title">{{ t('whoIsExploring') }}</h1>

    <div class="name-section">
      <label class="input-label" for="player-name">{{ t('explorerName') }}</label>
      <input
        id="player-name"
        v-model="playerName"
        type="text"
        class="name-input"
        :placeholder="t('enterName')"
        maxlength="12"
        autocomplete="off"
      />
    </div>

    <div class="avatar-section">
      <p class="input-label">{{ t('chooseAvatar') }}</p>
      <div class="avatar-grid">
        <button
          v-for="avatar in avatars"
          :key="avatar.id"
          class="avatar-option toy"
          :aria-pressed="selectedAvatar === avatar.id"
          @click="selectAvatar(avatar.id)"
          :aria-label="`Select ${avatar.name} avatar`"
        >
          <span class="avatar-emoji">{{ avatar.emoji }}</span>
          <span class="avatar-name">{{ avatar.name }}</span>
        </button>
      </div>
    </div>

    <GameButton
      size="lg"
      block
      :disabled="!playerName.trim() || !selectedAvatar"
      @click="startAdventure"
    >
      {{ t('letsGo') }}
    </GameButton>
  </div>
</template>

<style scoped>
.profile-setup {
  padding: var(--space-lg) var(--game-padding) var(--space-2xl);
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
  max-width: 520px;
  margin: 0 auto;
}

.setup-title {
  font-size: var(--font-size-2xl);
  text-align: center;
}

.input-label {
  display: block;
  margin-bottom: var(--space-sm);
  font-family: var(--font-heading);
  font-size: var(--font-size-lg);
  font-weight: 600;
}

.name-input {
  width: 100%;
  padding: 14px 18px;
  border: var(--outline);
  border-radius: var(--border-radius-md);
  background: #fff;
  color: var(--color-ink);
  font-family: var(--font-heading);
  font-size: var(--font-size-xl);
  font-weight: 500;
  outline: none;
}

.name-input:focus {
  box-shadow: 0 0 0 4px var(--color-gold);
}

.name-input::placeholder {
  color: #7a6fa8;
}

.avatar-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-sm);
}

.avatar-option {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  padding: var(--space-sm) 2px;
}

.avatar-emoji {
  font-size: 2.6rem;
  line-height: 1.2;
}

.avatar-name {
  max-width: 100%;
  font-size: clamp(0.75rem, 3.4vw, 0.9375rem);
  font-weight: 500;
}
</style>
