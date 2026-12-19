<!-- 组件：App.vue
     App.vue -->
<template>
  <AppHeader @toggleSidebar="toggleSidebar" />
  <div class="app-layout">
    <Sidebar v-if="!isFullWidth" ref="sidebarRef" :currentKey="currentKey" />
    <main class="app-content" :class="{ 'full-width': isFullWidth }">
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>
  </div>
  <AppFooter v-if="!isFullWidth" />
</template>

<script setup>
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import AppHeader from '@/components/layout/AppHeader.vue'
import Sidebar from '@/components/layout/Sidebar.vue'
import AppFooter from '@/components/layout/AppFooter.vue'

const route = useRoute()
const currentKey = computed(() => route.params.key || '')
const isHome = computed(() => route.path === '/')
const isFullWidth = computed(() => route.path === '/' || route.path === '/learn' || route.path === '/ai-assistant')
const sidebarRef = ref(null)

function toggleSidebar() {
  if (sidebarRef.value) {
    sidebarRef.value.sidebarCollapsed = !sidebarRef.value.sidebarCollapsed
  }
}
</script>

<style>
@import '@/assets/styles/main.css';
</style>