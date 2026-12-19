<script setup lang="ts">
import { ref, computed } from 'vue'
import { useLeaderboardStore } from '@/stores/leaderboardStore'
import { useI18n } from '@/i18n'

const leaderboardStore = useLeaderboardStore()
const { t } = useI18n()

const tabs = ['all', 'asteroid-dodge', 'rock-collector', 'quiz-challenge'] as const
const activeTab = ref<string>('all')

const entries = computed(() => {
  if (activeTab.value === 'all') {
    return leaderboardStore.topScores(20)
  }
  return leaderboardStore.scoresByGameType(activeTab.value, 20)
})

function getTabLabel(tab: string): string {
  if (tab === 'all') return t('all')
  const key = tab === 'asteroid-dodge' ? 'asteroidDodge' : tab === 'rock-collector' ? 'rockCollector' : 'quizChallenge'
  return t(key as any)
}

function formatDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString()
}
</script>

<template>
  <div class="leaderboard-view">
    <h1>{{ t('leaderboardTitle') }}</h1>

    <div class="tabs">
      <button
        v-for="tab in tabs"
        :key="tab"
        class="tab"
        :class="{ 'tab--active': activeTab === tab }"
        @click="activeTab = tab"
      >
        {{ getTabLabel(tab) }}
      </button>
    </div>

    <div class="entries" v-if="entries.length > 0">
      <div
        v-for="(entry, index) in entries"
        :key="index"
        class="entry"
        :class="{ 'entry--top3': index < 3 }"
      >
        <span class="rank">{{ index + 1 }}</span>
        <div class="entry-info">
          <span class="entry-name">{{ entry.playerName }}</span>
          <span class="entry-meta">
            {{ t(`planet.${entry.planetId}` as any) }} -
            {{ getTabLabel(entry.gameType) }}
          </span>
        </div>
        <div class="entry-score">
          <span class="score-value">{{ entry.score.toLocaleString() }}</span>
          <span class="score-date">{{ formatDate(entry.date) }}</span>
        </div>
      </div>
    </div>

    <div v-else class="empty-state">
      <span class="empty-icon">&#127942;</span>
      <p>{{ t('noScoresYet') }}</p>
    </div>
  </div>
</template>

<style scoped>
.leaderboard-view {
  padding: var(--space-md) var(--game-padding) var(--space-2xl);
  max-width: 600px;
  margin: 0 auto;
}

.leaderboard-view h1 {
  font-size: var(--font-size-2xl);
  margin-bottom: var(--space-md);
}

.tabs {
  display: flex;
  gap: var(--space-xs);
  overflow-x: auto;
  margin-bottom: var(--space-md);
  padding-bottom: var(--space-xs);
}

.tab {
  padding: 8px 16px;
  border-radius: var(--border-radius-full);
  background: rgba(255, 255, 255, 0.08);
  font-size: var(--font-size-sm);
  white-space: nowrap;
  transition: all var(--transition-fast);
}

.tab--active {
  background: var(--color-primary);
  color: #000;
  font-weight: 600;
}

.entries {
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
}

.entry {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  padding: var(--space-sm) var(--space-md);
  border-radius: var(--border-radius-sm);
  background: var(--color-bg-card);
}

.entry--top3 {
  background: rgba(255, 215, 0, 0.08);
  border: 1px solid rgba(255, 215, 0, 0.15);
}

.rank {
  font-family: var(--font-heading);
  font-size: var(--font-size-lg);
  font-weight: 700;
  color: var(--color-text-dim);
  width: 30px;
  text-align: center;
}

.entry--top3 .rank {
  color: var(--color-gold);
}

.entry-info {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.entry-name {
  font-family: var(--font-heading);
  font-weight: 600;
  font-size: var(--font-size-sm);
}

.entry-meta {
  font-size: var(--font-size-xs);
  color: var(--color-text-dim);
}

.entry-score {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}

.score-value {
  font-family: var(--font-heading);
  font-weight: 700;
  color: var(--color-gold);
}

.score-date {
  font-size: var(--font-size-xs);
  color: var(--color-text-dim);
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-md);
  padding: var(--space-2xl);
  text-align: center;
}

.empty-icon {
  font-size: 3rem;
}

.empty-state p {
  color: var(--color-text-muted);
}
</style>
