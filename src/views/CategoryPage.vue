<!-- 组件：views/CategoryPage.vue
     分类页：展示某一分类下的全部算法条目 -->
<template>
  <div class="category-page">
    <header class="cat-header">
      <div class="cat-header-inner">
        <div class="cat-header-left">
          <nav class="cat-breadcrumb">
            <router-link to="/" class="bc-link">DSPlay</router-link>
            <span class="bc-sep">/</span>
            <span class="bc-current">{{ catTitle }}</span>
          </nav>
          <h1 class="cat-title">{{ catTitle }}</h1>
          <p class="cat-meta">{{ items.length }} 个可视化演示</p>
        </div>
        <router-link to="/" class="btn btn-ghost cat-back">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
          返回首页
        </router-link>
      </div>
    </header>

    <div class="cat-body">
      <div class="cat-body-inner">
        <div class="item-grid">
          <router-link v-for="item in items" :key="item.key"
            :to="`/visual/${item.key}`" class="item-card">
            <div class="item-card-head">
              <span class="item-title">{{ item.title }}</span>
              <span class="item-key text-mono">{{ item.key }}</span>
            </div>
            <p class="item-desc">{{ item.desc }}</p>
            <div class="item-card-foot">
              <span class="item-arrow">
                进入演示
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </span>
            </div>
          </router-link>
        </div>
        <div v-if="!items || items.length === 0" class="empty">
          该分类下暂无可视化内容
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { menuData } from '@/data/menu.js'

const route = useRoute()
const catKey = computed(() => route.params.cat)
const category = computed(() => menuData.find(c => c.key === catKey.value))
const catTitle = computed(() => category.value ? category.value.title : '未知分类')
const items = computed(() => category.value ? category.value.items : [])
</script>

<style scoped>
.category-page {
  min-height: 100%;
  background: var(--bg-page);
}

/* Header */
.cat-header {
  background: var(--bg-panel);
  border-bottom: 1px solid var(--border-default);
}
.cat-header-inner {
  max-width: var(--content-max);
  margin: 0 auto;
  padding: 24px 32px;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
}
.cat-header-left { flex: 1; }
.cat-breadcrumb {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  margin-bottom: 8px;
}
.bc-link { color: var(--text-secondary); transition: color var(--transition-fast); }
.bc-link:hover { color: var(--accent); }
.bc-sep { color: var(--text-muted); }
.bc-current { color: var(--text-primary); font-weight: 500; }
.cat-title {
  font-family: var(--font-display);
  font-size: 26px;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0 0 4px;
  letter-spacing: -0.3px;
}
.cat-meta {
  font-size: 13px;
  color: var(--text-muted);
  margin: 0;
}
.cat-back {
  padding: 7px 12px;
  font-size: 12px;
}

/* Body */
.cat-body {
  padding: 32px;
}
.cat-body-inner {
  max-width: var(--content-max);
  margin: 0 auto;
}
.item-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 12px;
}
.item-card {
  display: flex;
  flex-direction: column;
  padding: 16px;
  background: var(--bg-panel);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-card);
  color: var(--text-primary);
  transition: border-color var(--transition-fast), background var(--transition-fast), box-shadow var(--transition-fast);
  position: relative;
  overflow: hidden;
}
.item-card::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 3px;
  background: var(--accent);
  transform: scaleY(0);
  transform-origin: top;
  transition: transform var(--transition-base);
}
.item-card:hover {
  border-color: var(--accent);
  background: var(--bg-elevated);
  box-shadow: var(--shadow-md);
}
.item-card:hover::before {
  transform: scaleY(1);
}
.item-card-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: 8px;
}
.item-title {
  font-size: 15px;
  font-weight: 600;
  color: var(--text-primary);
}
.item-key {
  font-size: 10px;
  color: var(--text-muted);
}
.item-desc {
  font-size: 12px;
  color: var(--text-secondary);
  margin: 0 0 12px;
  line-height: 1.5;
  flex: 1;
}
.item-card-foot {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding-top: 8px;
  border-top: 1px solid var(--border-default);
}
.item-arrow {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 11px;
  color: var(--text-muted);
  transition: color var(--transition-fast);
}
.item-card:hover .item-arrow {
  color: var(--accent);
}
.empty {
  text-align: center;
  padding: 60px;
  color: var(--text-muted);
  font-size: 14px;
}

@media (max-width: 768px) {
  .cat-header-inner {
    padding: 16px;
    flex-direction: column;
  }
  .cat-title { font-size: 22px; }
  .cat-body { padding: 16px; }
  .item-grid { grid-template-columns: 1fr; }
}
</style>
