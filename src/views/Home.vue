<!-- 组件：views/Home.vue
     首页：站点概览、分类入口与算法演示 Hero -->
<template>
  <div class="home">
    <!-- ============ 首屏：学术风格演示窗口 ============ -->
    <section class="hero">
      <div class="hero-inner">
        <!-- 左侧：学术文案 -->
        <div class="hero-left">
          <div class="hero-brand">
            <img src="/logo.png" alt="DSPlay" class="hero-logo" />
            <div class="hero-brand-text">
              <span class="brand-name">DSPlay</span>
              <span class="brand-sep">/</span>
              <span class="brand-sub">数据结构可视化实验台</span>
            </div>
          </div>
          <h1 class="hero-title">数据结构，<br/>不该只靠想象。</h1>
          <p class="hero-subtitle">逐步观察比较、交换、访问与指针移动，在运行过程中理解算法。每一个动画帧都对应代码的一行执行。</p>
          <div class="hero-actions">
            <span class="btn-cta-wrap">
              <span class="btn-cta-glow" aria-hidden="true"></span>
              <span class="btn-cta-halo" aria-hidden="true"></span>
              <span class="btn-cta-halo-inner" aria-hidden="true"></span>
              <router-link to="/category/sort" class="btn-cta">
                <span class="btn-cta-text">开始学习</span>
                <svg class="btn-cta-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </router-link>
            </span>
          </div>
          <dl class="hero-stats">
            <div class="stat-item">
              <dt>演示</dt>
              <dd class="text-mono">{{ totalAlgorithms }}</dd>
            </div>
            <div class="stat-item">
              <dt>执行模式</dt>
              <dd>逐步 · 同步</dd>
            </div>
            <div class="stat-item">
              <dt>代码</dt>
              <dd>可编辑 · 高亮</dd>
            </div>
          </dl>
        </div>

        <!-- 右侧：浏览器窗口风格演示 -->
        <div class="hero-right">
          <BubbleSortDemo />
        </div>
      </div>
      <div class="hero-scroll-hint" aria-hidden="true">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="6 9 12 15 18 9" />
        </svg>
        <span>向下滚动查看学习路径</span>
      </div>
    </section>

    <!-- ============ AI 助手横幅 ============ -->
    <section class="ai-banner-section">
      <router-link to="/ai-assistant" class="ai-banner">
        <div class="ai-banner-icon">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
          </svg>
        </div>
        <div class="ai-banner-body">
          <div class="ai-banner-title">
            AI 算法可视化助手
            <span class="ai-banner-tag">NEW</span>
          </div>
          <p class="ai-banner-desc">粘贴任意语言的算法代码（JS / Java / Python / C++），AI 自动识别数据结构并生成逐帧动画。支持数组、树、链表、变量状态表四种可视化形式。</p>
        </div>
        <div class="ai-banner-cta">
          <span>立即体验</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </div>
      </router-link>
    </section>

    <!-- ============ 学习路径 ============ -->
    <section class="section" id="paths">
      <div class="section-inner">
        <header class="section-header">
          <div>
            <span class="section-idx">01</span>
            <h2 class="section-title">学习路径</h2>
            <p class="section-desc">按推荐顺序循序渐进，从基础排序到高级数据结构。</p>
          </div>
          <router-link to="/category/sort" class="section-link">
            查看全部
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </router-link>
        </header>
        <div class="paths-grid">
          <router-link
            v-for="(path, i) in learningPaths"
            :key="path.key"
            :to="path.to"
            class="path-card"
          >
            <div class="path-num">{{ String(i + 1).padStart(2, '0') }}</div>
            <div class="path-body">
              <h3 class="path-title">{{ path.title }}</h3>
              <p class="path-desc">{{ path.desc }}</p>
              <div class="path-tags">
                <span v-for="t in path.tags" :key="t" class="path-tag">{{ t }}</span>
              </div>
            </div>
            <svg class="path-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </router-link>
        </div>
      </div>
    </section>

    <!-- ============ 热门算法 ============ -->
    <section class="section section-alt">
      <div class="section-inner">
        <header class="section-header">
          <div>
            <span class="section-idx">02</span>
            <h2 class="section-title">算法目录</h2>
            <p class="section-desc">直接进入你最感兴趣的算法演示。</p>
          </div>
          <div class="section-search">
            <svg class="section-search-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="7" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              v-model="searchQuery"
              type="text"
              placeholder="搜索算法、数据结构或题目"
              class="section-search-input"
              @input="onSearch"
            />
            <div v-if="searchQuery && searchResults.length > 0" class="section-search-dropdown">
              <router-link
                v-for="item in searchResults"
                :key="item.key"
                :to="`/visual/${item.key}`"
                class="ssd-item"
                @click="searchQuery = ''"
              >
                <span class="ssd-cat">{{ item.category }}</span>
                <span class="ssd-title">{{ item.title }}</span>
                <span class="ssd-desc">{{ item.desc }}</span>
              </router-link>
            </div>
            <div v-else-if="searchQuery && searchResults.length === 0" class="section-search-dropdown">
              <div class="ssd-empty">未找到匹配的算法</div>
            </div>
          </div>
        </header>
        <div class="algo-grid">
          <router-link
            v-for="algo in popularAlgorithms"
            :key="algo.key"
            :to="`/visual/${algo.key}`"
            class="algo-card"
          >
            <div class="algo-card-head">
              <span class="algo-card-title">{{ algo.title }}</span>
              <span class="algo-card-cat">{{ algo.catTitle }}</span>
            </div>
            <p class="algo-card-desc">{{ algo.desc }}</p>
            <div class="algo-card-foot">
              <span v-if="algo.complexity" class="algo-complexity">{{ algo.complexity }}</span>
              <span class="algo-arrow">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </span>
            </div>
          </router-link>
        </div>
      </div>
    </section>

    <!-- ============ Footer ============ -->
    <footer class="home-footer">
      <div class="footer-inner">
        <div class="footer-brand">
          <span class="footer-mark">DSPlay</span>
          <span class="footer-desc">数据结构与算法可视化学习平台</span>
        </div>
        <div class="footer-meta">
          <span class="footer-tech">p5.js · cytoscape.js · Vue 3</span>
          <span class="footer-copy">© 2026</span>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { menuData } from '@/data/menu.js'
import BubbleSortDemo from '@/components/common/BubbleSortDemo.vue'

const totalAlgorithms = computed(() => {
  let count = 0
  menuData.forEach(cat => { count += cat.items.length })
  return count
})

const learningPaths = [
  { key: 'basic', title: '基础排序与查找', desc: '从冒泡、选择、插入排序到二分查找，建立算法直觉', to: '/visual/sort_bubble', tags: ['排序', 'O(n²)', '入门'] },
  { key: 'divide', title: '分治与高级排序', desc: '归并排序、快速排序、堆排序，理解分治思想', to: '/visual/sort_merge', tags: ['分治', '递归', 'O(n log n)'] },
  { key: 'tree', title: '树结构与平衡', desc: '从二叉树遍历到 AVL、红黑树、B 树', to: '/visual/tree_binary', tags: ['树', '平衡', '中阶'] },
  { key: 'graph', title: '图算法与最短路', desc: 'Dijkstra、Floyd、最小生成树、BFS/DFS', to: '/visual/graph_dijkstra', tags: ['图', '最短路', '进阶'] },
]

const popularAlgorithms = computed(() => {
  const popularKeys = [
    'sort_bubble', 'sort_quick', 'sort_merge',
    'ds_hashtable', 'ds_linked_list', 'ds_heap_max',
    'tree_bst', 'tree_avl', 'tree_redblack',
    'graph_dijkstra', 'graph_bfs', 'graph_kruskal',
  ]
  const result = []
  for (const k of popularKeys) {
    for (const cat of menuData) {
      const item = cat.items.find(i => i.key === k)
      if (item) {
        let complexity = ''
        if (k === 'sort_bubble') complexity = 'O(n²)'
        else if (k === 'sort_quick' || k === 'sort_merge') complexity = 'O(n log n)'
        else if (k === 'ds_hashtable') complexity = 'O(1)'
        else if (k === 'tree_bst' || k === 'tree_avl') complexity = 'O(log n)'
        else if (k === 'graph_dijkstra') complexity = 'O(E + V log V)'
        else if (k === 'graph_bfs') complexity = 'O(V + E)'
        result.push({ ...item, catTitle: cat.title, complexity })
        break
      }
    }
  }
  return result
})

const searchQuery = ref('')
const searchResults = ref([])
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
function onSearch() {
  const q = searchQuery.value.trim().toLowerCase()
  if (!q) { searchResults.value = []; return }
  searchResults.value = allAlgorithms.filter(item =>
    item.title.toLowerCase().includes(q) ||
    item.desc.toLowerCase().includes(q) ||
    item.category.toLowerCase().includes(q) ||
    item.key.toLowerCase().includes(q)
  ).slice(0, 6)
}
</script>

<style scoped>
.home {
  min-height: 100%;
  background: var(--bg-page);
  color: var(--text-primary);
}

/* ============ Hero（学术风格首屏） ============ */
.hero {
  min-height: calc(100vh - var(--header-height));
  padding: 48px 32px 32px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  position: relative;
  background:
    radial-gradient(ellipse 700px 360px at 18% 25%, rgba(37, 99, 235, 0.06) 0%, transparent 60%),
    linear-gradient(180deg, #E8F0FF 0%, #FFFFFF 52.08%);
}
html.theme-dark .hero {
  background:
    radial-gradient(ellipse 700px 360px at 18% 25%, rgba(59, 130, 246, 0.08) 0%, transparent 60%),
    var(--bg-page);
}
.hero-inner {
  max-width: var(--content-max);
  margin: 0 auto;
  width: 100%;
  display: grid;
  grid-template-columns: 42fr 58fr;
  gap: 48px;
  align-items: center;
}

/* 左侧学术文案 */
.hero-left { padding-right: 16px; }
.hero-brand {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 32px;
}
.hero-logo {
  width: 48px;
  height: 48px;
  border-radius: 10px;
  flex-shrink: 0;
  transition: transform 0.5s var(--ease-out);
  cursor: pointer;
}
.hero-brand:hover .hero-logo {
  transform: rotate(-8deg) scale(1.05);
}
.hero-brand-text {
  display: flex;
  align-items: baseline;
  gap: 8px;
  flex-wrap: wrap;
}
.brand-name {
  font-family: var(--font-mono);
  font-size: 28px;
  font-weight: 800;
  color: var(--accent);
  letter-spacing: -0.5px;
  line-height: 1;
}
.brand-sep {
  font-size: 20px;
  color: var(--border-strong);
  font-weight: 300;
}
.brand-sub {
  font-size: 14px;
  color: var(--text-secondary);
  font-weight: 500;
}

.hero-title {
  font-family: var(--font-display);
  font-size: 56px;
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -0.5px;
  margin: 0 0 18px;
  background: linear-gradient(
    135deg,
    var(--accent) 0%,
    #60a5fa 45%,
    var(--accent) 100%
  );
  background-size: 200% 200%;
  -webkit-background-clip: text;
          background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: title-shimmer 6s var(--ease-out) infinite;
}
@keyframes title-shimmer {
  0%, 100% { background-position: 0% 50%; }
  50%      { background-position: 100% 50%; }
}
.hero-subtitle {
  font-size: 18px;
  line-height: 1.8;
  color: var(--text-secondary);
  margin: 0 0 32px;
  max-width: 440px;
  transition: color 0.4s var(--ease-out);
}
.hero-subtitle:hover {
  color: var(--text-primary);
}
.hero-actions {
  display: flex;
  gap: 10px;
  margin-bottom: 32px;
  padding-left: 180px;
  padding-right: 80px;
  position: relative;
}
/* 按钮背后的环境光斑 —— 衬托按钮悬浮感 */
.hero-actions::before {
  content: '';
  position: absolute;
  left: 180px;
  top: 50%;
  transform: translateY(-50%);
  width: 280px;
  height: 120px;
  background: radial-gradient(
    ellipse at center,
    rgba(59, 130, 246, 0.12) 0%,
    transparent 70%
  );
  filter: blur(20px);
  pointer-events: none;
  z-index: 0;
}

/* ===== CTA 按钮（物理质感 + 流光 + 三层光环 + 蓄力反馈） ===== */
.btn-cta-wrap {
  position: relative;
  display: inline-flex;
  isolation: isolate;
}
/* 最外层径向辉光 —— 大范围环境光，静止隐藏，悬停呼吸显现 */
.btn-cta-glow {
  position: absolute;
  inset: -24px;
  border-radius: 60px;
  background: radial-gradient(
    ellipse at center,
    rgba(96, 165, 250, 0.35) 0%,
    rgba(59, 130, 246, 0.18) 35%,
    transparent 70%
  );
  opacity: 0;
  filter: blur(8px);
  pointer-events: none;
  z-index: 0;
  transition: opacity 0.8s var(--ease-out);
}
.btn-cta-wrap:hover .btn-cta-glow {
  opacity: 0.7;
  animation: cta-glow-breathe 2.8s var(--ease-out) infinite;
}
.btn-cta-wrap:active .btn-cta-glow {
  opacity: 0.3;
  animation: none;
}
/* 中层柔光晕 —— 双光带对称旋转，水墨晕染感 */
.btn-cta-halo {
  position: absolute;
  inset: -6px;
  border-radius: 46px;
  padding: 2px;
  background: conic-gradient(
    from 210deg,
    transparent 0deg,
    transparent 70deg,
    rgba(96, 165, 250, 0.2) 105deg,
    rgba(147, 197, 253, 0.5) 135deg,
    rgba(96, 165, 250, 0.2) 165deg,
    transparent 200deg,
    transparent 280deg,
    rgba(147, 197, 253, 0.35) 315deg,
    transparent 340deg,
    transparent 360deg
  );
  -webkit-mask:
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
          mask-composite: exclude;
  opacity: 0.25;
  filter: blur(0.5px);
  animation: cta-halo-spin 9s linear infinite;
  pointer-events: none;
  z-index: 0;
  transition:
    opacity 0.6s var(--ease-out),
    filter 0.6s var(--ease-out);
}
/* 内层细亮边 —— 紧贴按钮 1px 外，高光核心，静止也微显 */
.btn-cta-halo-inner {
  position: absolute;
  inset: -1px;
  border-radius: 41px;
  padding: 1px;
  background: conic-gradient(
    from 210deg,
    transparent 0deg,
    transparent 70deg,
    rgba(147, 197, 253, 0.35) 105deg,
    rgba(255, 255, 255, 0.75) 135deg,
    rgba(147, 197, 253, 0.35) 165deg,
    transparent 200deg,
    transparent 360deg
  );
  -webkit-mask:
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
          mask-composite: exclude;
  opacity: 0.2;
  filter: blur(0.3px);
  animation: cta-halo-spin 5s linear infinite reverse;
  pointer-events: none;
  z-index: 0;
  transition: opacity 0.5s var(--ease-out);
}
.btn-cta-wrap:hover .btn-cta-halo {
  opacity: 0.95;
  filter: blur(1.5px);
  animation-duration: 4s;
}
.btn-cta-wrap:hover .btn-cta-halo-inner {
  opacity: 1;
  animation-duration: 2.5s;
}
.btn-cta-wrap:active .btn-cta-halo {
  opacity: 0.45;
  filter: blur(1px);
  animation-duration: 7s;
}
.btn-cta-wrap:active .btn-cta-halo-inner {
  opacity: 0.5;
  animation-duration: 4s;
}
.btn-cta {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 15px 40px;
  font-size: 16px;
  font-weight: 600;
  letter-spacing: 2px;
  text-decoration: none;
  color: #ffffff;
  background: linear-gradient(135deg, var(--accent) 0%, #60a5fa 50%, var(--accent-hover) 100%);
  background-size: 200% 200%;
  border: none;
  border-radius: 40px;
  position: relative;
  overflow: hidden;
  isolation: isolate;
  z-index: 1;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.28),
    inset 0 -1px 0 rgba(0, 0, 0, 0.12),
    inset 0 0 0 1px rgba(255, 255, 255, 0.08),
    0 4px 14px rgba(37, 99, 235, 0.32),
    0 1px 3px rgba(37, 99, 235, 0.18);
  transition:
    box-shadow 0.4s var(--ease-out),
    transform 0.3s var(--ease-out);
  animation: cta-bg-flow 6s var(--ease-out) infinite;
}
@keyframes cta-bg-flow {
  0%, 100% { background-position: 0% 50%; }
  50%      { background-position: 100% 50%; }
}
/* 顶部高光层 —— 模拟光源自上而下照射的玻璃边缘 */
.btn-cta::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: linear-gradient(
    180deg,
    rgba(255, 255, 255, 0.2) 0%,
    rgba(255, 255, 255, 0) 55%
  );
  pointer-events: none;
  z-index: 1;
}
/* 流光高光条 —— 悬停时优雅横扫，与光环旋转错位呼应 */
.btn-cta::after {
  content: '';
  position: absolute;
  top: 0;
  left: -150%;
  width: 50%;
  height: 100%;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(255, 255, 255, 0.42),
    transparent
  );
  transform: skewX(-18deg);
  transition: left 0.9s var(--ease-out);
  pointer-events: none;
  z-index: 2;
}
.btn-cta-text,
.btn-cta-arrow {
  position: relative;
  z-index: 3;
}
.btn-cta-text {
  background: linear-gradient(
    180deg,
    rgba(255, 255, 255, 1) 0%,
    rgba(255, 255, 255, 0.92) 60%,
    rgba(219, 234, 254, 0.85) 100%
  );
  -webkit-background-clip: text;
          background-clip: text;
  -webkit-text-fill-color: transparent;
  transition: letter-spacing 0.4s var(--ease-out);
}
.btn-cta-wrap:hover .btn-cta {
  transform: translateY(-2px);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.42),
    inset 0 -1px 0 rgba(0, 0, 0, 0.08),
    inset 0 0 0 1px rgba(255, 255, 255, 0.15),
    0 12px 32px rgba(37, 99, 235, 0.5),
    0 4px 12px rgba(37, 99, 235, 0.28);
  animation: cta-bg-flow 3s var(--ease-out) infinite;
}
.btn-cta-wrap:hover .btn-cta::after {
  left: 150%;
}
.btn-cta-wrap:hover .btn-cta-text {
  letter-spacing: 2.5px;
}
/* 箭头两段式蓄力：先回退再前进，有"准备出发"的张力 */
.btn-cta-arrow {
  transition: transform 0.4s var(--ease-out), opacity 0.4s var(--ease-out);
  filter: drop-shadow(0 0 6px rgba(255, 255, 255, 0.4));
}
.btn-cta-wrap:hover .btn-cta-arrow {
  animation: cta-arrow-anticipate 0.5s var(--ease-out) forwards;
  filter: drop-shadow(0 0 10px rgba(255, 255, 255, 0.8));
}
/* 按压内凹 —— 按钮下沉，光环也放缓，物理一致 */
.btn-cta-wrap:active .btn-cta {
  transform: translateY(0);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.2),
    inset 0 -1px 0 rgba(0, 0, 0, 0.15),
    inset 0 2px 4px rgba(0, 0, 0, 0.1),
    0 2px 8px rgba(37, 99, 235, 0.22);
}
@keyframes cta-halo-spin {
  to { transform: rotate(360deg); }
}
@keyframes cta-glow-breathe {
  0%, 100% { opacity: 0.5; filter: blur(8px); }
  50%      { opacity: 0.85; filter: blur(12px); }
}
@keyframes cta-arrow-anticipate {
  0%   { transform: translateX(0); }
  30%  { transform: translateX(-2px); }
  100% { transform: translateX(5px); }
}
@media (prefers-reduced-motion: reduce) {
  .btn-cta-halo,
  .btn-cta-halo-inner,
  .btn-cta-glow,
  .btn-cta { animation: none; }
  .btn-cta-halo { opacity: 0.4; }
  .btn-cta-halo-inner { opacity: 0.3; }
  .btn-cta-glow { opacity: 0.3; }
  .btn-cta,
  .btn-cta::after,
  .btn-cta-text,
  .btn-cta-arrow { transition: none; }
}

/* 学术风格 stats（dl/dt/dd） */
.hero-stats {
  display: flex;
  gap: 32px;
  margin: 0;
  padding-top: 20px;
  border-top: 1px solid var(--border-default);
}
.stat-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 8px 14px;
  border-radius: 8px;
  border-left: 2px solid transparent;
  transition:
    border-color 0.3s var(--ease-out),
    background-color 0.3s var(--ease-out),
    transform 0.3s var(--ease-out);
  cursor: default;
}
.stat-item:hover {
  border-left-color: var(--accent);
  background-color: rgba(37, 99, 235, 0.06);
  transform: translateX(2px);
}
.stat-item dt {
  font-size: 11px;
  color: var(--text-muted);
  font-family: var(--font-mono);
  letter-spacing: 0.5px;
  text-transform: uppercase;
  transition: color 0.3s var(--ease-out);
}
.stat-item:hover dt {
  color: var(--accent);
}
.stat-item dd {
  font-size: 14px;
  color: var(--text-primary);
  margin: 0;
  font-weight: 500;
  transition: color 0.3s var(--ease-out);
}
.stat-item:hover dd {
  color: var(--accent);
}

.hero-right { min-width: 0; }

/* 滚动提示 */
.hero-scroll-hint {
  position: absolute;
  bottom: 24px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  color: var(--text-muted);
  font-family: var(--font-mono);
  animation: hint-bob 2.4s var(--ease-out) infinite;
  transition: color 0.3s var(--ease-out);
}
.hero-scroll-hint:hover { color: var(--accent); }
.hero-scroll-hint svg { animation: hint-arrow-bounce 2.4s var(--ease-out) infinite; }
@keyframes hint-arrow-bounce {
  0%, 100% { transform: translateY(0); }
  50%      { transform: translateY(3px); }
}
@keyframes hint-bob {
  0%, 100% { transform: translateX(-50%) translateY(0); opacity: 0.7; }
  50% { transform: translateX(-50%) translateY(3px); opacity: 1; }
}

/* ============ AI 助手横幅 ============ */
.ai-banner-section {
  padding: 24px 32px 8px;
  max-width: var(--content-max);
  margin: 0 auto;
}
.ai-banner {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 18px 24px;
  background: linear-gradient(135deg, rgba(103, 205, 204, 0.1) 0%, rgba(240, 141, 73, 0.08) 100%);
  border: 1px solid rgba(103, 205, 204, 0.4);
  border-radius: var(--radius-card, 10px);
  text-decoration: none;
  color: inherit;
  transition: all var(--transition-base, 0.2s);
  position: relative;
  overflow: hidden;
}
.ai-banner::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 4px;
  background: linear-gradient(180deg, var(--accent-cyan, #67cdcc), var(--accent-orange, #f08d49));
}
.ai-banner:hover {
  border-color: var(--accent);
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(103, 205, 204, 0.18);
  background: linear-gradient(135deg, rgba(103, 205, 204, 0.15) 0%, rgba(240, 141, 73, 0.12) 100%);
}
.ai-banner-icon {
  flex-shrink: 0;
  width: 52px;
  height: 52px;
  border-radius: 12px;
  background: linear-gradient(135deg, rgba(103, 205, 204, 0.2), rgba(240, 141, 73, 0.2));
  border: 1px solid rgba(103, 205, 204, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--accent);
}
.ai-banner-body {
  flex: 1;
  min-width: 0;
}
.ai-banner-title {
  font-family: var(--font-display);
  font-size: 17px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 4px;
  display: flex;
  align-items: center;
  gap: 8px;
}
.ai-banner-tag {
  font-size: 9px;
  font-weight: 700;
  padding: 2px 6px;
  border-radius: 3px;
  background: var(--accent);
  color: #fff;
  letter-spacing: 0.5px;
}
.ai-banner-desc {
  font-size: 12px;
  line-height: 1.6;
  color: var(--text-secondary);
  margin: 0;
}
.ai-banner-cta {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 16px;
  border-radius: var(--radius-button, 6px);
  background: var(--accent);
  color: #fff;
  font-size: 13px;
  font-weight: 600;
  transition: all var(--transition-fast, 0.15s);
}
.ai-banner:hover .ai-banner-cta {
  background: var(--accent-hover, var(--accent));
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
}
@media (max-width: 768px) {
  .ai-banner { flex-direction: column; align-items: flex-start; gap: 12px; padding: 16px; }
  .ai-banner-cta { align-self: stretch; justify-content: center; }
}

/* ============ Section 通用 ============ */
.section {
  padding: 64px 32px;
}
.section-alt {
  background: linear-gradient(180deg, var(--bg-panel) 0%, var(--bg-elevated) 100%);
  border-top: 1px solid var(--border-default);
  border-bottom: 1px solid var(--border-default);
}
.section-inner {
  max-width: var(--content-max);
  margin: 0 auto;
}
.section-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  margin-bottom: 32px;
  gap: 24px;
  flex-wrap: wrap;
}
.section-idx {
  display: inline-block;
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--accent);
  font-weight: 600;
  letter-spacing: 1px;
  margin-bottom: 6px;
}
.section-title {
  font-family: var(--font-display);
  font-size: 30px;
  font-weight: 800;
  color: var(--text-primary);
  margin: 0 0 4px;
  letter-spacing: -0.3px;
}
.section-desc {
  font-size: 13px;
  color: var(--text-secondary);
  margin: 0;
}
.section-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: var(--text-secondary);
  transition: color var(--transition-fast);
}
.section-link:hover { color: var(--accent); }

/* ============ 学习路径 ============ */
.paths-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}
.path-card {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  padding: 20px 22px;
  background: var(--bg-panel);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-card);
  color: var(--text-primary);
  transition: border-color var(--transition-fast), background var(--transition-fast);
}
.path-card:hover {
  border-color: var(--border-strong);
  background: var(--bg-elevated);
  box-shadow: var(--shadow-md);
}
.path-num {
  font-family: var(--font-mono);
  font-size: 13px;
  color: var(--text-muted);
  font-weight: 600;
  flex-shrink: 0;
  padding-top: 2px;
}
.path-body { flex: 1; }
.path-title {
  font-size: 15px;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0 0 4px;
}
.path-desc {
  font-size: 12px;
  color: var(--text-secondary);
  margin: 0 0 8px;
  line-height: 1.5;
}
.path-tags { display: flex; gap: 6px; flex-wrap: wrap; }
.path-tag {
  font-size: 10px;
  padding: 2px 7px;
  background: var(--bg-elevated);
  border: 1px solid var(--border-default);
  color: var(--text-muted);
  border-radius: 4px;
  font-family: var(--font-mono);
}
.path-arrow {
  color: var(--text-muted);
  flex-shrink: 0;
  transition: color var(--transition-fast), transform var(--transition-fast);
}
.path-card:hover .path-arrow {
  color: var(--accent);
  transform: translateX(2px);
}

/* ============ 搜索框 ============ */
.section-search {
  position: relative;
  width: 100%;
  max-width: 560px;
}
.section-search-icon {
  position: absolute;
  left: 10px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--text-muted);
  pointer-events: none;
}
.section-search-input {
  width: 100%;
  padding: 7px 10px 7px 32px;
  font-size: 13px;
  background: var(--bg-elevated);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-button);
  color: var(--text-primary);
}
.section-search-input:focus { border-color: var(--accent); }
.section-search-dropdown {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  margin-top: 4px;
  background: var(--bg-panel);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-card);
  box-shadow: var(--shadow-md);
  overflow: hidden;
  z-index: 10;
}
.ssd-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 10px;
  font-size: 12px;
  color: var(--text-primary);
  border-bottom: 1px solid var(--border-default);
  transition: background var(--transition-fast);
}
.ssd-item:last-child { border-bottom: none; }
.ssd-item:hover { background: var(--bg-elevated); }
.ssd-cat {
  font-size: 10px;
  color: var(--text-muted);
  background: var(--bg-elevated);
  padding: 2px 6px;
  border-radius: 3px;
  border: 1px solid var(--border-default);
}
.ssd-title { font-weight: 500; }
.ssd-desc { color: var(--text-muted); margin-left: auto; }
.ssd-empty {
  padding: 14px;
  text-align: center;
  color: var(--text-muted);
  font-size: 12px;
}

/* ============ 热门算法 ============ */
.algo-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 12px;
}
.algo-card {
  display: flex;
  flex-direction: column;
  padding: 16px;
  background: var(--bg-page);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-card);
  color: var(--text-primary);
  transition: border-color var(--transition-fast), background var(--transition-fast);
  position: relative;
  overflow: hidden;
}
.algo-card::before {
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
.algo-card:hover {
  border-color: var(--border-strong);
  background: var(--bg-elevated);
}
.algo-card:hover::before {
  transform: scaleY(1);
}
.algo-card-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: 6px;
}
.algo-card-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
}
.algo-card-cat {
  font-size: 10px;
  color: var(--text-muted);
  font-family: var(--font-mono);
}
.algo-card-desc {
  font-size: 12px;
  color: var(--text-secondary);
  margin: 0 0 12px;
  line-height: 1.5;
  flex: 1;
}
.algo-card-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.algo-complexity {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--accent);
  padding: 2px 7px;
  background: var(--accent-soft);
  border-radius: 4px;
}
.algo-arrow {
  color: var(--text-muted);
  transition: color var(--transition-fast), transform var(--transition-fast);
}
.algo-card:hover .algo-arrow {
  color: var(--accent);
  transform: translateX(2px);
}

/* ============ Footer ============ */
.home-footer {
  padding: 32px;
  border-top: 1px solid var(--border-default);
  background: var(--bg-page);
}
.footer-inner {
  max-width: var(--content-max);
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
}
.footer-brand { display: flex; align-items: center; gap: 12px; }
.footer-mark {
  font-family: var(--font-mono);
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
}
.footer-desc {
  font-size: 12px;
  color: var(--text-muted);
}
.footer-meta { display: flex; align-items: center; gap: 16px; }
.footer-tech {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--text-muted);
}
.footer-copy {
  font-size: 11px;
  color: var(--text-muted);
}

/* ============ 响应式 ============ */
@media (max-width: 1024px) {
  .hero-inner {
    grid-template-columns: 1fr;
    gap: 36px;
  }
  .hero-left { padding-right: 0; }
  .hero-title { font-size: 42px; }
}
@media (max-width: 768px) {
  .hero {
    min-height: auto;
    padding: 32px 16px 40px;
  }
  .hero-logo { width: 40px; height: 40px; }
  .brand-name { font-size: 22px; }
  .brand-sep { font-size: 16px; }
  .brand-sub { font-size: 12px; }
  .hero-title { font-size: 32px; }
  .hero-subtitle { font-size: 14px; }
  .hero-stats { gap: 20px; flex-wrap: wrap; }
  .hero-scroll-hint { display: none; }
  .section { padding: 40px 16px; }
  .section-alt { padding: 40px 16px; }
  .section-header { flex-direction: column; align-items: flex-start; }
  .paths-grid { grid-template-columns: 1fr; }
  .section-search { width: 100%; }
  .algo-grid { grid-template-columns: 1fr; }
  .home-footer { padding: 24px 16px; }
  .footer-inner { flex-direction: column; align-items: flex-start; }
}
</style>
