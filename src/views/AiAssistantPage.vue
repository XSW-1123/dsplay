<!-- 视图：views/AiAssistantPage.vue
     AI 助手页：左栏代码输入 | 中栏画布 | 右栏分析面板 | 底部帧控制
     布局仿照 VisualizerPage 三栏结构 -->
<template>
  <div class="ai-page" @keydown="handleKeydown" tabindex="0">
    <!-- 顶部信息栏 -->
    <header class="ai-header">
      <div class="ai-header-inner">
        <div class="ai-header-left">
          <div class="breadcrumb">
            <router-link to="/" class="bc-link">DSPlay</router-link>
            <span class="bc-sep">/</span>
            <span class="bc-current">AI 助手</span>
          </div>
          <h1 class="ai-title">
            AI 算法可视化助手
            <span class="ai-subtitle">把任意代码自动变成动画</span>
          </h1>
          <div v-if="hasResult" class="vis-meta">
            <span v-if="analysis?.algorithmType" class="meta-item">
              <span class="meta-label">算法</span>
              <span class="meta-value">{{ analysis.algorithmType }}</span>
            </span>
            <span v-if="analysis?.dataStructure" class="meta-item">
              <span class="meta-label">结构</span>
              <span class="meta-value">{{ analysis.dataStructure }}</span>
            </span>
            <span class="meta-item">
              <span class="meta-label">形式</span>
              <span class="meta-value text-mono">{{ visualizerType }}</span>
            </span>
            <span v-if="analysis?.complexity?.time" class="meta-item">
              <span class="meta-label">时间</span>
              <span class="meta-value text-mono">{{ analysis.complexity.time }}</span>
            </span>
            <span v-if="analysis?.complexity?.space" class="meta-item">
              <span class="meta-label">空间</span>
              <span class="meta-value text-mono">{{ analysis.complexity.space }}</span>
            </span>
          </div>
        </div>
        <div class="ai-header-right">
          <button class="btn btn-ghost btn-sm" @click="showConfig = true" title="配置 LLM API">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="3"/>
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
            </svg>
            API 配置
          </button>
        </div>
      </div>
    </header>

    <!-- 主体三栏 -->
    <div class="ai-body">
      <!-- 左栏：代码输入 -->
      <aside class="ai-left">
        <section class="panel">
          <header class="panel-header">
            <h3 class="panel-title">代码输入</h3>
          </header>
          <div class="panel-body panel-body-input">
            <textarea
              v-model="userCode"
              class="code-input"
              placeholder="粘贴任意算法代码…&#10;&#10;支持 JS / Java / Python / C++&#10;AI 自动识别并生成动画&#10;&#10;Ctrl+Enter 运行"
              spellcheck="false"
              @keydown.ctrl.enter="onAnalyze"
            ></textarea>
          </div>
        </section>

        <section class="panel">
          <header class="panel-header">
            <h3 class="panel-title">示例</h3>
          </header>
          <div class="panel-body">
            <div class="example-list">
              <button
                v-for="ex in examples"
                :key="ex.name"
                class="example-chip"
                @click="loadExample(ex)"
                :title="`加载 ${ex.name}`"
              >{{ ex.name }}</button>
            </div>
          </div>
        </section>

        <section v-if="hasResult && inputData.length > 0" class="panel">
          <header class="panel-header">
            <h3 class="panel-title">输入数据</h3>
            <span v-if="inputHint" class="input-hint-tag" :title="inputHint">{{ inputHint }}</span>
          </header>
          <div class="panel-body">
            <p class="input-data-tip" v-if="inputHint">{{ inputHint }}。修改后点击「重新运行」即可用新数据重播动画。</p>
            <textarea
              v-model="inputDataText"
              class="input-data-input"
              placeholder="修改输入数据后点击「重新运行」&#10;数组用逗号分隔，如：5,3,8,1,9"
              spellcheck="false"
              rows="3"
            ></textarea>
            <button class="btn btn-ghost btn-sm ai-rerun-btn" @click="rerunWithData" title="用修改后的数据重新执行动画">
              重新运行
            </button>
          </div>
        </section>

        <button
          class="btn btn-primary ai-run-btn"
          @click="onAnalyze"
          :disabled="status === 'loading' || !userCode.trim()"
        >
          <svg v-if="status === 'loading'" class="spinner" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <path d="M21 12a9 9 0 1 1-6.219-8.56" />
          </svg>
          <svg v-else width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <polygon points="5 3 19 12 5 21 5 3" />
          </svg>
          {{ status === 'loading' ? 'AI 分析中…' : '分析并可视化' }}
        </button>

        <div v-if="errorMsg" class="error-box">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10"/>
            <line x1="12" y1="8" x2="12" y2="12"/>
            <line x1="12" y1="16" x2="12.01" y2="16"/>
          </svg>
          <span class="error-text">{{ errorMsg }}</span>
          <button
            v-if="isApiError"
            class="btn btn-ghost btn-sm ai-retry-btn"
            @click="focusApiConfig"
            title="跳转到 API 配置区域"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="3"/>
              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>
            </svg>
            更换 API
          </button>
          <button
            v-if="lastUserCode && !isApiError"
            class="btn btn-ghost btn-sm ai-retry-btn"
            @click="retryFromError"
            :disabled="status === 'loading'"
            title="把当前错误反馈给 AI，让它修正后重新生成"
          >
            <svg v-if="status === 'loading'" class="spinner" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <path d="M21 12a9 9 0 1 1-6.219-8.56" />
            </svg>
            <svg v-else width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="23 4 23 10 17 10" />
              <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
            </svg>
            让 AI 修正
          </button>
        </div>
      </aside>

      <!-- 中栏：画布 -->
      <main class="ai-center">
        <div class="vis-canvas-wrap" :class="{ 'vis-empty': !hasResult }">
          <!-- HTML 叠加层：顶部标题 -->
          <div v-if="hasResult && analysis" class="canvas-overlay-top">
            <span class="canvas-title">{{ analysis.algorithmType || 'AI 可视化' }}</span>
            <span v-if="analysis.explanation" class="canvas-subtitle">{{ analysis.explanation }}</span>
          </div>
          <!-- HTML 叠加层：底部 msg 步骤说明 -->
          <div v-if="hasResult && currentMsg" class="canvas-overlay-bottom">
            <div class="canvas-msg">{{ currentMsg }}</div>
          </div>
          <ArrayVisualizer
            v-if="visualizerType === 'array' && hasResult"
            :key="'arr-' + executionId"
            ref="visRef"
            :drawInstance="drawInstance"
            @ready="onP5Ready"
          />
          <TreeVisualizer
            v-else-if="visualizerType === 'tree' && hasResult"
            :key="'tree-' + executionId"
            ref="treeVisRef"
            :drawInstance="drawInstance"
            @ready="onP5Ready"
          />
          <LinkedListVisualizer
            v-else-if="visualizerType === 'linkedlist' && hasResult"
            :key="'ll-' + executionId"
            ref="llVisRef"
            :drawInstance="drawInstance"
            @ready="onP5Ready"
          />
          <TableVisualizer
            v-else-if="visualizerType === 'table' && hasResult"
            :key="'tbl-' + executionId"
            ref="tblVisRef"
            :drawInstance="drawInstance"
            @ready="onP5Ready"
          />
          <div v-else-if="status === 'loading'" class="vis-loading-wrap">
            <WhackAMoleGame />
            <div class="loading-progress">
              <div class="loading-progress-bar">
                <div class="loading-progress-fill" :style="{ width: loadingProgress + '%' }"></div>
              </div>
              <p class="loading-stage">{{ loadingStageText }}</p>
            </div>
          </div>
          <div v-else class="vis-placeholder">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
            </svg>
            <p v-if="status === 'idle'" class="ph-title">输入代码，生成动画</p>
            <p v-else-if="status === 'success'" class="ph-title">可视化已就绪，正在渲染…</p>
            <p v-if="status === 'idle'" class="ph-sub">支持排序 / 查找 / 树 / 链表 / 变量状态表</p>
          </div>
        </div>
      </main>

      <!-- 右栏：分析 + 代码 -->
      <aside class="ai-right">
        <section v-if="analysis" class="panel">
          <header class="panel-header">
            <h3 class="panel-title">AI 分析</h3>
          </header>
          <div class="panel-body">
            <p v-if="analysis.explanation" class="analysis-explain">{{ analysis.explanation }}</p>
          </div>
        </section>

        <section v-if="currentStepDesc" class="panel panel-step">
          <header class="panel-header">
            <h3 class="panel-title">当前步骤</h3>
          </header>
          <div class="panel-body">
            <p class="step-desc">{{ currentStepDesc }}</p>
          </div>
        </section>

        <section v-if="displayCode" class="panel">
          <header class="panel-header" @click="codeCollapsed = !codeCollapsed" style="cursor: pointer">
            <h3 class="panel-title">源代码</h3>
            <svg class="chevron" :class="{ 'chevron-down': !codeCollapsed }" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </header>
          <div v-show="!codeCollapsed" class="panel-body">
            <pre class="code-block"><code v-html="highlightedDisplayCode"></code></pre>
            <button class="copy-btn" @click="copyDisplayCode">复制</button>
          </div>
        </section>

        <section v-if="generatedCode" class="panel">
          <header class="panel-header" @click="genCollapsed = !genCollapsed" style="cursor: pointer">
            <h3 class="panel-title">AI 生成代码</h3>
            <svg class="chevron" :class="{ 'chevron-down': !genCollapsed }" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </header>
          <div v-show="!genCollapsed" class="panel-body">
            <pre class="code-block code-gen"><code>{{ generatedCode }}</code></pre>
            <button class="copy-btn" @click="copyGeneratedCode">复制</button>
          </div>
        </section>
      </aside>
    </div>

    <!-- 底部帧控制栏 -->
    <footer v-if="hasResult && drawInstance.totalFrames > 0" class="ai-footer">
      <FrameControls
        :currentFrame="currentFrame"
        :totalFrames="drawInstance.totalFrames"
        :keyframes="drawInstance.keyframes || []"
        :isPlaying="isPlaying"
        :codeVisible="true"
        :speed="animSpeed"
        @play="play" @pause="pause" @stop="stop"
        @prev="prev" @next="next" @goto="goTo"
        @toggleCode="() => {}"
        @changeSpeed="onSpeedChange"
      />
    </footer>

    <!-- 配置弹窗 -->
    <transition name="fade">
      <div v-if="showConfig" class="modal-mask" @click.self="showConfig = false">
        <div class="modal">
          <header class="modal-header">
            <h3>配置 LLM API</h3>
            <button class="modal-close" @click="showConfig = false">×</button>
          </header>
          <div class="modal-body">
            <p class="modal-tip">支持 OpenAI 兼容接口。默认指向 ModelScope（通过 Vite 代理绕过 CORS），可改为 OpenAI / 智谱 / Moonshot 等。</p>
            <div class="form-row">
              <label>Base URL</label>
              <input v-model="cfgDraft.baseURL" type="text" placeholder="/llm-proxy/v1">
            </div>
            <div class="form-row">
              <label>API Key</label>
              <input v-model="cfgDraft.apiKey" type="password" placeholder="sk-...">
            </div>
            <div class="form-row">
              <label>模型</label>
              <input v-model="cfgDraft.model" type="text" placeholder="deepseek-ai/DeepSeek-V4-Pro-0813">
            </div>
            <div v-if="testResult" class="test-result" :class="testResult.ok ? 'test-ok' : 'test-fail'">
              <svg v-if="testResult.ok" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <svg v-else width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <line x1="12" y1="8" x2="12" y2="12"/>
                <line x1="12" y1="16" x2="12.01" y2="16"/>
              </svg>
              <span>{{ testResult.message }}</span>
            </div>
          </div>
          <footer class="modal-footer">
            <button class="btn btn-ghost" @click="testConn" :disabled="testing">
              <svg v-if="testing" class="spinner" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <path d="M21 12a9 9 0 1 1-6.219-8.56" />
              </svg>
              {{ testing ? '测试中…' : '测试连接' }}
            </button>
            <div style="flex:1"></div>
            <button class="btn btn-ghost" @click="showConfig = false">取消</button>
            <button class="btn btn-primary" @click="saveConfig">保存</button>
          </footer>
        </div>
      </div>
    </transition>

    <!-- toast -->
    <transition name="fade">
      <div v-if="toastMsg" class="vis-toast" :class="`toast-${toastType}`">
        <span>{{ toastMsg }}</span>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, computed, watch, nextTick } from 'vue'
import { useAiAssistant } from '@/composables/useAiAssistant.js'
import { EXAMPLE_CODES } from '@/data/aiPromptTemplate.js'
import ArrayVisualizer from '@/components/visualizers/ArrayVisualizer.vue'
import TreeVisualizer from '@/components/visualizers/TreeVisualizer.vue'
import LinkedListVisualizer from '@/components/visualizers/LinkedListVisualizer.vue'
import TableVisualizer from '@/components/visualizers/TableVisualizer.vue'
import FrameControls from '@/components/common/FrameControls.vue'
import WhackAMoleGame from '@/components/common/WhackAMoleGame.vue'

const {
  llmConfig, saveLlmConfig,
  status, errorMsg, analysis, visualizerType,
  generatedCode, displayCode, stepDescs, inputData, inputHint, lastUserCode,
  drawInstance, currentFrame, isPlaying, currentLine, currentStepDesc, currentMsg,
  p5Instance,
  analyzeAndVisualize, runGeneratedCode, reset, testConnection, retryWithFeedback,
  play, pause, stop, prev, next, goTo
} = useAiAssistant()

const userCode = ref('')
const examples = EXAMPLE_CODES
const showConfig = ref(false)
const cfgDraft = ref({ ...llmConfig.value })
const executionId = ref(0)
const visRef = ref(null)
const treeVisRef = ref(null)
const llVisRef = ref(null)
const tblVisRef = ref(null)
const animSpeed = ref(300)
const inputDataText = ref('')
const toastMsg = ref('')
const toastType = ref('info')
let toastTimer = null
const testing = ref(false)
const testResult = ref(null)
const codeCollapsed = ref(true)
const genCollapsed = ref(true)

// 分阶段 loading 进度（给用户"AI 在工作"的进度感）
const loadingProgress = ref(0)
const loadingStageText = ref('')
let loadingTimer = null
const LOADING_STAGES = [
  { until: 25, text: '🔍 分析代码结构…' },
  { until: 55, text: '⚙️ 生成可视化代码…' },
  { until: 80, text: '✓ 校验生成结果…' },
  { until: 95, text: '🎨 准备渲染…' }
]

function startLoadingProgress() {
  loadingProgress.value = 0
  loadingStageText.value = LOADING_STAGES[0].text
  let stageIdx = 0
  if (loadingTimer) clearInterval(loadingTimer)
  loadingTimer = setInterval(() => {
    // 缓慢推进，每个阶段内步进 1-3%，卡在阶段上限等待真实进度
    const cur = loadingProgress.value
    const stage = LOADING_STAGES[stageIdx]
    if (cur < stage.until) {
      const step = Math.max(1, Math.floor((stage.until - cur) / 8))
      loadingProgress.value = Math.min(stage.until, cur + step)
    } else if (stageIdx < LOADING_STAGES.length - 1) {
      stageIdx++
      loadingStageText.value = LOADING_STAGES[stageIdx].text
    }
    // 到 95% 后停住，等真实完成
    if (loadingProgress.value >= 95) {
      clearInterval(loadingTimer)
      loadingTimer = null
    }
  }, 600)
}

function finishLoadingProgress() {
  if (loadingTimer) { clearInterval(loadingTimer); loadingTimer = null }
  loadingProgress.value = 100
  loadingStageText.value = '✅ 完成！'
}

function showToast(msg, type = 'info') {
  toastMsg.value = msg
  toastType.value = type
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => { toastMsg.value = '' }, 2500)
}

const hasResult = computed(() => status.value === 'success' || status.value === 'running')
const isApiError = computed(() => {
  const msg = errorMsg.value || ''
  return /API.*(不可用|连接失败|超时|不存在|异常|失败)|Key.*无效|无访问权限/.test(msg)
})

function focusApiConfig() {
  showConfig.value = true
  nextTick(() => {
    const input = document.querySelector('.cfg-input-base')
    if (input) input.focus()
  })
}

watch(showConfig, (v) => {
  if (v) {
    cfgDraft.value = { ...llmConfig.value }
    testResult.value = null
  }
})

function saveConfig() {
  saveLlmConfig(cfgDraft.value)
  showConfig.value = false
  showToast('API 配置已保存', 'success')
}

async function testConn() {
  llmConfig.value = { ...cfgDraft.value }
  testing.value = true
  testResult.value = null
  try {
    testResult.value = await testConnection()
  } finally {
    testing.value = false
  }
}

function loadExample(ex) {
  userCode.value = ex.code
  showToast(`已加载：${ex.name}`, 'info')
}

async function onAnalyze() {
  if (!userCode.value.trim()) {
    showToast('请先输入算法代码', 'warn')
    return
  }
  executionId.value++
  p5Instance.value = null
  reset()
  startLoadingProgress()
  await analyzeAndVisualize(userCode.value)
}

/**
 * 把当前 errorMsg 反馈给 AI，让它修正后重新生成
 */
async function retryFromError() {
  if (!lastUserCode.value) {
    showToast('没有可重试的代码', 'warn')
    return
  }
  const feedback = errorMsg.value || '上一次生成的代码执行失败，请检查并修正'
  executionId.value++
  p5Instance.value = null
  startLoadingProgress()
  await retryWithFeedback(feedback)
  if (status.value === 'success') {
    showToast('AI 已重新生成，正在渲染…', 'success')
  }
}

// status 变化时收尾 loading 进度
watch(status, (s) => {
  if (s !== 'loading') {
    finishLoadingProgress()
  }
})

function rerunWithData() {
  const text = inputDataText.value.trim()
  if (!text || !generatedCode.value) {
    showToast('无输入数据或生成代码', 'warn')
    return
  }
  let newData
  try {
    if (/^\[.*\]$/.test(text)) {
      newData = JSON.parse(text)
    } else {
      newData = text.split(/[,\s]+/).filter(Boolean).map(v => {
        const n = Number(v)
        return isNaN(n) ? v : n
      })
    }
  } catch (e) {
    showToast('数据格式错误：' + e.message, 'error')
    return
  }
  if (!Array.isArray(newData) || newData.length === 0) {
    showToast('输入数据必须是非空数组', 'error')
    return
  }
  // 更新 inputData 并重新执行
  inputData.value = newData
  if (p5Instance.value) {
    runGeneratedCode()
    showToast('已用新数据重新运行', 'success')
  } else {
    showToast('画布未就绪，请稍候', 'warn')
  }
}

watch(inputData, (v) => {
  if (Array.isArray(v) && v.length > 0) {
    inputDataText.value = v.join(',')
  }
}, { immediate: true })

function onP5Ready(p) {
  p5Instance.value = p
}

watch(p5Instance, (p) => {
  if (p && status.value === 'success') {
    nextTick(() => runGeneratedCode())
  }
})

function onSpeedChange(val) {
  animSpeed.value = val
  if (drawInstance.value) drawInstance.value.speed = val
}

function copyDisplayCode() {
  navigator.clipboard?.writeText(displayCode.value)
  showToast('源代码已复制', 'success')
}
function copyGeneratedCode() {
  navigator.clipboard?.writeText(generatedCode.value)
  showToast('生成代码已复制', 'success')
}

const highlightedDisplayCode = computed(() => {
  if (!displayCode.value) return ''
  const esc = displayCode.value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  return esc.replace(/^(\d+)\s*\|/gm, '<span class="ln">$1</span>')
})

function handleKeydown(e) {
  if (e.target.tagName === 'TEXTAREA' || e.target.tagName === 'INPUT') return
  if (e.code === 'Space') { e.preventDefault(); isPlaying.value ? pause() : play() }
  else if (e.code === 'ArrowLeft') prev()
  else if (e.code === 'ArrowRight') next()
}
</script>

<style scoped>
.ai-page {
  display: flex;
  flex-direction: column;
  height: 100%;
  outline: none;
  background: var(--bg-page);
}

/* ===== Header ===== */
.ai-header {
  background: var(--bg-panel);
  border-bottom: 1px solid var(--border-default);
  flex-shrink: 0;
}
.ai-header-inner {
  max-width: var(--content-max);
  margin: 0 auto;
  padding: 14px 32px;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
}
.breadcrumb {
  font-size: 12px;
  color: var(--text-muted);
  margin-bottom: 6px;
  display: flex;
  align-items: center;
  gap: 6px;
}
.bc-link { color: var(--text-secondary); text-decoration: none; }
.bc-link:hover { color: var(--accent); }
.bc-current { color: var(--text-primary); }
.ai-title {
  font-family: var(--font-display);
  font-size: 22px;
  font-weight: 600;
  letter-spacing: -0.3px;
  color: var(--text-primary);
  display: flex;
  align-items: baseline;
  gap: 12px;
  margin: 0 0 8px;
}
.ai-subtitle { font-size: 13px; font-weight: 400; color: var(--text-muted); }
.ai-header-right { display: flex; gap: 8px; align-items: center; flex-shrink: 0; }

/* meta 信息（仿 VisualizerPage） */
.vis-meta {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}
.meta-item { font-size: 12px; display: inline-flex; gap: 4px; align-items: center; }
.meta-label { color: var(--text-muted); }
.meta-value {
  color: var(--accent);
  padding: 1px 7px;
  background: var(--accent-soft);
  border-radius: 4px;
  font-size: 11px;
}

/* ===== 主体三栏（仿 VisualizerPage） ===== */
.ai-body {
  flex: 1;
  display: grid;
  grid-template-columns: 300px 1fr 380px;
  gap: 1px;
  background: var(--border-default);
  min-height: 0;
  overflow: hidden;
  max-width: var(--content-max);
  margin: 0 auto;
  width: 100%;
}

/* ===== 左栏 ===== */
.ai-left {
  background: var(--bg-panel);
  overflow-y: auto;
  min-height: 0;
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.panel-body-input { padding: 0; }
.code-input {
  width: 100%;
  height: 280px;
  font-family: var(--font-mono);
  font-size: 12px;
  line-height: 1.6;
  padding: 10px 12px;
  border: none;
  background: var(--bg-elevated);
  color: var(--text-primary);
  resize: vertical;
  outline: none;
  border-radius: 0 0 var(--radius-card) var(--radius-card);
  transition: box-shadow var(--transition-fast);
}
.code-input:focus {
  box-shadow: inset 0 0 0 2px var(--accent-soft);
}
.example-list {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.example-chip {
  padding: 4px 10px;
  font-size: 11px;
  border: 1px solid var(--border-default);
  border-radius: var(--radius-tag);
  background: var(--bg-elevated);
  color: var(--text-secondary);
  cursor: pointer;
  transition: all var(--transition-fast);
  white-space: nowrap;
}
.example-chip:hover {
  border-color: var(--accent);
  color: var(--accent);
  background: var(--accent-soft);
}
.ai-run-btn {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px;
  flex-shrink: 0;
}
.input-data-input {
  width: 100%;
  font-family: var(--font-mono);
  font-size: 12px;
  line-height: 1.5;
  padding: 8px 10px;
  border: 1px solid var(--border-default);
  background: var(--bg-elevated);
  color: var(--text-primary);
  resize: vertical;
  outline: none;
  border-radius: var(--radius-tag);
  transition: box-shadow var(--transition-fast);
}
.input-data-input:focus {
  box-shadow: 0 0 0 2px var(--accent-soft);
  border-color: var(--accent);
}
.input-hint-tag {
  font-size: 11px;
  color: var(--accent);
  background: var(--accent-soft);
  padding: 2px 8px;
  border-radius: 4px;
  max-width: 180px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.input-data-tip {
  font-size: 12px;
  color: var(--text-secondary);
  margin: 0 0 8px 0;
  line-height: 1.5;
}
.ai-rerun-btn {
  width: 100%;
  margin-top: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
}
.error-box {
  display: flex;
  gap: 8px;
  align-items: flex-start;
  padding: 8px 10px;
  background: rgba(220, 38, 38, 0.06);
  border: 1px solid rgba(220, 38, 38, 0.2);
  border-radius: var(--radius-button);
  color: var(--state-swap);
  font-size: 12px;
  line-height: 1.5;
}
.error-text { flex: 1; word-break: break-word; }
.ai-retry-btn {
  flex-shrink: 0;
  padding: 3px 10px;
  font-size: 11px;
  border-radius: var(--radius-button);
  background: rgba(220, 38, 38, 0.08);
  border-color: rgba(220, 38, 38, 0.3);
  color: var(--state-swap);
}
.ai-retry-btn:hover:not(:disabled) {
  background: rgba(220, 38, 38, 0.15);
  border-color: var(--state-swap);
}
.ai-retry-btn:disabled { opacity: 0.5; }

/* ===== 中栏：画布 ===== */
.ai-center {
  background: var(--bg-panel);
  display: flex;
  flex-direction: column;
  min-height: 0;
  position: relative;
}
.vis-canvas-wrap {
  flex: 1;
  min-height: 0;
  background:
    radial-gradient(ellipse 600px 400px at 50% 45%, rgba(37, 99, 235, 0.035) 0%, transparent 70%),
    linear-gradient(180deg, #F2F3F5 0%, #EAEAED 100%);
  overflow: hidden;
  position: relative;
}
.vis-canvas-wrap::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(0, 0, 0, 0.05) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 0, 0, 0.05) 1px, transparent 1px);
  background-size: 32px 32px;
  pointer-events: none;
  z-index: 0;
}
.vis-canvas-wrap > * {
  position: relative;
  z-index: 1;
}
/* HTML 叠加层：顶部标题 */
.canvas-overlay-top {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  padding: 10px 16px;
  display: flex;
  align-items: baseline;
  gap: 10px;
  z-index: 5;
  pointer-events: none;
  background: linear-gradient(180deg, rgba(242, 243, 245, 0.92) 0%, rgba(242, 243, 245, 0) 100%);
}
.canvas-title {
  font-size: 14px;
  font-weight: 600;
  color: #1a1a1a;
  letter-spacing: 0.3px;
}
.canvas-subtitle {
  font-size: 12px;
  color: #666;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 60%;
}
/* HTML 叠加层：底部 msg */
.canvas-overlay-bottom {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 10px 16px;
  z-index: 5;
  pointer-events: none;
  background: linear-gradient(0deg, rgba(242, 243, 245, 0.92) 0%, rgba(242, 243, 245, 0) 100%);
}
.canvas-msg {
  font-size: 13px;
  color: #1a1a1a;
  background: rgba(255, 255, 255, 0.85);
  border-left: 3px solid var(--accent, #67cdcc);
  padding: 6px 12px;
  border-radius: 0 6px 6px 0;
  line-height: 1.5;
  word-break: break-all;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
}
html.theme-dark .canvas-overlay-top {
  background: linear-gradient(180deg, rgba(26, 29, 36, 0.92) 0%, rgba(26, 29, 36, 0) 100%);
}
html.theme-dark .canvas-title { color: #e8e8e8; }
html.theme-dark .canvas-subtitle { color: #999; }
html.theme-dark .canvas-overlay-bottom {
  background: linear-gradient(0deg, rgba(26, 29, 36, 0.92) 0%, rgba(26, 29, 36, 0) 100%);
}
html.theme-dark .canvas-msg {
  color: #e8e8e8;
  background: rgba(40, 44, 52, 0.9);
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.3);
}
html.theme-dark .vis-canvas-wrap {
  background: linear-gradient(180deg, #1a1d24 0%, #15171c 100%);
}
html.theme-dark .vis-canvas-wrap::before {
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px);
}
.vis-empty {
  display: flex;
  align-items: center;
  justify-content: center;
}
.vis-placeholder {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  color: var(--text-muted);
}
.ph-title { font-size: 14px; font-weight: 500; color: var(--text-secondary); margin: 0; }
.ph-sub { font-size: 12px; color: var(--text-muted); margin: 0; }

/* ===== Loading 区域（小游戏 + 进度条） ===== */
.vis-loading-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;
  padding: 20px;
  width: 100%;
  height: 100%;
  overflow-y: auto;
}
.loading-progress {
  width: 100%;
  max-width: 420px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.loading-progress-bar {
  width: 100%;
  height: 6px;
  background: var(--bg-elevated, #e5e7eb);
  border-radius: 3px;
  overflow: hidden;
  border: 1px solid var(--border-default);
}
.loading-progress-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--accent-cyan, #67cdcc), var(--accent, #3b82f6));
  border-radius: 3px;
  transition: width 0.5s ease-out;
  position: relative;
}
.loading-progress-fill::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent);
  animation: loading-shimmer 1.5s infinite;
}
@keyframes loading-shimmer {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}
.loading-stage {
  font-size: 12px;
  color: var(--text-secondary);
  text-align: center;
  margin: 0;
  font-weight: 500;
}

/* ===== 右栏 ===== */
.ai-right {
  background: var(--bg-panel);
  overflow-y: auto;
  min-height: 0;
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

/* ===== Panel（与 VisualizerPage 一致） ===== */
.panel {
  background: var(--bg-elevated);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-card);
  overflow: hidden;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
}
.panel-header {
  padding: 8px 12px;
  background: var(--bg-panel);
  border-bottom: 1px solid var(--border-default);
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.panel-title {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.6px;
  text-transform: uppercase;
  color: var(--text-muted);
}
.panel-body { padding: 10px 12px; }
.chevron {
  color: var(--text-muted);
  transition: transform 0.2s var(--ease-out);
  transform: rotate(-90deg);
}
.chevron.chevron-down { transform: rotate(90deg); }

/* ===== 分析结果 ===== */
.analysis-explain {
  font-size: 12px;
  line-height: 1.7;
  color: var(--text-secondary);
  padding: 8px 10px;
  background: var(--bg-panel);
  border-left: 2px solid var(--accent);
  border-radius: 0 4px 4px 0;
}

/* ===== 步骤说明 ===== */
.panel-step .step-desc {
  font-size: 12px;
  color: var(--text-secondary);
  line-height: 1.6;
  padding: 8px 10px;
  background: var(--accent-soft);
  border-radius: var(--radius-button);
  border-left: 3px solid var(--accent);
}

/* ===== 代码块 ===== */
.code-block {
  font-family: var(--font-mono);
  font-size: 11px;
  line-height: 1.6;
  background: var(--bg-panel);
  padding: 10px 12px;
  border-radius: var(--radius-button);
  overflow-x: auto;
  color: var(--text-primary);
  white-space: pre;
  max-height: 240px;
  overflow-y: auto;
}
.code-block :deep(.ln) {
  color: var(--text-muted);
  margin-right: 8px;
  user-select: none;
  display: inline-block;
  min-width: 20px;
  text-align: right;
}
.code-gen { white-space: pre-wrap; word-break: break-word; }
.copy-btn {
  margin-top: 6px;
  padding: 3px 10px;
  font-size: 11px;
  border: 1px solid var(--border-default);
  border-radius: var(--radius-button);
  background: var(--bg-panel);
  color: var(--text-secondary);
  cursor: pointer;
  transition: all var(--transition-fast);
}
.copy-btn:hover {
  border-color: var(--accent);
  color: var(--accent);
}

/* ===== 底部帧控制栏（深色） ===== */
.ai-footer {
  background: #1c1f26;
  border-top: 1px solid #2a2e38;
  --bg-panel: #1c1f26;
  --bg-elevated: #2a2e38;
  --text-primary: #eceef2;
  --text-secondary: #9da3ae;
  --text-muted: #666d79;
  --border-default: #2b303a;
  --border-strong: #3a414e;
  --accent-soft: rgba(59, 130, 246, 0.15);
  flex-shrink: 0;
}
html.theme-dark .ai-footer {
  background: #171a21;
  --bg-panel: #171a21;
  --bg-elevated: #1d212a;
}

/* ===== 按钮 ===== */
.btn {
  border: 1px solid var(--border-default);
  background: var(--bg-panel);
  color: var(--text-primary);
  cursor: pointer;
  border-radius: var(--radius-button);
  font-size: 13px;
  padding: 7px 14px;
  transition: all var(--transition-fast);
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.btn-sm { padding: 5px 10px; font-size: 12px; }
.btn:hover:not(:disabled) { border-color: var(--border-strong); background: var(--bg-elevated); }
.btn:disabled { opacity: 0.5; cursor: not-allowed; }
.btn-primary {
  background: var(--accent);
  color: #fff;
  border-color: var(--accent);
  font-weight: 600;
}
.btn-primary:hover:not(:disabled) {
  background: var(--accent-hover);
  border-color: var(--accent-hover);
  color: #fff;
  animation: btn-gelatine 0.5s 1;
}
.btn-ghost { background: transparent; }
@keyframes btn-gelatine {
  25% { transform: scale(0.95, 1.05); }
  50% { transform: scale(1.05, 0.95); }
  75% { transform: scale(0.98, 1.02); }
}
.spinner { animation: spin 0.8s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }

/* ===== 配置弹窗 ===== */
.modal-mask {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}
.modal {
  background: var(--bg-panel);
  border-radius: var(--radius-card);
  width: 440px;
  max-width: 92vw;
  box-shadow: var(--shadow-lg);
}
.modal-header {
  padding: 14px 18px;
  border-bottom: 1px solid var(--border-default);
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.modal-header h3 { font-size: 15px; font-weight: 600; }
.modal-close {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 22px;
  line-height: 1;
  color: var(--text-muted);
}
.modal-close:hover { color: var(--text-primary); }
.modal-body { padding: 16px 18px; }
.modal-tip {
  font-size: 12px;
  color: var(--text-muted);
  margin-bottom: 12px;
  padding: 8px 10px;
  background: var(--bg-elevated);
  border-radius: var(--radius-button);
}
.form-row { margin-bottom: 12px; }
.form-row label {
  display: block;
  font-size: 12px;
  color: var(--text-secondary);
  margin-bottom: 4px;
}
.form-row input {
  width: 100%;
  padding: 8px 10px;
  border: 1px solid var(--border-default);
  border-radius: var(--radius-button);
  background: var(--bg-page);
  color: var(--text-primary);
  font-family: var(--font-mono);
  font-size: 12px;
  outline: none;
  transition: border-color var(--transition-fast), box-shadow var(--transition-fast);
}
.form-row input:focus {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px var(--accent-soft);
}
.modal-footer {
  padding: 12px 18px;
  border-top: 1px solid var(--border-default);
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  align-items: center;
}
.test-result {
  margin-top: 8px;
  padding: 8px 10px;
  border-radius: var(--radius-button);
  font-size: 12px;
  line-height: 1.5;
  display: flex;
  gap: 6px;
  align-items: flex-start;
  white-space: pre-wrap;
  word-break: break-word;
}
.test-ok {
  background: rgba(5, 150, 105, 0.08);
  border: 1px solid rgba(5, 150, 105, 0.25);
  color: var(--state-done);
}
.test-fail {
  background: rgba(220, 38, 38, 0.06);
  border: 1px solid rgba(220, 38, 38, 0.2);
  color: var(--state-swap);
}

/* ===== Toast ===== */
.vis-toast {
  position: fixed;
  bottom: 80px;
  right: 32px;
  padding: 10px 16px;
  font-size: 13px;
  border-radius: var(--radius-button);
  box-shadow: var(--shadow-lg);
  z-index: 1000;
  max-width: 420px;
  background: var(--bg-panel);
  color: var(--text-primary);
}
.toast-success { border-left: 3px solid var(--state-done); }
.toast-info { border-left: 3px solid var(--accent); }
.toast-warn { border-left: 3px solid var(--state-current); }

/* ===== 过渡 ===== */
.fade-enter-active, .fade-leave-active { transition: opacity 0.2s var(--ease-out); }
.fade-enter-from, .fade-leave-to { opacity: 0; }

/* ===== 响应式 ===== */
@media (max-width: 1280px) {
  .ai-body { grid-template-columns: 260px 1fr 340px; }
}
@media (max-width: 1024px) {
  .ai-body { grid-template-columns: 240px 1fr 300px; }
}
@media (max-width: 860px) {
  .ai-body { grid-template-columns: 1fr; }
  .ai-left, .ai-right { display: none; }
}
</style>
