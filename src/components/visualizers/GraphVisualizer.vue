<!-- 组件：components/visualizers/GraphVisualizer.vue
     图类可视化容器（Cytoscape 画布） -->
<template>
  <div class="graph-visualizer">
    <div ref="cyContainer" class="cy-container"></div>
    <div v-if="!loaded" class="graph-loading">加载图可视化引擎...</div>
    <!-- 状态信息浮层：显示 dist/prev/visited/queue 等算法状态变量 -->
    <div v-if="stateInfo && stateInfo.rows?.length" class="graph-state-overlay">
      <div class="graph-state-title">{{ stateInfo.title || '状态' }}</div>
      <div v-for="(row, i) in stateInfo.rows" :key="i" class="graph-state-row">
        <span class="graph-state-label">{{ row.label }}</span>
        <span class="graph-state-value text-mono">{{ row.value }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, nextTick } from 'vue'

const props = defineProps({
  config: { type: Object, default: () => ({}) },
  onCyReady: { type: Function, default: null },
  stateInfo: { type: Object, default: null }
})

const cyContainer = ref(null)
const loaded = ref(false)
let cy = null

onMounted(() => { loadCy() })

onUnmounted(() => {
  if (cy) { cy.destroy(); cy = null }
})

function loadCytoscape() {
  return new Promise((resolve) => {
    if (window.cytoscape) { resolve(window.cytoscape); return }
    const script = document.createElement('script')
    script.src = '/libs/cytoscape.min.js'
    script.onload = () => resolve(window.cytoscape)
    document.head.appendChild(script)
  })
}

async function loadCy() {
  const cytoscape = await loadCytoscape()
  if (!cytoscape || !cyContainer.value) return
  await nextTick()

  const defaultElements = [
    { data: { id: 'v1' } }, { data: { id: 'v2' } }, { data: { id: 'v3' } },
    { data: { id: 'v4' } }, { data: { id: 'v5' } }, { data: { id: 'v6' } },
    { data: { id: 'e1', source: 'v1', target: 'v6', weight: '14' } },
    { data: { id: 'e2', source: 'v1', target: 'v2', weight: '7' } },
    { data: { id: 'e3', source: 'v1', target: 'v3', weight: '9' } },
    { data: { id: 'e4', source: 'v2', target: 'v4', weight: '15' } },
    { data: { id: 'e5', source: 'v3', target: 'v6', weight: '2' } },
    { data: { id: 'e6', source: 'v3', target: 'v4', weight: '11' } },
    { data: { id: 'e7', source: 'v6', target: 'v5', weight: '9' } },
    { data: { id: 'e8', source: 'v4', target: 'v5', weight: '6' } }
  ]

  const defaultStyle = [
    { selector: 'node', style: { 'background-color': '#4a5260', 'label': 'data(id)', 'color': '#eceef2', 'font-size': '12px', 'border-color': '#7a8290', 'border-width': 1 } },
    { selector: 'edge', style: { 'content': 'data(weight)', 'width': 2, 'line-color': '#b0b8c4', 'target-arrow-color': '#b0b8c4', 'target-arrow-shape': 'triangle', 'curve-style': 'bezier', 'color': '#d0d6e0', 'font-size': '10px' } }
  ]

  cy = cytoscape({
    container: cyContainer.value,
    elements: props.config.elements || defaultElements,
    style: props.config.style || defaultStyle,
    layout: props.config.layout || { name: 'grid', rows: 2 }
  })

  loaded.value = true
  if (props.onCyReady) props.onCyReady(cy)
}

defineExpose({ getCy: () => cy })
</script>

<style scoped>
.graph-visualizer { width: 100%; height: 100%; position: relative; }
.cy-container { width: 100%; height: 100%; min-height: 300px; background: rgba(52, 57, 70, 0.82); transition: background 0.3s ease; }
html.theme-dark .cy-container { background: rgba(28, 32, 40, 0.5); }
.graph-loading { position: absolute; top: 50%; left: 50%; transform: translate(-50%,-50%); color: #9da3ae; font-size: 14px; }
/* 状态信息浮层：固定在画布左下角，半透明深色背景 */
.graph-state-overlay {
  position: absolute; left: 8px; bottom: 8px; max-width: 70%;
  padding: 8px 12px; border-radius: 6px;
  background: rgba(17, 19, 24, 0.92); border: 1px solid #2b303a;
  font-size: 12px; line-height: 1.6; color: #eceef2;
  pointer-events: none; backdrop-filter: blur(4px);
}
.graph-state-title { font-weight: 600; color: #69c3b5; margin-bottom: 4px; font-size: 11px; }
.graph-state-row { display: flex; gap: 8px; align-items: baseline; }
.graph-state-label { color: #9da3ae; min-width: 48px; font-size: 11px; }
.graph-state-value { color: #eceef2; word-break: break-all; }
</style>
