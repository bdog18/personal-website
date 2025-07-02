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
    {
        path:'/hello',
        name: 'hello',
        component: () => import('@/views/HelloWorld.vue')
    },
    {
        path:'/ping',
        name: 'ping',
        component: () => import('@/views/PingPong.vue')
    },
]

const router = createRouter({
    history: createWebHistory(), // History mode for routing
    routes
  })
  
export default router