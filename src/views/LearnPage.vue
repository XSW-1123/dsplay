<!-- 组件：views/LearnPage.vue
     学习页：算法理论知识体系（按章节组织） -->
<template>
  <div class="learn-page">
    <!-- 顶部标题区 -->
    <header class="learn-hero">
      <div class="learn-hero-inner">
        <span class="section-idx">教材</span>
        <h1 class="learn-title">数据结构与算法</h1>
        <p class="learn-subtitle">从原理到实现，系统理解每一处设计背后的权衡。每一段理论都对应可运行的演示。</p>
        <div class="learn-meta">
          <div class="meta-block">
            <span class="meta-num text-mono">{{ totalChapters }}</span>
            <span class="meta-label">章节</span>
          </div>
          <div class="meta-divider"></div>
          <div class="meta-block">
            <span class="meta-num text-mono">{{ totalSections }}</span>
            <span class="meta-label">小节</span>
          </div>
          <div class="meta-divider"></div>
          <div class="meta-block">
            <span class="meta-num text-mono">{{ totalCodeBlocks }}</span>
            <span class="meta-label">代码示例</span>
          </div>
        </div>
      </div>
    </header>

    <!-- 主体：左侧大纲 + 右侧内容 -->
    <div class="learn-body">
      <!-- 左侧：章节大纲 -->
      <aside class="learn-toc" :class="{ collapsed: tocCollapsed }">
        <div class="toc-inner">
          <div class="toc-header">
            <span class="toc-title">目录</span>
            <button class="toc-toggle" @click="tocCollapsed = !tocCollapsed" title="折叠目录">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
          </div>
          <nav class="toc-list">
            <div v-for="ch in chapters" :key="ch.id" class="toc-chapter">
              <div
                class="toc-ch-title"
                :class="{ active: activeChapter === ch.id }"
                @click="scrollToChapter(ch.id)"
              >
                <span class="toc-ch-icon text-mono">{{ ch.icon }}</span>
                <span class="toc-ch-text">{{ ch.title }}</span>
              </div>
              <ul class="toc-sections">
                <li
                  v-for="sec in ch.sections"
                  :key="sec.id"
                  class="toc-sec"
                  :class="{ active: activeSection === sec.id }"
                  @click="scrollToSection(sec.id)"
                >
                  {{ sec.title }}
                </li>
              </ul>
            </div>
          </nav>
        </div>
      </aside>

      <!-- 右侧：内容区 -->
      <main class="learn-content" :class="{ expanded: tocCollapsed }">
        <article v-for="ch in chapters" :key="ch.id" :id="`chapter-${ch.id}`" class="chapter">
          <header class="chapter-header">
            <span class="chapter-idx text-mono">{{ ch.icon }}</span>
            <h2 class="chapter-title">{{ ch.title }}</h2>
            <span class="chapter-count text-mono">{{ ch.sections.length }} 节</span>
          </header>

          <section
            v-for="sec in ch.sections"
            :key="sec.id"
            :id="`section-${sec.id}`"
            class="section-block"
          >
            <h3 class="section-block-title">{{ sec.title }}</h3>
            <div class="section-content">
              <template v-for="(block, i) in sec.content" :key="i">
                <!-- 普通文本 -->
                <p v-if="block.type === 'text'" class="block-text">{{ block.text }}</p>

                <!-- 引用 -->
                <blockquote v-else-if="block.type === 'quote'" class="block-quote">
                  <span class="quote-mark">"</span>
                  <span class="quote-text">{{ block.text }}</span>
                </blockquote>

                <!-- 小标题 -->
                <h4 v-else-if="block.type === 'heading'" class="block-heading">{{ block.text }}</h4>

                <!-- 列表 -->
                <ul v-else-if="block.type === 'list'" class="block-list">
                  <li v-for="(it, k) in block.items" :key="k">{{ it }}</li>
                </ul>

                <!-- 表格 -->
                <div v-else-if="block.type === 'table'" class="block-table-wrap">
                  <table class="block-table">
                    <thead>
                      <tr>
                        <th v-for="(h, k) in block.headers" :key="k">{{ h }}</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr v-for="(row, r) in block.rows" :key="r">
                        <td v-for="(cell, c) in row" :key="c" :class="{ 'text-mono': c >= 1 && c <= 5 }">{{ cell }}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <!-- 代码块 -->
                <div v-else-if="block.type === 'code'" class="block-code-wrap">
                  <div class="code-bar">
                    <span class="code-lang text-mono">{{ block.lang || 'code' }}</span>
                    <button class="code-copy" @click="copyCode(block.text)" title="复制代码">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                      </svg>
                      <span class="copy-text">{{ copiedCode === block.text ? '已复制' : '复制' }}</span>
                    </button>
                  </div>
                  <pre class="block-code"><code :class="`language-${block.lang || 'java'}`">{{ block.text }}</code></pre>
                </div>
              </template>
            </div>
          </section>
        </article>

        <!-- 页脚 -->
        <footer class="learn-footer">
          <router-link to="/category/sort" class="learn-cta">
            <span>开始动手实践</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </router-link>
        </footer>
      </main>
    </div>

    <!-- 移动端折叠按钮 -->
    <button class="toc-fab" :class="{ hidden: tocCollapsed }" @click="tocCollapsed = !tocCollapsed" title="切换目录">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <line x1="3" y1="6" x2="21" y2="6" />
        <line x1="3" y1="12" x2="21" y2="12" />
        <line x1="3" y1="18" x2="21" y2="18" />
      </svg>
    </button>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, nextTick } from 'vue'
import { useRoute, onBeforeRouteUpdate } from 'vue-router'
import { chapters } from '@/data/knowledgeData.js'

const route = useRoute()

function scrollToHash(hash) {
  if (!hash) return
  const rawId = hash.startsWith('#') ? hash.slice(1) : hash
  const el = document.getElementById(rawId)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    const secId = rawId.replace(/^section-/, '')
    const chId = rawId.replace(/^chapter-/, '')
    if (secId !== rawId) activeSection.value = secId
    if (chId !== rawId) activeChapter.value = chId
  }
}

const tocCollapsed = ref(false)
const activeChapter = ref('')
const activeSection = ref('')
const copiedCode = ref('')

const totalChapters = computed(() => chapters.length)
const totalSections = computed(() => chapters.reduce((s, c) => s + c.sections.length, 0))
const totalCodeBlocks = computed(() =>
  chapters.reduce((s, c) =>
    s + c.sections.reduce((ss, sec) =>
      ss + sec.content.filter(b => b.type === 'code').length, 0), 0)
)

function scrollToChapter(id) {
  const el = document.getElementById(`chapter-${id}`)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    activeChapter.value = id
  }
}

function scrollToSection(id) {
  const el = document.getElementById(`section-${id}`)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    activeSection.value = id
  }
}

let highlightTimer = null
function highlightCode() {
  if (highlightTimer) clearTimeout(highlightTimer)
  highlightTimer = setTimeout(() => {
    if (window.Prism) {
      window.Prism.highlightAllUnder(document.querySelector('.learn-content'))
    }
  }, 50)
}

function onScroll() {
  const sections = []
  chapters.forEach(ch => {
    ch.sections.forEach(sec => {
      const el = document.getElementById(`section-${sec.id}`)
      if (el) {
        const rect = el.getBoundingClientRect()
        if (rect.top < 180 && rect.bottom > 80) {
          sections.push({ chId: ch.id, secId: sec.id, top: rect.top })
        }
      }
    })
  })
  if (sections.length > 0) {
    const best = sections.reduce((a, b) => a.top > b.top ? a : b)
    activeChapter.value = best.chId
    activeSection.value = best.secId
  }
}

function copyCode(text) {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(() => {
      copiedCode.value = text
      setTimeout(() => { copiedCode.value = '' }, 1500)
    })
  } else {
    const ta = document.createElement('textarea')
    ta.value = text
    document.body.appendChild(ta)
    ta.select()
    document.execCommand('copy')
    document.body.removeChild(ta)
    copiedCode.value = text
    setTimeout(() => { copiedCode.value = '' }, 1500)
  }
}

onMounted(() => {
  nextTick(() => {
    highlightCode()
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    if (route.hash) {
      setTimeout(() => scrollToHash(route.hash), 120)
    }
  })
})

onBeforeRouteUpdate((to, from, next) => {
  next()
  if (to.hash) {
    nextTick(() => setTimeout(() => scrollToHash(to.hash), 60))
  }
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  if (highlightTimer) clearTimeout(highlightTimer)
})
</script>

<style scoped>
.learn-page {
  min-height: 100vh;
  background: var(--bg-page);
}

/* ============ 顶部 Hero ============ */
.learn-hero {
  background: var(--bg-panel);
  border-bottom: 1px solid var(--border-default);
  padding: 56px 32px 48px;
}
.learn-hero-inner {
  max-width: var(--content-max);
  margin: 0 auto;
}
.learn-title {
  font-family: var(--font-display);
  font-size: 34px;
  font-weight: 800;
  letter-spacing: -0.5px;
  color: var(--text-primary);
  margin: 6px 0 12px;
}
.learn-subtitle {
  font-size: 14px;
  color: var(--text-secondary);
  max-width: 640px;
  line-height: 1.7;
  margin: 0 0 28px;
}
.learn-meta {
  display: flex;
  align-items: center;
  gap: 24px;
  padding-top: 20px;
  border-top: 1px solid var(--border-default);
}
.meta-block {
  display: flex;
  align-items: baseline;
  gap: 8px;
}
.meta-num {
  font-size: 22px;
  font-weight: 700;
  color: var(--accent);
  font-family: var(--font-mono);
}
.meta-label {
  font-size: 12px;
  color: var(--text-muted);
}
.meta-divider {
  width: 1px;
  height: 18px;
  background: var(--border-default);
}

/* ============ 主体布局 ============ */
.learn-body {
  max-width: var(--content-max);
  margin: 0 auto;
  padding: 32px;
  display: flex;
  gap: 32px;
  align-items: flex-start;
}

/* ===== 左侧目录 ===== */
.learn-toc {
  flex-shrink: 0;
  width: 240px;
  position: sticky;
  top: calc(var(--header-height) + 16px);
  background: var(--bg-panel);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-card);
  box-shadow: var(--shadow-sm);
  max-height: calc(100vh - var(--header-height) - 64px);
  overflow: hidden;
  display: flex;
  flex-direction: column;
}
.learn-toc.collapsed {
  width: 0;
  min-width: 0;
  border: none;
  opacity: 0;
  pointer-events: none;
}
.toc-inner {
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
}
.toc-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 16px;
  border-bottom: 1px solid var(--border-default);
  background: var(--bg-elevated);
}
.toc-title {
  font-size: 11px;
  font-weight: 700;
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 1px;
}
.toc-toggle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border: none;
  background: transparent;
  color: var(--text-muted);
  border-radius: 4px;
  cursor: pointer;
  transition: all var(--transition-fast);
}
.toc-toggle:hover {
  background: var(--bg-panel);
  color: var(--accent);
}
.toc-list {
  flex: 1;
  overflow-y: auto;
  padding: 8px;
}
.toc-chapter { margin-bottom: 8px; }
.toc-chapter:last-child { margin-bottom: 0; }
.toc-ch-title {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 10px;
  cursor: pointer;
  border-radius: 6px;
  color: var(--text-primary);
  font-size: 13px;
  font-weight: 600;
  transition: all var(--transition-fast);
}
.toc-ch-title:hover {
  background: var(--bg-elevated);
}
.toc-ch-title.active {
  background: var(--accent-soft);
  color: var(--accent);
}
.toc-ch-icon {
  font-size: 10px;
  color: var(--text-muted);
  font-weight: 700;
}
.toc-ch-title.active .toc-ch-icon { color: var(--accent); }
.toc-sections {
  list-style: none;
  padding: 2px 0 4px 26px;
  margin: 0;
}
.toc-sec {
  padding: 5px 10px;
  font-size: 12px;
  color: var(--text-secondary);
  cursor: pointer;
  border-radius: 4px;
  transition: all var(--transition-fast);
  border-left: 2px solid transparent;
  margin-left: -2px;
}
.toc-sec:hover {
  color: var(--text-primary);
  background: var(--bg-elevated);
}
.toc-sec.active {
  color: var(--accent);
  border-left-color: var(--accent);
  background: var(--accent-soft);
}

/* ===== 右侧内容 ===== */
.learn-content {
  flex: 1;
  min-width: 0;
  max-width: calc(100% - 272px);
  transition: max-width var(--transition-base);
}
.learn-content.expanded {
  max-width: 100%;
}

/* ===== 章节 ===== */
.chapter {
  margin-bottom: 48px;
}
.chapter:last-of-type { margin-bottom: 24px; }
.chapter-header {
  display: flex;
  align-items: baseline;
  gap: 14px;
  padding-bottom: 14px;
  margin-bottom: 24px;
  border-bottom: 2px solid var(--border-default);
}
.chapter-idx {
  font-size: 13px;
  font-weight: 700;
  color: var(--accent);
  letter-spacing: 1px;
}
.chapter-title {
  font-family: var(--font-display);
  font-size: 24px;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0;
  letter-spacing: -0.3px;
}
.chapter-count {
  margin-left: auto;
  font-size: 11px;
  color: var(--text-muted);
}

/* ===== 小节 ===== */
.section-block {
  margin-bottom: 32px;
  scroll-margin-top: calc(var(--header-height) + 16px);
}
.section-block:last-child { margin-bottom: 0; }
.section-block-title {
  font-family: var(--font-display);
  font-size: 17px;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0 0 14px;
  padding-left: 10px;
  border-left: 3px solid var(--accent);
  line-height: 1.4;
}
.section-content {
  padding-left: 2px;
}

/* ===== 内容块 ===== */
.block-text {
  font-size: 14px;
  line-height: 1.85;
  color: var(--text-secondary);
  margin: 0 0 12px;
}
.block-text:last-child { margin-bottom: 0; }

.block-quote {
  margin: 16px 0;
  padding: 12px 18px;
  background: var(--accent-soft);
  border-left: 3px solid var(--accent);
  border-radius: 0 6px 6px 0;
  position: relative;
  display: flex;
  align-items: baseline;
  gap: 8px;
}
.quote-mark {
  font-family: var(--font-display);
  font-size: 26px;
  color: var(--accent);
  font-weight: 700;
  line-height: 1;
  opacity: 0.7;
}
.quote-text {
  font-size: 14px;
  color: var(--text-primary);
  font-weight: 500;
  font-style: italic;
}

.block-heading {
  font-family: var(--font-display);
  font-size: 14px;
  font-weight: 700;
  color: var(--text-primary);
  margin: 18px 0 8px;
  padding-left: 8px;
  border-left: 2px solid var(--border-strong);
}

.block-list {
  margin: 10px 0 12px;
  padding-left: 22px;
  list-style: none;
}
.block-list li {
  font-size: 14px;
  line-height: 1.8;
  color: var(--text-secondary);
  position: relative;
  padding-left: 4px;
}
.block-list li::before {
  content: '';
  position: absolute;
  left: -14px;
  top: 12px;
  width: 4px;
  height: 4px;
  background: var(--accent);
  border-radius: 50%;
}

/* ===== 表格 ===== */
.block-table-wrap {
  margin: 14px 0;
  overflow-x: auto;
  border: 1px solid var(--border-default);
  border-radius: 8px;
}
.block-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
}
.block-table th {
  background: var(--bg-elevated);
  padding: 10px 14px;
  text-align: left;
  font-weight: 600;
  color: var(--text-primary);
  border-bottom: 1px solid var(--border-default);
  white-space: nowrap;
}
.block-table td {
  padding: 9px 14px;
  color: var(--text-secondary);
  border-bottom: 1px solid var(--border-default);
}
.block-table tr:last-child td { border-bottom: none; }
.block-table tr:hover td { background: var(--bg-elevated); }
.block-table td:first-child {
  color: var(--text-primary);
  font-weight: 500;
}

/* ===== 代码块 ===== */
.block-code-wrap {
  margin: 14px 0;
  border: 1px solid var(--border-default);
  border-radius: 8px;
  overflow: hidden;
  background: var(--bg-page);
}
.code-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 12px;
  background: var(--bg-elevated);
  border-bottom: 1px solid var(--border-default);
}
.code-lang {
  font-size: 11px;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  font-weight: 600;
}
.code-copy {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 8px;
  background: transparent;
  border: 1px solid var(--border-default);
  border-radius: 4px;
  font-size: 11px;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.code-copy:hover {
  background: var(--bg-elevated);
  color: var(--accent);
  border-color: var(--accent);
}
.copy-text { font-size: 11px; }
.block-code {
  margin: 0;
  padding: 14px 16px;
  font-family: var(--font-mono);
  font-size: 13px;
  line-height: 1.6;
  overflow-x: auto;
  background: var(--bg-page) !important;
}
.block-code code {
  font-family: inherit !important;
  background: transparent !important;
}

/* ===== 页脚 CTA ===== */
.learn-footer {
  margin-top: 56px;
  padding: 32px;
  background: linear-gradient(135deg, var(--accent-soft) 0%, var(--bg-panel) 100%);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-card);
  text-align: center;
}
.learn-cta {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 22px;
  background: var(--accent);
  color: #fff;
  border-radius: var(--radius-button);
  font-size: 14px;
  font-weight: 600;
  text-decoration: none;
  transition: all var(--transition-fast);
}
.learn-cta:hover {
  background: var(--accent-hover);
  transform: translateX(2px);
}

/* ===== 移动端折叠按钮 ===== */
.toc-fab {
  display: none;
  position: fixed;
  bottom: 24px;
  right: 24px;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  background: var(--accent);
  color: #fff;
  border: none;
  box-shadow: var(--shadow-lg);
  cursor: pointer;
  z-index: 40;
  align-items: center;
  justify-content: center;
}
.toc-fab.hidden { display: none; }

/* ===== 响应式 ===== */
@media (max-width: 960px) {
  .learn-body {
    padding: 24px 20px;
    gap: 20px;
  }
  .learn-toc {
    width: 200px;
  }
  .learn-content {
    max-width: calc(100% - 220px);
  }
}
@media (max-width: 768px) {
  .learn-hero {
    padding: 40px 20px 32px;
  }
  .learn-title { font-size: 26px; }
  .learn-meta { flex-wrap: wrap; gap: 16px; }
  .learn-body {
    padding: 20px 16px;
    flex-direction: column;
    gap: 0;
  }
  .learn-toc {
    position: relative;
    top: 0;
    width: 100%;
    max-height: 0;
    border: none;
    margin-bottom: 0;
  }
  .learn-toc.collapsed {
    width: 100%;
    opacity: 0;
    max-height: 0;
  }
  .learn-toc:not(.collapsed) {
    max-height: 400px;
    margin-bottom: 20px;
  }
  .learn-content,
  .learn-content.expanded {
    max-width: 100%;
  }
  .toc-fab { display: flex; }
  .chapter-title { font-size: 20px; }
  .section-block-title { font-size: 15px; }
  .block-text { font-size: 13px; }
  .block-table { font-size: 12px; }
  .block-table th, .block-table td { padding: 7px 10px; }
}
</style>
