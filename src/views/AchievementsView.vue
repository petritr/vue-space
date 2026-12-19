<script setup lang="ts">
import { usePlayerStore } from '@/stores/playerStore'
import { achievements } from '@/data/achievements'
import { useI18n } from '@/i18n'
import Badge from '@/components/ui/Badge.vue'
import ProgressBar from '@/components/ui/ProgressBar.vue'

const playerStore = usePlayerStore()
const { t } = useI18n()
const unlockedCount = playerStore.unlockedBadgeIds.length
const totalCount = achievements.length
</script>

<template>
  <div class="achievements-view">
    <div class="achievements-header">
      <h1>{{ t('badgesTitle') }}</h1>
      <div class="achievement-progress">
        <span class="count">{{ unlockedCount }} / {{ totalCount }}</span>
        <ProgressBar
          :value="unlockedCount"
          :max="totalCount"
          color="var(--color-gold)"
        />
      </div>
    </div>

    <div class="badges-grid">
      <Badge
        v-for="badge in achievements"
        :key="badge.id"
        :icon="badge.icon"
        :name="t(`achievement.${badge.id}` as any) ?? badge.name"
        :description="t(`achievement.${badge.id}.desc` as any) ?? badge.description"
        :unlocked="playerStore.hasBadge(badge.id)"
      />
    </div>
  </div>
</template>

<style scoped>
.achievements-view {
  padding: var(--space-md) var(--game-padding) var(--space-2xl);
  max-width: 600px;
  margin: 0 auto;
}

.achievements-header {
  margin-bottom: var(--space-lg);
}

.achievements-header h1 {
  font-size: var(--font-size-2xl);
  margin-bottom: var(--space-sm);
}

.achievement-progress {
  display: flex;
  align-items: center;
  gap: var(--space-md);
}

.count {
  font-family: var(--font-heading);
  color: var(--color-text-muted);
  white-space: nowrap;
}

.badges-grid {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}
</style>
