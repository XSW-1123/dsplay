<!-- 组件：components/common/BubbleSortDemo.vue
     首页冒泡排序演示（独立 p5 动画） -->
<template>
  <div class="demo-window">
    <!-- 顶部窗口栏 -->
    <div class="demo-titlebar">
      <div class="demo-dots">
        <span class="dot dot-red"></span>
        <span class="dot dot-yellow"></span>
        <span class="dot dot-green"></span>
      </div>
      <div class="demo-title">bubble_sort.java — DSPlay</div>
      <div class="demo-titlebar-right">
        <span class="demo-tag">演示</span>
      </div>
    </div>

    <!-- 主体：左侧可视化 + 右侧代码 -->
    <div class="demo-body">
      <!-- 左侧：数组可视化 -->
      <div class="demo-vis">
        <div class="demo-vis-header">
          <span class="demo-section-title">数组状态</span>
          <span class="demo-step">步骤 {{ stepIndex + 1 }} / {{ steps.length }}</span>
        </div>
        <div class="demo-bars">
          <div
            v-for="(val, i) in current.array"
            :key="i"
            class="bar"
            :class="barClass(i)"
            :style="{ height: (val / maxVal * 100) + '%' }"
          >
            <span class="bar-value">{{ val }}</span>
            <span class="bar-idx">{{ i }}</span>
          </div>
        </div>
        <div class="demo-state">
          <div class="state-row">
            <span class="state-label">i</span>
            <span class="state-val">{{ current.i ?? '—' }}</span>
          </div>
          <div class="state-row">
            <span class="state-label">j</span>
            <span class="state-val">{{ current.j ?? '—' }}</span>
          </div>
          <div class="state-row">
            <span class="state-label">已排序</span>
            <span class="state-val">{{ current.sorted ?? 0 }}</span>
          </div>
          <div class="state-row">
            <span class="state-label">操作</span>
            <span class="state-val" :class="stateColor">{{ current.action || '—' }}</span>
          </div>
        </div>
      </div>

      <!-- 右侧：代码 -->
      <div class="demo-code">
        <div class="demo-code-header">
          <span class="demo-section-title">代码同步</span>
          <span class="demo-tag">Java</span>
        </div>
        <pre class="code-block"><code v-for="(line, i) in codeLines" :key="i" :class="{ 'code-line-active': current.lineNumber === i + 1 }"><span class="line-num">{{ i + 1 }}</span><span class="line-text">{{ line }}</span></code></pre>
      </div>
    </div>

    <!-- 底部：控制栏 -->
    <div class="demo-controls">
      <button class="ctrl-btn" title="重置" @click="reset">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="1 4 1 10 7 10" />
          <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
        </svg>
        重置
      </button>
      <button class="ctrl-btn" title="上一步" :disabled="stepIndex === 0" @click="prev">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>
      <button v-if="!playing" class="ctrl-btn ctrl-primary" @click="play">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
          <polygon points="5 3 19 12 5 21 5 3" />
        </svg>
        播放
      </button>
      <button v-else class="ctrl-btn ctrl-primary" @click="pause">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
          <rect x="6" y="4" width="4" height="16" />
          <rect x="14" y="4" width="4" height="16" />
        </svg>
        暂停
      </button>
      <button class="ctrl-btn" title="下一步" :disabled="stepIndex >= steps.length - 1" @click="next">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </button>
      <div class="ctrl-divider"></div>
      <div class="speed-control">
        <span class="speed-label">速度</span>
        <input type="range" min="200" max="1400" step="100" v-model.number="speedMs" class="speed-range" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'

// 冒泡排序代码（与步骤同步）
const codeLines = [
  'void bubbleSort(int[] a) {',
  '  for (int i = 0; i < a.length - 1; i++) {',
  '    for (int j = 0; j < a.length - 1 - i; j++) {',
  '      if (a[j] > a[j + 1]) {',
  '        int t = a[j];',
  '        a[j] = a[j + 1];',
  '        a[j + 1] = t;',
  '      }',
  '    }',
  '  }',
  '}',
]

// 初始数组
const initialArray = [5, 2, 8, 1, 6, 3, 7, 4]
const maxVal = computed(() => Math.max(...initialArray))

// 生成步骤
function generateSteps(arr) {
  const steps = []
  const a = [...arr]
  const n = a.length
  steps.push({ array: [...a], i: null, j: null, sorted: 0, action: 'init', lineNumber: 1 })
  for (let i = 0; i < n - 1; i++) {
    steps.push({ array: [...a], i, j: null, sorted: i, action: `i=${i}`, lineNumber: 2 })
    let swapped = false
    for (let j = 0; j < n - 1 - i; j++) {
      steps.push({ array: [...a], i, j, sorted: i, action: 'compare', lineNumber: 3 })
      steps.push({ array: [...a], i, j, sorted: i, action: 'compare', lineNumber: 4 })
      if (a[j] > a[j + 1]) {
        steps.push({ array: [...a], i, j, sorted: i, action: 'swap-start', lineNumber: 5 })
        const t = a[j]; a[j] = a[j + 1]; a[j + 1] = t
        swapped = true
        steps.push({ array: [...a], i, j, sorted: i, action: 'swap-done', lineNumber: 6 })
        steps.push({ array: [...a], i, j, sorted: i, action: 'swap-done', lineNumber: 7 })
      }
    }
    if (!swapped) break
  }
  steps.push({ array: [...a], i: null, j: null, sorted: n, action: 'done', lineNumber: 11 })
  return steps
}

const steps = ref(generateSteps(initialArray))
const stepIndex = ref(0)
const playing = ref(false)
const speedMs = ref(700)
let timer = null

const current = computed(() => steps.value[stepIndex.value] || steps.value[0])

function barClass(i) {
  const c = current.value
  if (c.sorted && i >= c.array.length - c.sorted) return 'bar-sorted'
  if (c.i !== null && i === c.array.length - 1 - c.i) return 'bar-bound'
  if (c.j !== null && (i === c.j || i === c.j + 1)) {
    if (c.action === 'swap-done') return 'bar-swap'
    return 'bar-compare'
  }
  return ''
}

const stateColor = computed(() => {
  const a = current.value.action
  if (a === 'compare') return 'state-compare'
  if (a === 'swap-start' || a === 'swap-done') return 'state-swap'
  if (a === 'done') return 'state-done'
  return ''
})

function play() {
  if (stepIndex.value >= steps.value.length - 1) stepIndex.value = 0
  playing.value = true
  timer = setInterval(() => {
    if (stepIndex.value < steps.value.length - 1) {
      stepIndex.value++
    } else {
      pause()
    }
  }, speedMs.value)
}
function pause() {
  playing.value = false
  if (timer) { clearInterval(timer); timer = null }
}
function next() {
  if (stepIndex.value < steps.value.length - 1) stepIndex.value++
}
function prev() {
  if (stepIndex.value > 0) stepIndex.value--
}
function reset() {
  pause()
  stepIndex.value = 0
}

watch(speedMs, () => {
  if (playing.value) {
    pause()
    play()
  }
})

onMounted(() => {
  // 自动播放首次
  setTimeout(() => play(), 800)
})
onUnmounted(() => pause())
</script>

<style scoped>
.demo-window {
  background: var(--bg-panel);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-card);
  box-shadow: var(--shadow-md);
  overflow: hidden;
  font-family: var(--font-ui);
}

/* 顶部窗口栏 */
.demo-titlebar {
  display: flex;
  align-items: center;
  height: 36px;
  padding: 0 12px;
  background: var(--bg-elevated);
  border-bottom: 1px solid var(--border-default);
}
.demo-dots { display: flex; gap: 6px; }
.dot {
  width: 11px; height: 11px; border-radius: 50%;
  border: 1px solid rgba(0, 0, 0, 0.15);
}
.dot-red { background: #d97b72; }
.dot-yellow { background: #e3b866; }
.dot-green { background: #69b98b; }
.demo-title {
  flex: 1;
  text-align: center;
  font-family: var(--font-mono);
  font-size: 12px;
  color: var(--text-muted);
}
.demo-tag {
  font-size: 10px;
  padding: 1px 6px;
  background: var(--accent-soft);
  color: var(--accent);
  border: 1px solid rgba(37, 99, 235, 0.3);
  border-radius: 4px;
  font-weight: 500;
}

/* 主体 */
.demo-body {
  display: grid;
  grid-template-columns: 1fr 320px;
  min-height: 320px;
}

/* 左侧可视化 */
.demo-vis {
  padding: 16px 18px;
  border-right: 1px solid var(--border-default);
  display: flex;
  flex-direction: column;
  background:
    radial-gradient(ellipse 300px 200px at 50% 40%, rgba(37, 99, 235, 0.025) 0%, transparent 70%),
    linear-gradient(180deg, #F2F3F5 0%, #EAECEF 100%);
  position: relative;
}
.demo-vis::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(0, 0, 0, 0.015) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 0, 0, 0.015) 1px, transparent 1px);
  background-size: 24px 24px;
  pointer-events: none;
}
.demo-vis > * { position: relative; z-index: 1; }
.demo-vis-header, .demo-code-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;
}
.demo-section-title {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.6px;
  text-transform: uppercase;
  color: var(--text-muted);
}
.demo-step {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--text-secondary);
}
.demo-bars {
  flex: 1;
  display: flex;
  align-items: flex-end;
  gap: 6px;
  padding: 8px 0 12px;
  min-height: 180px;
}
.bar {
  flex: 1;
  position: relative;
  background: var(--state-default);
  border-radius: 3px 3px 0 0;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  transition: background 200ms var(--ease-out), transform 200ms var(--ease-out);
  min-height: 30px;
}
.bar-compare { background: var(--state-compare); }
.bar-swap { background: var(--state-swap); }
.bar-sorted { background: var(--state-done); }
.bar-bound { background: var(--state-current); }
.bar-value {
  position: absolute;
  top: -18px;
  font-size: 11px;
  color: var(--text-secondary);
  font-family: var(--font-mono);
}
.bar-idx {
  position: absolute;
  bottom: -16px;
  font-size: 10px;
  color: var(--text-muted);
  font-family: var(--font-mono);
}

/* 状态变量 */
.demo-state {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 6px 12px;
  padding: 10px 0 0;
  border-top: 1px solid var(--border-default);
}
.state-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 11px;
  font-family: var(--font-mono);
}
.state-label { color: var(--text-muted); }
.state-val { color: var(--text-primary); }
.state-compare { color: var(--state-compare); }
.state-swap { color: var(--state-swap); }
.state-done { color: var(--state-done); }

/* 右侧代码 */
.demo-code {
  padding: 16px 18px;
  background: var(--bg-page);
}
.code-block {
  font-family: var(--font-mono);
  font-size: 12px;
  line-height: 1.7;
  margin: 0;
}
.code-block code {
  display: block;
  padding: 1px 8px 1px 0;
  border-radius: 3px;
  transition: background 160ms var(--ease-out);
}
.code-line-active {
  background: var(--accent-soft);
  border-left: 2px solid var(--accent);
  padding-left: 6px;
}
.line-num {
  display: inline-block;
  width: 22px;
  text-align: right;
  color: var(--text-muted);
  padding-right: 10px;
  user-select: none;
}
.line-text {
  color: var(--text-primary);
  white-space: pre;
}
.code-line-active .line-text { color: var(--accent-hover); }

/* 控制栏 */
.demo-controls {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 14px;
  background: var(--bg-elevated);
  border-top: 1px solid var(--border-default);
}
.ctrl-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 10px;
  font-size: 12px;
  font-weight: 500;
  border: 1px solid var(--border-default);
  background: var(--bg-panel);
  color: var(--text-secondary);
  border-radius: var(--radius-button);
  transition: all var(--transition-fast);
}
.ctrl-btn:hover:not(:disabled) {
  background: var(--bg-elevated);
  color: var(--text-primary);
  border-color: var(--border-strong);
}
.ctrl-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
.ctrl-btn:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 1px;
}
.ctrl-primary {
  background: var(--accent);
  color: #ffffff;
  border-color: var(--accent);
  font-weight: 600;
}
.ctrl-primary:hover:not(:disabled) {
  background: var(--accent-hover);
  border-color: var(--accent-hover);
  color: #ffffff;
}
.ctrl-divider {
  width: 1px;
  height: 20px;
  background: var(--border-default);
  margin: 0 4px;
}
.speed-control {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-left: auto;
}
.speed-label {
  font-size: 11px;
  color: var(--text-muted);
  font-family: var(--font-mono);
}
.speed-range {
  width: 100px;
  height: 4px;
  padding: 0;
  border: none;
  background: var(--border-default);
  border-radius: 2px;
  accent-color: var(--accent);
}
.speed-range:focus { box-shadow: none; }

/* 响应式 */
@media (max-width: 768px) {
  .demo-body {
    grid-template-columns: 1fr;
  }
  .demo-vis {
    border-right: none;
    border-bottom: 1px solid var(--border-default);
  }
  .demo-bars {
    min-height: 140px;
  }
  .demo-code {
    max-height: 240px;
    overflow-y: auto;
  }
  .speed-control {
    margin-left: 0;
    width: 100%;
    margin-top: 6px;
  }
  .demo-controls {
    flex-wrap: wrap;
  }
}
</style>
