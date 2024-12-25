import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/components/HelloWorld.vue'

const routes = [
    {
        path:'/',
        name: 'home',
        component: Home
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