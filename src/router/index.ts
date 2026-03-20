import { createRouter, createWebHistory } from 'vue-router';

const ROUTES_NAME = {
  MISSION_CONTROL: 'mission-control',
  OUTCOME_PROPORTIONS: 'outcome-proportions',
} as const;

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: () => import('@/shared/layouts/LayoutBase.vue'),
      children: [
        {
          path: '',
          name: ROUTES_NAME.MISSION_CONTROL,
          component: () => import('@/domains/mission-control/views/ViewMissionControl.vue'),
        },
      ],
    },
  ],
});

export default router;
