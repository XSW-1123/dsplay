<!-- 组件：views/VisualizerPage.vue
     可视化页（核心）：参数/操作/画布/理论代码翻转卡片/帧控制 -->
<template>
  <div class="visualizer-page" @keydown="handleKeydown" tabindex="0">
    <!-- 顶部：算法信息栏 -->
    <header class="vis-header">
      <div class="vis-header-inner">
        <div class="vis-header-left">
          <div class="breadcrumb">
            <router-link to="/" class="bc-link">DSPlay</router-link>
            <span class="bc-sep">/</span>
            <router-link :to="`/category/${category}`" class="bc-link">{{ catTitle }}</router-link>
            <span class="bc-sep">/</span>
            <span class="bc-current">{{ config?.title || '加载中...' }}</span>
          </div>
          <h1 class="vis-title">
            {{ config?.title || '加载中...' }}
            <span class="vis-en">{{ algorithmEnName }}</span>
          </h1>
          <div class="vis-meta">
            <span v-if="complexity.time" class="meta-item">
              <span class="meta-label">时间</span>
              <span class="meta-value text-mono">{{ complexity.time }}</span>
            </span>
            <span v-if="complexity.space" class="meta-item">
              <span class="meta-label">空间</span>
              <span class="meta-value text-mono">{{ complexity.space }}</span>
            </span>
            <span class="meta-item">
              <span class="meta-label">类型</span>
              <span class="meta-value text-mono">{{ visualizerType }}</span>
            </span>
            <a v-if="leetcodeUrl" :href="leetcodeUrl" class="meta-leetcode" target="_blank" rel="noopener noreferrer" title="前往 LeetCode 练习原题">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                <path d="M13.483 0a1.5 1.5 0 0 0-1.04.446L8.21 4.69a1.5 1.5 0 0 0-.398 1.04V21.95c0 .478.234.93.605 1.21l.094.063a1.5 1.5 0 0 0 .797.229h7.18a1.5 1.5 0 0 0 1.497-1.5V6.69c0-.4-.158-.78-.44-1.06l-3.99-3.99a1.5 1.5 0 0 0-1.06-.44z"/>
                <path d="M9 7.5h6v9H9z" opacity=".2"/>
                <path d="M9 7.5h6v1.2H9zm0 3.9h6v1.2H9zm0 3.9h6v1.2H9z" opacity=".5"/>
              </svg>
              LeetCode {{ leetcodeNo }}
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M7 17L17 7M7 7h10v10" />
              </svg>
            </a>
          </div>
        </div>
        <div class="vis-header-right">
          <button class="btn btn-ghost vis-random" @click="randomData" title="随机生成数据 (R)">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="23 4 23 10 17 10" />
              <polyline points="1 20 1 14 7 14" />
              <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
            </svg>
            随机
          </button>
        </div>
      </div>
    </header>

    <!-- 主体三栏布局 -->
    <div class="vis-body">
      <!-- 左侧：参数 + 操作 -->
      <aside class="vis-left">
        <section class="panel">
          <header class="panel-header">
            <h3 class="panel-title">参数设置</h3>
          </header>
          <div class="panel-body">
            <ParamPanel v-if="visualizerType !== 'graph'" :params="paramInputs"
              @update:param="updateParam" @save="saveParams" @reset="resetParams" />
            <p v-else class="panel-empty">图算法使用内置示例图。</p>
          </div>
        </section>

        <section class="panel">
          <header class="panel-header">
            <h3 class="panel-title">操作</h3>
          </header>
          <div class="panel-body">
            <div class="action-bar">
              <template v-for="(action, idx) in currentActions" :key="idx">
                <input
                  v-if="action.type === 'input'"
                  :value="inputModels[action.model]"
                  @input="inputModels[action.model] = $event.target.value"
                  :placeholder="action.placeholder"
                  :type="action.inputType || 'text'"
                  :style="action.width ? { width: action.width + 'px' } : null"
                />
                <button v-else @click="callAction(action)" class="action-btn-tip" :data-tip="BUTTON_TIPS[action.label]">
                  {{ action.label }}
                </button>
              </template>
            </div>
          </div>
        </section>

        <section v-if="config?.legend?.length" class="panel">
          <header class="panel-header">
            <h3 class="panel-title">颜色图例</h3>
          </header>
          <div class="panel-body">
            <ColorLegend :items="config?.legend || []" />
          </div>
        </section>
      </aside>

      <!-- 中间：可视化 -->
      <main class="vis-center">
        <div class="vis-canvas-wrap">
          <ArrayVisualizer v-if="isArrayType || ['hashtable','cacheline','lock','nqueens','sudoku'].includes(visualizerType)" :key="algorithmKey" ref="visRef" :drawInstance="drawInstance"
            @ready="(p) => onP5Ready(p, visualizerType)" />
          <LinkedListVisualizer v-else-if="isLinkedListType" :key="algorithmKey" ref="visRef" :drawInstance="drawInstance"
            @ready="(p) => onP5Ready(p, 'linkedlist')" />
          <TreeVisualizer v-else-if="isTreeType" :key="algorithmKey" ref="visRef" :drawInstance="drawInstance"
            :diameter="currentParams.DIAMETER || 50" @ready="(p) => onP5Ready(p, 'tree')" />
          <GraphVisualizer v-else-if="visualizerType === 'graph'" :key="algorithmKey" ref="visRef"
            :config="graphConfig" :onCyReady="onGraphReady" :stateInfo="graphStateInfo" />
          <div v-else class="vis-placeholder">未知可视化类型: {{ visualizerType }}</div>
        </div>
      </main>

      <!-- 理论/代码翻转卡片（同一区域，点击翻转切换） -->
      <aside class="vis-flip">
        <div class="flip-card" :class="{ flipped: !showTheory }">
          <!-- 正面：理论 -->
          <div class="flip-face flip-front">
            <section v-if="knowledge" class="panel panel-theory">
              <header class="panel-header">
                <h3 class="panel-title">理论</h3>
                <button class="panel-toggle flip-btn" @click="flipToCode" title="翻转到代码">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="16 18 22 12 16 6" />
                    <polyline points="8 6 2 12 8 18" />
                  </svg>
                  <span>代码</span>
                </button>
              </header>
              <div class="panel-body theory-body">
                <p class="theory-summary">{{ knowledge.summary }}</p>
                <div v-if="knowledge.keyPoints?.length" class="theory-points">
                  <div v-for="(pt, i) in knowledge.keyPoints" :key="i" class="theory-point">
                    <span class="theory-bullet"></span>
                    <span>{{ pt }}</span>
                  </div>
                </div>
                <div class="theory-complexity">
                  <span class="theory-label">复杂度</span>
                  <span class="theory-val text-mono">{{ knowledge.complexity }}</span>
                </div>
                <div v-if="knowledge.relatedChapters?.length" class="theory-related">
                  <span class="theory-label">相关章节</span>
                  <div class="theory-chips">
                    <router-link
                      v-for="chId in knowledge.relatedChapters"
                      :key="chId"
                      :to="{ path: '/learn', hash: `#section-${chId}` }"
                      class="theory-chip"
                    >
                      {{ chapterTitle(chId) }}
                    </router-link>
                  </div>
                </div>
              </div>
            </section>
            <section v-else class="panel">
              <header class="panel-header">
                <h3 class="panel-title">理论</h3>
              </header>
              <div class="panel-body">
                <p class="panel-empty">文档未收录此知识点</p>
              </div>
            </section>
          </div>
          <!-- 反面：代码+状态 -->
          <div class="flip-face flip-back">
            <section class="panel panel-code">
              <header class="panel-header">
                <h3 class="panel-title">代码</h3>
                <button class="panel-toggle flip-btn" @click="flipToTheory" title="翻转到理论">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="16 18 22 12 16 6" />
                    <polyline points="8 6 2 12 8 18" />
                  </svg>
                  <span>理论</span>
                </button>
              </header>
              <div class="panel-body" v-show="showCode">
                <CodePanel :code="localCode" :lineNumber="currentLine" :visible="showCode" :description="currentStepDesc" @update:code="updateCode" />
              </div>
            </section>

            <section class="panel">
              <header class="panel-header">
                <h3 class="panel-title">状态</h3>
              </header>
              <div class="panel-body">
                <div class="state-list">
                  <div class="state-item">
                    <span class="state-key">帧</span>
                    <span class="state-val text-mono">{{ unifiedFrame + 1 }} / {{ unifiedTotal || 0 }}</span>
                  </div>
                  <div class="state-item">
                    <span class="state-key">行号</span>
                    <span class="state-val text-mono">{{ currentLine || '—' }}</span>
                  </div>
                  <div class="state-item">
                    <span class="state-key">播放中</span>
                    <span class="state-val text-mono" :class="{ 'state-on': unifiedPlaying }">{{ unifiedPlaying ? '是' : '否' }}</span>
                  </div>
                  <div v-if="currentStepDesc" class="state-desc">
                    {{ currentStepDesc }}
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </aside>
    </div>

    <!-- 底部固定控制栏 -->
    <footer v-if="showFrameControls" class="vis-footer">
      <FrameControls
        :currentFrame="unifiedFrame"
        :totalFrames="unifiedTotal"
        :keyframes="unifiedKeyframes"
        :isPlaying="unifiedPlaying"
        :codeVisible="showCode"
        :speed="animSpeed"
        @play="play" @pause="pause" @stop="stop"
        @prev="prev" @next="next" @goto="goTo"
        @toggleCode="toggleCode"
        @changeSpeed="onSpeedChange"
      />
    </footer>

    <!-- 代码联动提示 -->
    <transition name="fade">
      <div v-if="toastMsg" class="vis-toast" :class="`toast-${toastType}`">
        <svg v-if="toastType === 'success'" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="20 6 9 17 4 12" />
        </svg>
        <svg v-else-if="toastType === 'warn'" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
          <line x1="12" y1="9" x2="12" y2="13" />
          <line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
        <svg v-else width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="16" x2="12" y2="12" />
          <line x1="12" y1="8" x2="12.01" y2="8" />
        </svg>
        <span>{{ toastMsg }}</span>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, reactive, computed, watch, nextTick } from 'vue'
import { useRoute } from 'vue-router'
import { algorithmConfigs, menuData } from '@/data/menu.js'
import { EN_NAMES, COMPLEXITY, PARAM_LABELS, INTERACTIVE_ONLY, ALGORITHM_ACTIONS, BUTTON_TIPS, LEETCODE_LINKS } from '@/data/algorithmMeta.js'
import { algorithmKnowledge, chapters } from '@/data/knowledgeData.js'
import { Draw } from '@/core/Draw.js'
import { loadOptions, saveOptions, removeOptions } from '@/core/storage.js'
import { useAlgorithmOps } from '@/composables/useAlgorithmOps.js'
import FrameControls from '@/components/common/FrameControls.vue'
import CodePanel from '@/components/common/CodePanel.vue'
import ColorLegend from '@/components/common/ColorLegend.vue'
import ParamPanel from '@/components/common/ParamPanel.vue'
import ArrayVisualizer from '@/components/visualizers/ArrayVisualizer.vue'
import LinkedListVisualizer from '@/components/visualizers/LinkedListVisualizer.vue'
import TreeVisualizer from '@/components/visualizers/TreeVisualizer.vue'
import GraphVisualizer from '@/components/visualizers/GraphVisualizer.vue'

const route = useRoute()
const algorithmKey = computed(() => route.params.key)
const config = computed(() => algorithmConfigs[algorithmKey.value])
const localCode = ref('')
watch(() => config.value?.code, (v) => { localCode.value = v || '' }, { immediate: true })
const toastMsg = ref('')
const toastType = ref('info')
let toastTimer = null
function showToast(msg, type = 'info') {
  toastMsg.value = msg
  toastType.value = type
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => { toastMsg.value = '' }, 3500)
}
function updateCode(v) {
  localCode.value = v
  if (!config.value) return
  const params = currentParams.value
  const isArrayAlgo = config.value.visualizerType === 'array'
  if (!isArrayAlgo || !params.data) {
    showToast('代码已保存（当前算法动画不支持代码联动）', 'info')
    return
  }
  const patterns = [
    /\/\/\s*data\s*[:：]\s*\[([^\]]+)\]/i,
    /\/\/\s*测试数据\s*[:：]\s*\[([^\]]+)\]/i,
    /\{\s*(\d+\s*(?:,\s*\d+\s*){2,})\s*\}/,
    /\[\s*(\d+\s*(?:,\s*\d+\s*){2,})\s*\]/,
  ]
  let extractedArr = null
  for (const pat of patterns) {
    const m = v.match(pat)
    if (m) {
      const nums = m[1].split(',').map(s => parseInt(s.trim(), 10)).filter(n => !isNaN(n))
      if (nums.length >= 2) { extractedArr = nums; break }
    }
  }
  if (extractedArr) {
    if (extractedArr.length >= 3 && extractedArr.length <= 20) {
      params.data = extractedArr
      saveOptions(algorithmKey.value, params)
      showToast(`检测到数组 [${extractedArr.join(', ')}]，已同步重置动画`, 'success')
      setTimeout(() => window.location.reload(), 2000)
    } else {
      showToast('数组长度需在 3-20 之间，动画未改变', 'warn')
    }
  } else {
    showToast('代码已保存。如需改变动画数据，请在代码中添加 // data: [9,8,7,6,5] 或在左侧参数面板修改', 'info')
  }
}
const category = computed(() => config.value?.category || '')
const catTitle = computed(() => {
  const cat = menuData.find(c => c.key === category.value)
  return cat ? `${cat.icon} ${cat.title}` : category.value
})
const visualizerType = computed(() => config.value?.visualizerType || 'array')
const isArrayType = computed(() => visualizerType.value === 'array')
const isLinkedListType = computed(() => visualizerType.value === 'linkedlist')
const isTreeType = computed(() => visualizerType.value === 'tree')

const algorithmEnName = computed(() => EN_NAMES[algorithmKey.value] || '')
const complexity = computed(() => COMPLEXITY[algorithmKey.value] || { time: '', space: '' })
const showFrameControls = computed(() => !INTERACTIVE_ONLY.has(algorithmKey.value))

// LeetCode 原题链接：仅当当前算法 key 在 LEETCODE_LINKS 中时显示
const leetcodeUrl = computed(() => LEETCODE_LINKS[algorithmKey.value] || '')
const leetcodeNo = computed(() => {
  const key = algorithmKey.value
  if (!key.startsWith('leetcode_')) return ''
  return key.replace('leetcode_', '')
})

const drawInstance = ref(new Draw(300))
const currentFrame = ref(0)
const isPlaying = ref(false)
const showCode = ref(true)
const showTheory = ref(true)
const currentLine = ref(0)
const currentStepDesc = ref('')
const visRef = ref(null)
const currentParams = ref({})
const graphConfig = ref({})

const knowledge = computed(() => algorithmKnowledge[algorithmKey.value] || null)

const sectionMap = computed(() => {
  const m = {}
  chapters.forEach(ch => ch.sections.forEach(sec => { m[sec.id] = sec.title }))
  return m
})
function chapterTitle(id) {
  return sectionMap.value[id] || id
}
function toggleTheory() {
  showTheory.value = !showTheory.value
}
function flipToCode() {
  showTheory.value = false
  showCode.value = true
}
function flipToTheory() {
  showTheory.value = true
}
const animSpeed = ref(300)

// 通用辅助：重置 Draw 实例并绑定帧回调
function prepareDraw() {
  drawInstance.value = new Draw(animSpeed.value)
  drawInstance.value.onFrameChange = (idx) => { currentFrame.value = idx }
}
// 通用辅助：从第一帧开始自动播放
function playFromStart() {
  currentFrame.value = 0
  isPlaying.value = true
  drawInstance.value.play()
}

// 注入算法 Ops composable
const ops = useAlgorithmOps({
  drawInstance, currentParams, algorithmKey, config,
  currentLine, currentStepDesc, prepareDraw, playFromStart, localCode
})

// 解构到模板作用域
const {
  onP5Ready, onGraphReady, runGraphAlgo, resetGraph,
  hashtableOp, linkedListOp, lruOp,
  dynArrayOp, heapOp, bstOp, avlOp, rbOp, fibOp, fibShowDuplicateOp, huffmanOp, binaryOp,
  runTreeOp, resetTree,
  doublyLinkedOp, floydCycleOp, twothreeOp, btreeOp,
  cacheLineOp, lockOp,
  threeSumOp, trapRainOp, slidingWindowOp, nQueensOp,
  lfuOp, minStackOp, skipListOp, twitterOp,
  fourSumOp, twoSumOp, moveZeroesOp, longestCommonPrefixOp, minWindowOp,
  stockOp, medianFinderOp, permuteUniqueOp, combinationSumOp, combineOp,
  sudokuOp, treeLeetCodeOp,
  knapsack01Op, knapsackCompleteOp, coinChangeOp, coinChange518Op, uniquePathsOp,
  unionFindOp, hanoiOp, validParenthesesOp, maxDepthOp,
  reverseListOp, mergeListOp, cycleListOp, stackQueueOp, queueStackOp,
  buildTreeOp, minDepthOp, countingSortOp, bucketSortOp, radixSortOp,
  listInputVal, listInsertIdx, listRemoveIdx,
  lruKey, lruValue, dynArrayVal, dynArrayIdx, heapVal,
  bstVal, avlVal, rbVal, dllInputVal, dllInsertIdx, dllRemoveIdx,
  ttVal, btreeVal, htKey, htValue, htData, htConflictBegin,
  lfuKey, lfuValue, minStackVal, skipListVal,
  twUserId, twTweetId, twFollower, twFollowee,
  ufX, ufY,
  graphStateInfo,
  graphFrames, graphFrameIdx, graphPlaying,
  graphPlay, graphPause, graphStop, graphPrev, graphNext, graphGoTo,
} = ops

// ========== 帧控制统一适配层 ==========
// 图算法使用独立的帧序列管理器，非图算法使用 Draw 实例
const isGraphAlgo = computed(() => visualizerType.value === 'graph')

// 统一的 currentFrame / totalFrames / isPlaying（适配图算法与非图算法）
const unifiedFrame = computed(() => isGraphAlgo.value ? graphFrameIdx.value : currentFrame.value)
const unifiedTotal = computed(() => isGraphAlgo.value ? graphFrames.value.length : (drawInstance.value?.totalFrames || 0))
const unifiedPlaying = computed(() => isGraphAlgo.value ? graphPlaying.value : isPlaying.value)
// 图算法的 keyframes 全部为 false（每帧都是关键帧可跳转），用空数组占位保持长度一致
const unifiedKeyframes = computed(() => {
  if (isGraphAlgo.value) return new Array(graphFrames.value.length).fill(false)
  return drawInstance.value?.keyframes || []
})

function play() {
  if (isGraphAlgo.value) { graphPlay() }
  else { drawInstance.value.play(); isPlaying.value = true }
}
function pause() {
  if (isGraphAlgo.value) { graphPause() }
  else { drawInstance.value.pause(); isPlaying.value = false }
}
function stop() {
  if (isGraphAlgo.value) { graphStop() }
  else { drawInstance.value.stop(); isPlaying.value = false; currentFrame.value = 0 }
}
function prev() {
  if (isGraphAlgo.value) { graphPrev() }
  else { drawInstance.value.prev(); currentFrame.value = drawInstance.value.currentFrame }
}
function next() {
  if (isGraphAlgo.value) { graphNext() }
  else { drawInstance.value.next(); currentFrame.value = drawInstance.value.currentFrame }
}
function goTo(idx) {
  if (isGraphAlgo.value) { graphGoTo(idx) }
  else { drawInstance.value.goTo(idx); currentFrame.value = idx }
}

// ========== 配置驱动的操作按钮渲染 ==========
// 收集所有输入 refs 到 reactive 对象（Vue 3 自动解包 ref 属性）
const inputModels = reactive({
  htKey, htValue, htData, htConflictBegin,
  listInputVal, listInsertIdx, listRemoveIdx,
  lruKey, lruValue, dynArrayVal, dynArrayIdx, heapVal,
  bstVal, avlVal, rbVal, dllInputVal, dllInsertIdx, dllRemoveIdx,
  ttVal, btreeVal, lfuKey, lfuValue,
  minStackVal, skipListVal,
  twUserId, twTweetId, twFollower, twFollowee,
  ufX, ufY,
})

// 当前算法的操作按钮配置
// handler 直接引用 useAlgorithmOps 返回的同名方法（ops[action.handler]），
// 不再维护独立的映射表，避免「action 配置已添加但映射表漏加 → 按钮静默失效」的隐患
const currentActions = computed(() => ALGORITHM_ACTIONS[algorithmKey.value] || [])

// 根据 action 配置调用对应的 Op 函数
function callAction(action) {
  const handler = ops[action.handler]
  if (typeof handler !== 'function') return
  handler(...(action.args || []))
}

// 参数输入
const paramInputs = computed(() => {
  if (!config.value) return []
  const params = config.value.defaultParams
  const inputs = []
  for (const [key, val] of Object.entries(params)) {
    const label = PARAM_LABELS[key] || key
    const cur = currentParams.value[key]
    if (key === 'data' || key === 'pattern' || key === 'strs' || key === 'weights' || key === 'values' || key === 'coins') {
      const v = cur ?? val
      inputs.push({ key, label, type: 'text', value: Array.isArray(v) ? v.join(',') : v })
    } else if (typeof val === 'boolean') {
      inputs.push({ key, label, type: 'boolean', value: cur ?? val })
    } else {
      inputs.push({ key, label, type: 'number', value: cur ?? val })
    }
  }
  return inputs
})

function updateParam(key, value) {
  if (key === 'data' || key === 'pattern' || key === 'weights' || key === 'values' || key === 'coins') {
    if (typeof value === 'string') {
      currentParams.value[key] = value.split(',').map(v => {
        const n = Number(v.trim())
        return isNaN(n) ? v.trim() : n
      })
    }
  } else if (key === 'strs') {
    currentParams.value[key] = typeof value === 'string' ? value.split(',').map(s => s.trim()) : value
  } else {
    currentParams.value[key] = value
  }
}

function saveParams() { saveOptions(algorithmKey.value, currentParams.value); window.location.reload() }
function resetParams() {
  if (config.value) { removeOptions(algorithmKey.value); currentParams.value = { ...config.value.defaultParams } }
}

function toggleCode() { showCode.value = !showCode.value }
function changeSpeed() { if (drawInstance.value) drawInstance.value.speed = animSpeed.value }
function onSpeedChange(val) {
  animSpeed.value = val
  changeSpeed()
  // 同步到 currentParams 供图算法帧管理器读取
  if (currentParams.value) currentParams.value.animate_speed = val
}

// 随机数据生成
function randomData() {
  if (!config.value) return
  const params = currentParams.value
  if (params.data) {
    const len = Math.floor(Math.random() * 6) + 4
    const arr = Array.from({ length: len }, () => Math.floor(Math.random() * 20) + 1)
    params.data = arr
  }
  if (params.target !== undefined) {
    params.target = Math.floor(Math.random() * 10) + 1
  }
  if (params.n !== undefined) {
    params.n = Math.floor(Math.random() * 8) + 3
  }
  saveOptions(algorithmKey.value, params)
  window.location.reload()
}

// 键盘快捷键
function handleKeydown(e) {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return
  if (e.key === ' ') { e.preventDefault(); unifiedPlaying.value ? pause() : play() }
  else if (e.key === 'ArrowLeft') prev()
  else if (e.key === 'ArrowRight') next()
  else if (e.key === 'c' || e.key === 'C') toggleCode()
  else if (e.key === 'r' || e.key === 'R') randomData()
}

// 路由切换：重置状态并默认展示理论部分
watch(() => algorithmKey.value, async () => {
  ops.resetAllInstances()
  showTheory.value = true; showCode.value = true; currentLine.value = 0; currentStepDesc.value = ''
  currentFrame.value = 0; isPlaying.value = false
  prepareDraw()
  if (config.value) currentParams.value = loadOptions(algorithmKey.value, config.value.defaultParams)
  await nextTick()
}, { immediate: true })

// 行号变化时更新步骤描述
watch(currentLine, (line) => {
  if (config.value?.stepDescs) {
    currentStepDesc.value = config.value.stepDescs[line] || ''
  } else {
    currentStepDesc.value = ''
  }
})
</script>
<style scoped>
.visualizer-page {
  display: flex;
  flex-direction: column;
  height: 100%;
  outline: none;
  background: var(--bg-page);
}

/* ============ 顶部信息栏 ============ */
.vis-header {
  background: var(--bg-panel);
  border-bottom: 1px solid var(--border-default);
  flex-shrink: 0;
}
.vis-header-inner {
  max-width: var(--content-max);
  margin: 0 auto;
  padding: 14px 32px;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
}
.vis-header-left { flex: 1; min-width: 0; }
.breadcrumb {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  margin-bottom: 6px;
}
.bc-link { color: var(--text-secondary); transition: color var(--transition-fast); }
.bc-link:hover { color: var(--accent); }
.bc-sep { color: var(--text-muted); }
.bc-current { color: var(--text-primary); font-weight: 500; }
.vis-title {
  font-family: var(--font-display);
  font-size: 22px;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0 0 8px;
  letter-spacing: -0.3px;
  display: flex;
  align-items: baseline;
  gap: 10px;
  flex-wrap: wrap;
}
.vis-en {
  font-size: 13px;
  color: var(--text-muted);
  font-family: var(--font-mono);
  font-weight: 400;
}
.vis-meta {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}
.meta-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
}
.meta-label { color: var(--text-muted); }
.meta-value {
  color: var(--accent);
  padding: 1px 7px;
  background: var(--accent-soft);
  border-radius: 4px;
  font-size: 11px;
}
.meta-leetcode {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  font-size: 11px;
  font-family: var(--font-mono);
  font-weight: 500;
  color: #ffa116;
  background: rgba(255, 161, 22, 0.12);
  border: 1px solid rgba(255, 161, 22, 0.3);
  border-radius: 4px;
  text-decoration: none;
  transition: all var(--transition-fast);
  margin-left: 4px;
}
.meta-leetcode:hover {
  background: rgba(255, 161, 22, 0.2);
  border-color: #ffa116;
  color: #ffb944;
  transform: translateY(-1px);
}
.meta-leetcode svg {
  flex-shrink: 0;
}
.vis-header-right {
  flex-shrink: 0;
}
.vis-random {
  padding: 7px 12px;
  font-size: 12px;
}

/* ============ 主体三栏（参数 | 可视化 | 翻转卡片） ============ */
.vis-body {
  flex: 1;
  min-height: 0;
  display: grid;
  grid-template-columns: 220px 1fr 420px;
  gap: 1px;
  background: var(--border-default);
  overflow: hidden;
}
.vis-left {
  background: var(--bg-panel);
  overflow-y: auto;
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

/* ===== 翻转卡片（理论/代码切换） ===== */
.vis-flip {
  background: var(--bg-panel);
  perspective: 2000px;
  overflow: hidden;
}
.flip-card {
  position: relative;
  width: 100%;
  height: 100%;
  transform-style: preserve-3d;
  transition: transform 0.6s cubic-bezier(0.4, 0.2, 0.2, 1);
}
.flip-card.flipped {
  transform: rotateY(180deg);
}
.flip-face {
  position: absolute;
  inset: 0;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 14px;
  overflow: hidden;
}
.flip-front {
  background: var(--bg-panel);
}
.flip-back {
  background: var(--bg-panel);
  transform: rotateY(180deg);
}
.flip-front .panel,
.flip-back .panel-code {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-height: 0;
}
.flip-back .panel-code .panel-body {
  flex: 1;
  overflow: hidden;
  min-height: 0;
}
.flip-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
.flip-btn span { font-size: 11px; }
.vis-center {
  background:
    radial-gradient(ellipse 600px 400px at 50% 45%, rgba(37, 99, 235, 0.035) 0%, transparent 70%),
    linear-gradient(180deg, #F2F3F5 0%, #EAEAED 100%);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  min-width: 0;
  position: relative;
  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.04);
}
.vis-center::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(0, 0, 0, 0.05) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 0, 0, 0.05) 1px, transparent 1px);
  background-size: 32px 32px;
  pointer-events: none;
}
html.theme-dark .vis-center {
  background:
    radial-gradient(ellipse 600px 400px at 50% 45%, rgba(59, 130, 246, 0.04) 0%, transparent 70%),
    linear-gradient(180deg, #1a1d24 0%, #15171c 100%);
  box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.3);
}
html.theme-dark .vis-center::before {
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px);
}
.vis-canvas-wrap {
  flex: 1;
  min-height: 0;
  overflow: hidden;
  position: relative;
  z-index: 1;
}
.vis-placeholder {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  color: var(--text-muted);
  font-size: 14px;
}

/* ============ Panel 通用 ============ */
.panel {
  background: var(--bg-elevated);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-card);
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
}
.panel-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 12px;
  background: var(--bg-panel);
  border-bottom: 1px solid var(--border-default);
}
.panel-title {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.6px;
  text-transform: uppercase;
  color: var(--text-muted);
  margin: 0;
}
.panel-toggle {
  padding: 2px 8px;
  font-size: 11px;
  background: transparent;
  border: 1px solid var(--border-default);
  color: var(--text-secondary);
  border-radius: 4px;
  transition: all var(--transition-fast);
}
.panel-toggle:hover {
  color: var(--accent);
  border-color: var(--accent);
}
.panel-toggle.active {
  background: var(--accent-soft);
  color: var(--accent);
  border-color: rgba(105, 195, 181, 0.3);
}
.panel-body {
  padding: 10px 12px;
}
.panel-code {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-height: 0;
}
.panel-code .panel-body {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-height: 0;
  padding: 0;
}

/* ===== 理论面板 ===== */
.panel-theory {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-height: 0;
}
.panel-theory .panel-body {
  flex: 1;
  overflow-y: auto;
}
.panel-theory .panel-header {
  background: linear-gradient(90deg, var(--accent-soft) 0%, var(--bg-panel) 60%);
}
.panel-theory .panel-title {
  color: var(--accent);
}
.theory-body {
  padding: 12px 14px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.theory-summary {
  font-size: 13px;
  line-height: 1.7;
  color: var(--text-primary);
  margin: 0;
  padding: 8px 10px;
  background: var(--bg-elevated);
  border-left: 2px solid var(--accent);
  border-radius: 0 4px 4px 0;
}
.theory-points {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.theory-point {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 12px;
  line-height: 1.6;
  color: var(--text-secondary);
}
.theory-bullet {
  flex-shrink: 0;
  width: 4px;
  height: 4px;
  margin-top: 8px;
  background: var(--accent);
  border-radius: 50%;
}
.theory-complexity,
.theory-related {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding-top: 8px;
  border-top: 1px dashed var(--border-default);
}
.theory-label {
  font-size: 10px;
  font-weight: 700;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.8px;
}
.theory-val {
  font-size: 11px;
  color: var(--text-primary);
  line-height: 1.5;
}
.theory-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}
.theory-chip {
  display: inline-flex;
  align-items: center;
  padding: 2px 8px;
  font-size: 11px;
  background: var(--bg-elevated);
  border: 1px solid var(--border-default);
  border-radius: 10px;
  color: var(--text-secondary);
  text-decoration: none;
  transition: all var(--transition-fast);
}
.theory-chip:hover {
  background: var(--accent-soft);
  color: var(--accent);
  border-color: var(--accent);
}

.panel-empty {
  color: var(--text-muted);
  font-size: 12px;
  margin: 0;
  text-align: center;
  padding: 12px 0;
}

/* ============ 操作栏 ============ */
.action-bar {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  align-items: center;
}
.action-bar button {
  padding: 5px 10px;
  font-size: 12px;
  border: 1px solid var(--border-default);
  border-radius: var(--radius-button);
  background: var(--bg-panel);
  color: var(--text-primary);
  transition: all var(--transition-fast);
}
.action-bar button:hover {
  border-color: var(--accent);
  color: var(--accent);
}
.action-bar button:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 1px;
}
/* 按钮悬停 tooltip */
.action-btn-tip {
  position: relative;
}
.action-btn-tip[data-tip]::after {
  content: attr(data-tip);
  position: absolute;
  bottom: calc(100% + 6px);
  left: 50%;
  transform: translateX(-50%);
  padding: 5px 10px;
  background: rgba(17, 19, 24, 0.96);
  color: #eceef2;
  font-size: 11px;
  line-height: 1.5;
  white-space: nowrap;
  border-radius: 6px;
  border: 1px solid var(--border-strong);
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.2s ease 0.3s;
  z-index: 100;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
}
.action-btn-tip[data-tip]:hover::after {
  opacity: 1;
}
.action-btn-tip[data-tip='']::after {
  display: none;
}
.action-bar input {
  padding: 4px 8px;
  min-width: 70px;
  flex: 1 1 80px;
  max-width: 160px;
  box-sizing: border-box;
  font-size: 12px;
  overflow: hidden;
}

/* ============ 状态列表 ============ */
.state-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.state-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 4px 0;
  border-bottom: 1px solid var(--border-default);
  font-size: 12px;
}
.state-item:last-child { border-bottom: none; }
.state-key {
  color: var(--text-muted);
  font-family: var(--font-mono);
  font-size: 11px;
}
.state-val {
  color: var(--text-primary);
  font-size: 12px;
}
.state-on { color: var(--state-done); }
.state-desc {
  margin-top: 6px;
  padding: 8px 10px;
  background: var(--bg-page);
  border: 1px solid var(--border-default);
  border-radius: 4px;
  font-size: 12px;
  color: var(--text-secondary);
  line-height: 1.5;
}

/* ============ 底部控制栏 ============ */
.vis-footer {
  background: #1c1f26;
  border-top: 1px solid #2a2e38;
  flex-shrink: 0;
  --bg-panel: #1c1f26;
  --bg-elevated: #2a2e38;
  --text-primary: #eceef2;
  --text-secondary: #9da3ae;
  --text-muted: #666d79;
  --border-default: #2b303a;
  --border-strong: #3a414e;
  --accent-soft: rgba(59, 130, 246, 0.15);
  transition: background-color 0.3s var(--ease-out), border-color 0.3s var(--ease-out);
}
html.theme-dark .vis-footer {
  background: #171a21;
  border-top: 1px solid #2b303a;
  --bg-panel: #171a21;
  --bg-elevated: #1d212a;
  --text-primary: #eceef2;
  --text-secondary: #9da3ae;
  --text-muted: #666d79;
  --border-default: #2b303a;
  --border-strong: #3a414e;
  --accent-soft: rgba(59, 130, 246, 0.12);
}

/* ============ 响应式 ============ */
@media (max-width: 1280px) {
  .vis-body {
    grid-template-columns: 200px 1fr 360px;
  }
  .vis-header-inner { padding: 12px 24px; }
}
@media (max-width: 1024px) {
  .vis-body {
    grid-template-columns: 180px 1fr 320px;
  }
  .vis-left, .flip-face { padding: 10px; }
}
@media (max-width: 860px) {
  .vis-body {
    grid-template-columns: 1fr;
    grid-template-rows: auto auto auto;
    overflow-y: auto;
  }
  .vis-left, .vis-flip { max-height: none; }
  .flip-face { padding: 10px; position: relative; }
  .flip-card { height: auto; transform: none !important; }
  .flip-card.flipped { transform: none !important; }
  .flip-back { display: none; }
  .vis-center { order: 1; min-height: 320px; }
  .vis-left { order: 2; }
  .vis-flip { order: 3; min-height: 400px; }
  .vis-canvas-wrap { min-height: 300px; }
  .vis-header-inner { padding: 10px 16px; flex-direction: column; align-items: flex-start; }
  .vis-title { font-size: 18px; }
  .vis-meta { gap: 10px; flex-wrap: wrap; }
  .vis-random { align-self: flex-start; }
}

/* Toast 提示 */
.vis-toast {
  position: fixed;
  bottom: 80px;
  right: 32px;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  font-size: 13px;
  border-radius: var(--radius-button);
  box-shadow: var(--shadow-lg);
  z-index: 1000;
  max-width: 420px;
}
.toast-success {
  background: var(--bg-panel);
  color: var(--state-done);
  border: 1px solid var(--state-done);
}
.toast-warn {
  background: var(--bg-panel);
  color: var(--state-current);
  border: 1px solid var(--state-current);
}
.toast-info {
  background: var(--bg-panel);
  color: var(--accent);
  border: 1px solid var(--accent);
}
.vis-toast span { color: var(--text-primary); }
</style>
