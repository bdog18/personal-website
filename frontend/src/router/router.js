import { createRouter, createWebHistory } from 'vue-router'

const routes = [
    {
        path: '/',
        redirect: '/about', // Redirect to about page
    },
    {
        path:'/about',
        name: 'about',
        component: () => import('@/views/About.vue')
    },
    {
        path:'/projects',
        name: 'projects',
        component: () => import('@/views/Projects.vue')
    },
    {
        path:'/resume',
        name: 'resume',
        component: () => import('@/views/Resume.vue')
    },
]

const router = createRouter({
    history: createWebHistory(), // History mode for routing
    routes,
    scrollBehavior() {
        // Always scroll to top
        return { top: 0 };
    },
  })
  
export default router