import { createRouter, createWebHistory } from 'vue-router'
import about from '@/components/About.vue'

const routes = [
    {
        path: '/',
        redirect: '/about', // Redirect to about page
    },
    {
        path:'/about',
        name: 'about',
        component: about
    },
    {
        path:'/hello',
        name: 'hello',
        component: () => import('@/components/HelloWorld.vue')
    },
    {
        path:'/projects',
        name: 'projects',
        component: () => import('@/components/Projects.vue')
    },
    {
        path:'/contact',
        name: 'contact',
        component: () => import('@/components/Contact.vue')
    },
    {
        path:'/ping',
        name: 'ping',
        component: () => import('@/components/PingPong.vue')
    },
]

const router = createRouter({
    history: createWebHistory(), // History mode for routing
    routes
  })
  
export default router