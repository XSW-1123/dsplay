<!-- 组件：components/layout/Sidebar.vue
     侧边栏：分类与算法导航树 -->
<template>
  <aside class="sidebar" :class="{ collapsed: sidebarCollapsed }">
    <div class="sidebar-search">
      <svg class="sb-search-icon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="11" cy="11" r="7" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
      <input
        v-model="searchText"
        type="text"
        placeholder="搜索算法..."
        class="sb-input"
        @input="onSearch"
      />
    </div>
    <div class="sidebar-menu">
      <div v-for="cat in filteredCategories" :key="cat.key" class="sb-group">
        <div class="sb-title" @click="toggle(cat.key)">
          <span>{{ cat.title }}</span>
          <svg class="sb-chevron" :class="{ expanded: expanded[cat.key] }" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </div>
        <div v-show="expanded[cat.key]" class="sb-items">
          <router-link v-for="item in cat.items" :key="item.key" :to="`/visual/${item.key}`"
            class="sb-link" :class="{ active: currentKey === item.key }"
            @click="onItemClick">
            {{ item.title }}
          </router-link>
        </div>
      </div>
      <div v-if="searchText && filteredCategories.length === 0" class="sb-empty">
        未找到匹配的算法
      </div>
    </div>
    <router-link to="/ai-assistant" class="sb-ai-entry" title="AI 算法可视化助手 — 粘贴任意代码自动生成动画">
      <span class="sb-ai-pulse" aria-hidden="true"></span>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
      <span class="sb-ai-text">AI 助手</span>
      <span class="sb-ai-badge">NEW</span>
      <span class="sb-ai-tooltip">粘贴任意代码，自动生成动画</span>
    </router-link>
    <div class="sidebar-toggle" @click="sidebarCollapsed = !sidebarCollapsed">
      <svg v-if="sidebarCollapsed" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <line x1="3" y1="6" x2="21" y2="6" />
        <line x1="3" y1="12" x2="21" y2="12" />
        <line x1="3" y1="18" x2="21" y2="18" />
      </svg>
      <svg v-else width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
      </svg>
    </div>
  </aside>
</template>

<script setup>
import { reactive, ref, computed } from 'vue'
import { menuData } from '@/data/menu.js'

const props = defineProps({ currentKey: { type: String, default: '' } })
const emit = defineEmits(['itemClick'])

const searchText = ref('')
const sidebarCollapsed = ref(false)
const categories = menuData
const expanded = reactive({})
categories.forEach(c => { expanded[c.key] = true })

function toggle(key) { expanded[key] = !expanded[key] }

const filteredCategories = computed(() => {
  const q = searchText.value.trim().toLowerCase()
  if (!q) return categories
  return categories.map(cat => {
    const filteredItems = cat.items.filter(item =>
      item.title.toLowerCase().includes(q) ||
      item.desc.toLowerCase().includes(q) ||
      item.key.toLowerCase().includes(q)
    )
    if (filteredItems.length > 0) {
      return { ...cat, items: filteredItems }
    }
    return null
  }).filter(Boolean)
})

function onSearch() {
  const q = searchText.value.trim().toLowerCase()
  if (q) {
    categories.forEach(c => { expanded[c.key] = true })
  }
}

function onItemClick() {
  emit('itemClick')
  if (window.innerWidth <= 768) {
    sidebarCollapsed.value = true
  }
}
</script>

<style scoped>
.sidebar {
  width: 220px;
  background: var(--bg-panel);
  border-right: 1px solid var(--border-default);
  overflow-y: auto;
  flex-shrink: 0;
  font-size: 13px;
  display: flex;
  flex-direction: column;
  transition: width var(--transition-base), transform var(--transition-base);
  position: relative;
  z-index: 20;
}
.sidebar.collapsed {
  width: 0;
  min-width: 0;
  border-right: none;
  overflow: hidden;
}

/* 搜索 */
.sidebar-search {
  padding: 10px;
  border-bottom: 1px solid var(--border-default);
  position: relative;
}
.sb-search-icon {
  position: absolute;
  left: 18px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--text-muted);
  pointer-events: none;
}
.sb-input {
  width: 100%;
  padding: 6px 10px 6px 30px;
  font-size: 12px;
  background: var(--bg-elevated);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-button);
  color: var(--text-primary);
  outline: none;
  transition: border-color var(--transition-fast);
}
.sb-input:focus { border-color: var(--accent); }
.sb-input::placeholder { color: var(--text-muted); }

.sidebar-menu { flex: 1; overflow-y: auto; }
.sb-group { border-bottom: 1px solid var(--border-default); }
.sb-group:last-child { border-bottom: none; }
.sb-title {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 12px;
  cursor: pointer;
  font-weight: 600;
  font-size: 12px;
  color: var(--text-secondary);
  background: var(--bg-elevated);
  transition: background var(--transition-fast), color var(--transition-fast);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
.sb-title:hover {
  background: var(--accent-soft);
  color: var(--accent);
}
.sb-chevron {
  color: var(--text-muted);
  transition: transform var(--transition-fast);
  transform: rotate(0deg);
}
.sb-chevron.expanded { transform: rotate(90deg); }
.sb-items { padding: 4px 0; }
.sb-link {
  display: block;
  padding: 6px 12px 6px 24px;
  color: var(--text-secondary);
  text-decoration: none;
  font-size: 12px;
  transition: all var(--transition-fast);
  border-left: 2px solid transparent;
}
.sb-link:hover {
  background: var(--bg-elevated);
  color: var(--text-primary);
}
.sb-link.active {
  background: var(--accent-soft);
  color: var(--accent);
  border-left-color: var(--accent);
}
.sb-empty {
  padding: 20px;
  text-align: center;
  color: var(--text-muted);
  font-size: 12px;
}

.sidebar-toggle {
  display: none;
  padding: 10px;
  text-align: center;
  cursor: pointer;
  color: var(--text-muted);
  border-top: 1px solid var(--border-default);
  transition: color var(--transition-fast);
}

.sb-ai-entry {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 14px;
  margin: 8px 10px;
  border-radius: var(--radius-button, 8px);
  background: linear-gradient(135deg, rgba(103, 205, 204, 0.15), rgba(240, 141, 73, 0.15));
  border: 1px solid rgba(103, 205, 204, 0.45);
  color: var(--text-primary);
  font-size: 13px;
  font-weight: 600;
  text-decoration: none;
  transition: all var(--transition-fast);
  position: relative;
  overflow: visible;
}
.sb-ai-entry:hover {
  background: linear-gradient(135deg, rgba(103, 205, 204, 0.25), rgba(240, 141, 73, 0.25));
  border-color: var(--accent);
  transform: translateY(-1px);
  box-shadow: 0 4px 14px rgba(103, 205, 204, 0.28);
}
.sb-ai-entry:hover .sb-ai-tooltip {
  opacity: 1;
  transform: translateX(0);
  pointer-events: none;
}
.sb-ai-entry svg { color: var(--accent); flex-shrink: 0; position: relative; z-index: 1; }
.sb-ai-text { flex: 1; position: relative; z-index: 1; }
.sb-ai-badge {
  font-size: 9px;
  font-weight: 700;
  padding: 1px 5px;
  border-radius: 3px;
  background: var(--accent);
  color: #fff;
  letter-spacing: 0.5px;
  position: relative;
  z-index: 1;
}
/* 脉冲呼吸光点 */
.sb-ai-pulse {
  position: absolute;
  left: 6px;
  top: 50%;
  transform: translateY(-50%);
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--accent);
  opacity: 0;
  animation: sb-ai-pulse 2.4s ease-out infinite;
  pointer-events: none;
}
@keyframes sb-ai-pulse {
  0% { transform: translateY(-50%) scale(0.6); opacity: 0; }
  30% { opacity: 0.9; }
  60% { transform: translateY(-50%) scale(2.4); opacity: 0; }
  100% { opacity: 0; }
}
/* tooltip 气泡（hover 时从左侧弹出） */
.sb-ai-tooltip {
  position: absolute;
  left: calc(100% + 10px);
  top: 50%;
  transform: translateX(-6px) translateY(-50%);
  background: var(--text-primary, #1a1a1a);
  color: var(--bg-panel, #fff);
  font-size: 11px;
  font-weight: 500;
  padding: 5px 10px;
  border-radius: 6px;
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
  transition: opacity var(--transition-fast), transform var(--transition-fast);
  z-index: 50;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}
.sb-ai-tooltip::before {
  content: '';
  position: absolute;
  left: -4px;
  top: 50%;
  transform: translateY(-50%) rotate(45deg);
  width: 8px;
  height: 8px;
  background: inherit;
}
.sidebar-toggle:hover { color: var(--accent); }

/* 响应式 */
@media (max-width: 768px) {
  .sidebar {
    position: absolute;
    top: 0;
    left: 0;
    bottom: 0;
    width: 240px;
    z-index: 30;
    box-shadow: 4px 0 16px rgba(0, 0, 0, 0.4);
  }
  .sidebar.collapsed {
    width: 0;
    min-width: 0;
    overflow: hidden;
  }
  .sidebar-toggle {
    display: block;
  }
}
</style>
