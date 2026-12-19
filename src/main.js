/**
 * 应用入口 —— 创建 Vue 应用并挂载路由
 * @module main.js
 */

import { createApp } from 'vue'
import router from '@/router/index.js'
import App from '@/App.vue'

const app = createApp(App)
app.use(router)
app.mount('#app')