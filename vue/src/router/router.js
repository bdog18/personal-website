import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/components/HelloWorld.vue'

const routes = [
    {
        path:'/',
        name: 'home',
        component: Home
    },
    {
        path:'/about',
        name: 'about',
        component: () => import('@/components/About.vue')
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