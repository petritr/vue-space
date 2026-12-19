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
          class="avatar-option"
          :class="{ 'avatar-option--selected': selectedAvatar === avatar.id }"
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
  padding: var(--space-lg) var(--game-padding);
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
  max-width: 480px;
  margin: 0 auto;
}

.setup-title {
  font-size: var(--font-size-2xl);
  text-align: center;
}

.input-label {
  font-family: var(--font-heading);
  font-size: var(--font-size-base);
  color: var(--color-text-muted);
  margin-bottom: var(--space-sm);
  display: block;
}

.name-input {
  width: 100%;
  padding: 14px 18px;
  border-radius: var(--border-radius-md);
  border: 2px solid rgba(255, 255, 255, 0.15);
  background: rgba(255, 255, 255, 0.08);
  color: var(--color-text);
  font-family: var(--font-body);
  font-size: var(--font-size-lg);
  outline: none;
  transition: border-color var(--transition-fast);
}

.name-input:focus {
  border-color: var(--color-primary);
}

.name-input::placeholder {
  color: var(--color-text-dim);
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
  gap: 4px;
  padding: var(--space-sm);
  border-radius: var(--border-radius-md);
  border: 2px solid rgba(255, 255, 255, 0.1);
  background: rgba(255, 255, 255, 0.05);
  transition: all var(--transition-fast);
}

.avatar-option:hover {
  background: rgba(255, 255, 255, 0.1);
}

.avatar-option--selected {
  border-color: var(--color-primary);
  background: rgba(0, 212, 255, 0.15);
  box-shadow: 0 0 15px rgba(0, 212, 255, 0.2);
}

.avatar-emoji {
  font-size: 2rem;
}

.avatar-name {
  font-size: var(--font-size-xs);
  color: var(--color-text-muted);
}
</style>
