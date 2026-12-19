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
  <div class="leaderboard-view page">
    <h1>{{ t('leaderboardTitle') }}</h1>

    <div class="tabs">
      <button
        v-for="tab in tabs"
        :key="tab"
        class="tab toy"
        :aria-pressed="activeTab === tab"
        @click="activeTab = tab"
      >
        {{ getTabLabel(tab) }}
      </button>
    </div>

    <div class="entries" v-if="entries.length > 0">
      <div
        v-for="(entry, index) in entries"
        :key="index"
        class="entry panel"
        :class="{ 'entry--top3': index < 3 }"
      >
        <span class="rank">{{ index + 1 }}</span>
        <div class="entry-info">
          <span class="entry-name">{{ entry.playerName }}</span>
          <span class="entry-meta">
            {{ t(`planet.${entry.planetId}` as any) }},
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
.leaderboard-view h1 {
  margin-bottom: var(--space-md);
}

.tabs {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-sm);
  margin-bottom: var(--space-lg);
}

.tab {
  min-height: 44px;
  padding: 4px 14px;
  --ledge: 4px;
}

.entries {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}

.entry {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 14px;
}

.rank {
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border: var(--outline);
  border-radius: 50%;
  background: var(--color-bg-well);
  font-family: var(--font-heading);
  font-size: var(--font-size-lg);
  font-weight: 700;
}

.entry--top3 .rank {
  background: var(--color-gold);
  color: var(--color-ink);
}

.entry-info {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.entry-name {
  font-family: var(--font-heading);
  font-size: var(--font-size-lg);
  font-weight: 600;
  line-height: 1.2;
}

.entry-meta,
.score-date {
  font-size: var(--font-size-xs);
  color: var(--color-text-muted);
}

.entry-score {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}

.score-value {
  font-family: var(--font-heading);
  font-size: var(--font-size-lg);
  font-weight: 700;
  line-height: 1.2;
  color: var(--color-gold);
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-md);
  padding: var(--space-2xl) var(--space-md);
  text-align: center;
}

.empty-icon {
  font-size: 4rem;
}
</style>
