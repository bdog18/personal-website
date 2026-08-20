import { createRouter, createWebHistory } from 'vue-router';

const routes = [
  {
    path: '/',
    redirect: '/about', // Redirect to about page
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('@/views/About.vue'),
    meta: { title: 'Brenden Runion | Full Stack Engineer & Data Scientist' },
  },
  {
    path: '/projects',
    name: 'projects',
    component: () => import('@/views/Projects.vue'),
    meta: { title: 'Projects | Brenden Runion' },
  },
  {
    path: '/resume',
    name: 'resume',
    component: () => import('@/views/Resume.vue'),
    meta: { title: 'Resume | Brenden Runion' },
  },
  // Writing / Notes section - scaffolded in @/data/writings, @/views/Writing.vue,
  // and @/views/WritingDetail.vue, but not wired up yet. Uncomment once there is
  // at least one non-draft entry in @/data/writings, and add a nav link
  // alongside About/Projects/Resume in Drawer.vue.
  // {
  //   path: '/writing',
  //   name: 'writing',
  //   component: () => import('@/views/Writing.vue'),
  //   meta: { title: 'Writing | Brenden Runion' },
  // },
  // {
  //   path: '/writing/:id',
  //   name: 'writing-detail',
  //   component: () => import('@/views/WritingDetail.vue'),
  //   props: true,
  //   meta: { title: 'Writing | Brenden Runion' },
  // },
];

// Smoke-test page for the backend API wiring, registered only by "serve:local".
// The NODE_ENV half is what webpack statically folds away, so the TestPage chunk
// is never emitted in a production build; the opt-in half keeps the route off a
// host that happens to run the dev server (NODE_ENV=development) in production.
if (
  process.env.NODE_ENV === 'development' &&
  process.env.VUE_APP_ENABLE_TEST_ROUTE === 'true'
) {
  routes.push({
    path: '/test',
    name: 'test',
    component: () => import('@/views/TestPage.vue'),
  });
}

const router = createRouter({
  history: createWebHistory(), // History mode for routing
  routes,
  scrollBehavior() {
    // Always scroll to top
    return { top: 0 };
  },
});

const DEFAULT_TITLE = 'Brenden Runion';
router.afterEach((to) => {
  document.title = to.meta?.title || DEFAULT_TITLE;
});

export default router;
