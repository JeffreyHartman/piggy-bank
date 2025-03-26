// src/router/index.ts
import { createRouter, createWebHistory } from 'vue-router';
import DashboardPage from '@/pages/DashboardPage.vue';
import PigDesigner from '@/pages/PigDesigner.vue';
import TasksAndGoals from '@/pages/TasksAndGoals.vue';
import Leaderboard from '@/pages/Leaderboard.vue';
import FeedingArea from '@/pages/FeedingArea.vue';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'DashboardPage',
      component: DashboardPage,
    },
    {
      path: '/design',
      name: 'PigDesigner',
      component: PigDesigner,
    },
    {
      path: '/tasks',
      name: 'TasksAndGoals',
      component: TasksAndGoals,
    },
    {
      path: '/leaderboard',
      name: 'Leaderboard',
      component: Leaderboard,
    },
    {
      path: '/feed',
      name: 'FeedingArea',
      component: FeedingArea,
    },
  ],
});

export default router;
