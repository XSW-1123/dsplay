/**
 * 路由配置 —— 定义首页/分类/可视化/学习四类路由
 * @module router/index.js
 */

import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/views/Home.vue'
import CategoryPage from '@/views/CategoryPage.vue'
import VisualizerPage from '@/views/VisualizerPage.vue'
import LearnPage from '@/views/LearnPage.vue'
import AiAssistantPage from '@/views/AiAssistantPage.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/learn', component: LearnPage },
  { path: '/category/:cat', component: CategoryPage },
  { path: '/visual/:key', component: VisualizerPage },
  { path: '/ai-assistant', component: AiAssistantPage }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router