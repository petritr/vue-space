import { createRouter, createWebHistory } from 'vue-router'
import { usePlayerStore } from '@/stores/playerStore'
import AppLayout from '@/components/layout/AppLayout.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: AppLayout,
      children: [
        {
          path: '',
          name: 'home',
          component: () => import('@/views/HomeView.vue'),
          meta: { hideHeader: true },
        },
        {
          path: 'profile',
          name: 'profile',
          component: () => import('@/views/ProfileSetupView.vue'),
        },
        {
          path: 'solar-system',
          name: 'solar-system',
          component: () => import('@/views/SolarSystemView.vue'),
          meta: { requiresProfile: true },
        },
        {
          path: 'galaxy',
          name: 'galaxy',
          component: () => import('@/views/GalaxyView.vue'),
          meta: { requiresProfile: true },
        },
        {
          path: 'planet/:planetId',
          name: 'planet',
          component: () => import('@/views/PlanetView.vue'),
          props: true,
          meta: { requiresProfile: true },
        },
        {
          path: 'planet/:planetId/game/:gameType',
          name: 'game',
          component: () => import('@/views/GameView.vue'),
          props: true,
          meta: { requiresProfile: true, hideHeader: true },
        },
        {
          path: 'achievements',
          name: 'achievements',
          component: () => import('@/views/AchievementsView.vue'),
          meta: { requiresProfile: true },
        },
        {
          path: 'ship',
          name: 'ship',
          component: () => import('@/views/ShipCustomizeView.vue'),
          meta: { requiresProfile: true },
        },
        {
          path: 'leaderboard',
          name: 'leaderboard',
          component: () => import('@/views/LeaderboardView.vue'),
        },
        {
          path: 'settings',
          name: 'settings',
          component: () => import('@/views/SettingsView.vue'),
        },
      ],
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/views/NotFoundView.vue'),
    },
  ],
})

router.beforeEach((to) => {
  if (to.meta.requiresProfile) {
    const playerStore = usePlayerStore()
    if (!playerStore.isProfileSetup) {
      return { name: 'profile' }
    }
  }
})

export default router
