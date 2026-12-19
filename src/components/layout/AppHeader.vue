<!-- 组件：components/layout/AppHeader.vue
     顶栏：Logo、主导航与分类下拉 -->
<template>
  <header class="app-header">
    <div class="header-inner">
      <!-- 左侧：品牌 -->
      <div class="header-left">
        <router-link to="/" class="brand">
          <span class="brand-mark">
            <img src="/logo.png" alt="DSPlay" />
          </span>
          <span class="brand-text">DSPlay</span>
        </router-link>
      </div>

      <!-- 中部：一级导航 -->
      <nav class="primary-nav">
        <div
          v-for="item in navItems"
          :key="item.label"
          class="nav-item"
          :class="{ active: activeGroup === item.label }"
          @mouseenter="openMenu(item.label)"
          @mouseleave="closeMenu"
        >
          <button class="nav-trigger" @click="toggleMenu(item.label)">
            {{ item.label }}
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="chevron">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>
          <transition name="dropdown">
            <div v-if="openDropdown === item.label" class="dropdown">
              <router-link
                v-for="sub in item.children"
                :key="sub.key"
                :to="`/category/${sub.key}`"
                class="dropdown-link"
                @click="closeMenu"
              >
                <span class="dropdown-title">{{ sub.title }}</span>
                <span class="dropdown-meta">{{ sub.items.length }} 项</span>
              </router-link>
            </div>
          </transition>
        </div>
      </nav>

      <!-- 右侧：搜索 + GitHub + 主题切换 -->
      <div class="header-right">
        <router-link to="/ai-assistant" class="icon-btn ai-entry" :class="{ active: isAiRoute }" title="AI 助手：把任意代码自动变成动画">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
          </svg>
        </router-link>
        <button class="icon-btn" title="搜索" @click="toggleSearch">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="11" cy="11" r="7" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </button>
        <a class="icon-btn" href="https://github.com" target="_blank" rel="noopener" title="GitHub">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.54-3.87-1.54-.53-1.34-1.3-1.7-1.3-1.7-1.06-.72.08-.71.08-.71 1.17.08 1.78 1.2 1.78 1.2 1.04 1.78 2.73 1.27 3.4.97.1-.75.41-1.27.74-1.56-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.79 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.25 5.68.42.36.79 1.08.79 2.18v3.23c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/>
          </svg>
        </a>
        <button class="icon-btn" title="切换主题" @click="toggleTheme">
          <svg v-if="theme === 'dark'" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
          </svg>
          <svg v-else width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </svg>
        </button>
        <router-link to="/learn" class="icon-btn" :class="{ active: isLearnRoute }" title="文档">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
          </svg>
        </router-link>
        <button v-if="!isHome" class="icon-btn menu-toggle" title="切换侧边栏" @click="$emit('toggleSidebar')">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
      </div>
    </div>

    <!-- 搜索面板 -->
    <transition name="search-panel">
      <div v-if="searchOpen" class="search-panel">
        <div class="search-panel-inner">
          <svg class="search-panel-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="11" cy="11" r="7" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            ref="searchInputRef"
            v-model="searchQuery"
            type="text"
            placeholder="搜索算法、数据结构或题目"
            class="search-panel-input"
            @input="onSearch"
          />
          <kbd class="search-panel-esc">ESC</kbd>
        </div>
        <div v-if="searchQuery && searchResults.length > 0" class="search-results">
          <router-link
            v-for="item in searchResults"
            :key="item.key"
            :to="`/visual/${item.key}`"
            class="search-result-item"
            @click="closeSearch"
          >
            <span class="result-cat">{{ item.category }}</span>
            <span class="result-title">{{ item.title }}</span>
            <span class="result-desc">{{ item.desc }}</span>
          </router-link>
        </div>
        <div v-else-if="searchQuery && searchResults.length === 0" class="search-empty">
          未找到匹配的算法
        </div>
      </div>
    </transition>
  </header>
</template>

<script setup>
import { ref, computed, nextTick, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { menuData } from '@/data/menu.js'

defineEmits(['toggleSidebar'])

const route = useRoute()
const isHome = computed(() => route.path === '/')
const isLearnRoute = computed(() => route.path === '/learn')
const isAiRoute = computed(() => route.path === '/ai-assistant')
const activeGroup = computed(() => {
  const cat = route.params.cat
  if (!cat) return ''
  for (const item of navItems.value) {
    if (item.children.some(c => c.key === cat)) return item.label
  }
  return ''
})

// 一级导航分组
const navItems = computed(() => [
  { label: '算法', children: [
    menuData.find(c => c.key === 'sort'),
    menuData.find(c => c.key === 'search'),
    menuData.find(c => c.key === 'graph'),
    menuData.find(c => c.key === 'other'),
  ].filter(Boolean) },
  { label: '数据结构', children: [
    menuData.find(c => c.key === 'ds'),
    menuData.find(c => c.key === 'tree'),
  ].filter(Boolean) },
  { label: '练习', children: [
    menuData.find(c => c.key === 'leetcode'),
  ].filter(Boolean) },
])

// 下拉
const openDropdown = ref(null)
let closeTimer = null
function openMenu(label) {
  if (closeTimer) { clearTimeout(closeTimer); closeTimer = null }
  openDropdown.value = label
}
function closeMenu() {
  closeTimer = setTimeout(() => { openDropdown.value = null }, 120)
}
function toggleMenu(label) {
  openDropdown.value = openDropdown.value === label ? null : label
}

// 搜索
const searchOpen = ref(false)
const searchQuery = ref('')
const searchResults = ref([])
const searchInputRef = ref(null)

const allAlgorithms = []
menuData.forEach(cat => {
  cat.items.forEach(item => {
    allAlgorithms.push({
      key: item.key,
      title: item.title,
      desc: item.desc,
      category: cat.title,
    })
  })
})

function toggleSearch() {
  searchOpen.value = !searchOpen.value
  if (searchOpen.value) {
    nextTick(() => searchInputRef.value?.focus())
  }
}
function closeSearch() {
  searchOpen.value = false
  searchQuery.value = ''
  searchResults.value = []
}
function onSearch() {
  const q = searchQuery.value.trim().toLowerCase()
  if (!q) { searchResults.value = []; return }
  searchResults.value = allAlgorithms.filter(item =>
    item.title.toLowerCase().includes(q) ||
    item.desc.toLowerCase().includes(q) ||
    item.category.toLowerCase().includes(q) ||
    item.key.toLowerCase().includes(q)
  ).slice(0, 8)
}

// ESC 关闭搜索
function onKeydown(e) {
  if (e.key === 'Escape' && searchOpen.value) {
    closeSearch()
  }
}
onMounted(() => document.addEventListener('keydown', onKeydown))
onUnmounted(() => document.removeEventListener('keydown', onKeydown))

// 主题切换（持久化，默认亮色）
const theme = ref(typeof localStorage !== 'undefined' && localStorage.getItem('dsplay-theme') || 'light')
function applyTheme(t) {
  document.documentElement.classList.toggle('theme-dark', t === 'dark')
}
function toggleTheme() {
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
  try { localStorage.setItem('dsplay-theme', theme.value) } catch (e) {}
  applyTheme(theme.value)
}
onMounted(() => applyTheme(theme.value))
</script>

<style scoped>
.app-header {
  height: var(--header-height);
  background: rgba(255, 255, 255, 0.86);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border-default);
  position: sticky;
  top: 0;
  z-index: 50;
  flex-shrink: 0;
}
.header-inner {
  max-width: var(--content-max);
  height: 100%;
  margin: 0 auto;
  padding: 0 32px;
  display: flex;
  align-items: center;
  gap: 32px;
}

/* ===== 品牌 ===== */
.header-left { flex-shrink: 0; }
.brand {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--text-primary);
  font-weight: 600;
  font-size: 15px;
  letter-spacing: 0.2px;
  transition: color var(--transition-fast);
}
.brand:hover { color: var(--accent); }
.brand-mark { display: inline-flex; flex-shrink: 0; }
.brand-mark img { width: 30px; height: 30px; border-radius: 6px; display: block; }
.brand-text { font-family: var(--font-display); font-weight: 700; font-size: 17px; letter-spacing: -0.3px; }

/* ===== 一级导航 ===== */
.primary-nav {
  display: flex;
  align-items: center;
  gap: 4px;
  flex: 1;
}
.nav-item {
  position: relative;
  height: var(--header-height);
  display: flex;
  align-items: center;
}
.nav-trigger {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 6px 12px;
  background: transparent;
  border: none;
  color: var(--text-secondary);
  font-size: 13px;
  font-weight: 500;
  border-radius: var(--radius-button);
  transition: color var(--transition-fast), background var(--transition-fast);
}
.nav-trigger:hover { color: var(--text-primary); background: var(--bg-elevated); }
.nav-item.active .nav-trigger { color: var(--accent); }
.chevron { opacity: 0.6; transition: transform var(--transition-fast); }
.nav-item:hover .chevron { transform: rotate(180deg); }

/* 下拉 */
.dropdown {
  position: absolute;
  top: 100%;
  left: 0;
  min-width: 180px;
  background: var(--bg-panel);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-card);
  box-shadow: var(--shadow-md);
  padding: 4px;
  margin-top: 4px;
}
.dropdown-link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 10px;
  border-radius: 4px;
  color: var(--text-secondary);
  font-size: 13px;
  transition: background var(--transition-fast), color var(--transition-fast);
}
.dropdown-link:hover {
  background: var(--bg-elevated);
  color: var(--text-primary);
}
.dropdown-meta {
  font-size: 11px;
  color: var(--text-muted);
  font-family: var(--font-mono);
}
.dropdown-enter-active, .dropdown-leave-active {
  transition: opacity 160ms var(--ease-out), transform 160ms var(--ease-out);
}
.dropdown-enter-from, .dropdown-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}

/* ===== 右侧 ===== */
.header-right {
  display: flex;
  align-items: center;
  gap: 4px;
  flex-shrink: 0;
}
.icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  background: transparent;
  border: 1px solid transparent;
  border-radius: var(--radius-button);
  color: var(--text-secondary);
  transition: all var(--transition-fast);
}
.icon-btn:hover {
  color: var(--text-primary);
  background: var(--bg-elevated);
  border-color: var(--border-default);
}
.icon-btn.active {
  color: var(--accent);
  background: var(--accent-soft);
  border-color: rgba(37, 99, 235, 0.2);
}
.icon-btn:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 1px;
}
.menu-toggle { display: none; }

/* ===== 搜索面板 ===== */
.search-panel {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: var(--bg-panel);
  border-bottom: 1px solid var(--border-default);
  box-shadow: var(--shadow-md);
}
.search-panel-inner {
  max-width: 640px;
  margin: 0 auto;
  padding: 14px 32px;
  display: flex;
  align-items: center;
  gap: 10px;
  position: relative;
}
.search-panel-icon { color: var(--text-muted); flex-shrink: 0; }
.search-panel-input {
  flex: 1;
  background: transparent;
  border: none;
  padding: 6px 0;
  font-size: 15px;
  color: var(--text-primary);
}
.search-panel-input:focus {
  border: none;
  box-shadow: none;
}
.search-panel-esc {
  font-family: var(--font-mono);
  font-size: 11px;
  padding: 2px 6px;
  background: var(--bg-elevated);
  border: 1px solid var(--border-default);
  border-radius: 4px;
  color: var(--text-muted);
}
.search-results {
  max-width: 640px;
  margin: 0 auto;
  padding: 0 32px 12px;
  max-height: 360px;
  overflow-y: auto;
}
.search-result-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 10px;
  border-radius: var(--radius-button);
  color: var(--text-primary);
  transition: background var(--transition-fast);
}
.search-result-item:hover { background: var(--bg-elevated); }
.result-cat {
  font-size: 11px;
  color: var(--text-muted);
  background: var(--bg-elevated);
  padding: 2px 6px;
  border-radius: 4px;
  white-space: nowrap;
  border: 1px solid var(--border-default);
}
.result-title { font-size: 13px; color: var(--text-primary); font-weight: 500; }
.result-desc { font-size: 12px; color: var(--text-muted); margin-left: auto; }
.search-empty {
  padding: 16px 32px 20px;
  text-align: center;
  color: var(--text-muted);
  font-size: 13px;
  max-width: 640px;
  margin: 0 auto;
}
.search-panel-enter-active, .search-panel-leave-active {
  transition: opacity 180ms var(--ease-out), transform 180ms var(--ease-out);
}
.search-panel-enter-from, .search-panel-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

/* ===== 响应式 ===== */
@media (max-width: 768px) {
  .header-inner { padding: 0 16px; gap: 12px; }
  .primary-nav { display: none; }
  .menu-toggle { display: inline-flex; }
  .search-panel-inner { padding: 12px 16px; }
  .search-results { padding: 0 16px 12px; }
}
</style>
