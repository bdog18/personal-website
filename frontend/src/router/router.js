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
  },
  {
    path: '/projects',
    name: 'projects',
    component: () => import('@/views/Projects.vue'),
  },
  {
    path: '/resume',
    name: 'resume',
    component: () => import('@/views/Resume.vue'),
  },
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

export default router;
