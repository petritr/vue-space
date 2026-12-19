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
// Earned badges first, the rest in their usual order
const sortedBadges = [...achievements].sort(
  (a, b) => Number(playerStore.hasBadge(b.id)) - Number(playerStore.hasBadge(a.id)),
)
</script>

<template>
  <div class="achievements-view page">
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
        v-for="badge in sortedBadges"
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
  max-width: 900px;
}

.achievements-header {
  margin-bottom: var(--space-lg);
}

.achievement-progress {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  margin-top: var(--space-sm);
}

.count {
  font-family: var(--font-heading);
  font-size: var(--font-size-lg);
  font-weight: 600;
  white-space: nowrap;
}

.badges-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: var(--space-md);
}
</style>
