<!-- 组件：components/common/CodePanel.vue
     代码面板：高亮当前执行行并展示步骤说明 -->
<template>
  <div class="code-panel" :style="{ display: visible ? 'flex' : 'none' }">
    <div v-if="description && !editMode" class="code-desc">{{ description }}</div>

    <!-- 工具栏 -->
    <div class="code-toolbar">
      <span class="code-lang">Java</span>
      <div class="code-tools">
        <button v-if="!editMode" class="tool-btn" @click="enterEdit" title="编辑代码">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
          </svg>
          编辑
        </button>
        <template v-else>
          <button class="tool-btn tool-primary" @click="applyEdit" title="应用（校验并保存）">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
            应用
          </button>
          <button class="tool-btn" @click="cancelEdit" title="取消编辑">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </template>
      </div>
    </div>

    <!-- 错误提示 -->
    <div v-if="error" class="code-error">
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
      </svg>
      <span>{{ error }}</span>
    </div>

    <!-- 查看模式：高亮代码 -->
    <pre v-if="!editMode" ref="codePre" :data-line="lineNumber" class="code-view"><code class="language-java">{{ displayCode }}</code></pre>

    <!-- 编辑模式：textarea + 行号 -->
    <div v-else class="code-edit">
      <div class="line-numbers" aria-hidden="true">
        <span v-for="n in lineCount" :key="n">{{ n }}</span>
      </div>
      <textarea
        ref="editArea"
        v-model="editedCode"
        class="code-textarea"
        spellcheck="false"
        @scroll="syncScroll"
        @keydown.tab.prevent="handleTab"
      ></textarea>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, nextTick } from 'vue'

const props = defineProps({
  code: { type: String, default: '' },
  lineNumber: { type: Number, default: 0 },
  visible: { type: Boolean, default: false },
  description: { type: String, default: '' }
})
const emit = defineEmits(['update:code'])

const codePre = ref(null)
const editArea = ref(null)
const editMode = ref(false)
const editedCode = ref('')
const error = ref('')
const displayCode = ref(props.code)

watch(() => props.code, (v) => {
  displayCode.value = v
})

watch(() => [props.lineNumber, props.visible, displayCode.value], async () => {
  if (props.visible && !editMode.value && codePre.value) {
    await nextTick()
    if (window.Prism) {
      if (props.lineNumber > 0 && props.lineNumber < 1000) {
        codePre.value.setAttribute('data-line', props.lineNumber)
      } else {
        codePre.value.removeAttribute('data-line')
      }
      window.Prism.highlightAllUnder(codePre.value)
    }
  }
}, { flush: 'post' })

const lineCount = computed(() => editedCode.value.split('\n').length)

function enterEdit() {
  editedCode.value = displayCode.value
  error.value = ''
  editMode.value = true
  nextTick(() => editArea.value?.focus())
}

function cancelEdit() {
  editMode.value = false
  error.value = ''
}

function applyEdit() {
  error.value = ''
  const code = editedCode.value
  if (!code.trim()) {
    error.value = '代码不能为空'
    return
  }
  const bracketErr = validateBrackets(code)
  if (bracketErr) {
    error.value = bracketErr
    return
  }
  if (/\b(public|private|protected|static|void|int|boolean|class|new|return|if|else|for|while)\b/.test(code) === false && /(\w+\s*\([^)]*\)\s*\{)/.test(code) === false) {
    error.value = '未检测到有效的方法或关键字，请检查代码完整性'
    return
  }
  displayCode.value = code
  emit('update:code', code)
  editMode.value = false
  nextTick(() => {
    if (window.Prism && codePre.value) window.Prism.highlightAllUnder(codePre.value)
  })
}

function validateBrackets(code) {
  const stack = []
  const pairs = { ')': '(', ']': '[', '}': '{' }
  const opens = '([{'
  let line = 1
  for (let i = 0; i < code.length; i++) {
    const ch = code[i]
    if (ch === '\n') line++
    if (opens.includes(ch)) stack.push({ ch, line })
    else if (pairs[ch]) {
      if (stack.length === 0) return `第 ${line} 行：多余的 '${ch}'`
      const top = stack.pop()
      if (top.ch !== pairs[ch]) return `第 ${line} 行：括号不匹配，'${ch}' 应为 '${reverseBracket(top.ch)}'`
    }
  }
  if (stack.length > 0) {
    const top = stack[stack.length - 1]
    return `第 ${top.line} 行：'${top.ch}' 未闭合`
  }
  return ''
}

function reverseBracket(ch) {
  return { '(': ')', '[': ']', '{': '}' }[ch] || ch
}

function syncScroll() {
  const ln = document.querySelector('.line-numbers')
  if (ln && editArea.value) ln.scrollTop = editArea.value.scrollTop
}

function handleTab(e) {
  const ta = e.target
  const start = ta.selectionStart
  const end = ta.selectionEnd
  editedCode.value = editedCode.value.substring(0, start) + '  ' + editedCode.value.substring(end)
  nextTick(() => {
    ta.selectionStart = ta.selectionEnd = start + 2
  })
}
</script>

<style scoped>
.code-panel {
  background: var(--bg-page);
  flex: 1;
  display: flex;
  flex-direction: column;
  min-height: 0;
  border-radius: 4px;
  overflow: hidden;
}
.code-desc {
  padding: 6px 10px;
  font-size: 12px;
  color: var(--accent);
  background: var(--accent-soft);
  border-bottom: 1px solid rgba(105, 195, 181, 0.2);
  font-family: var(--font-mono);
  line-height: 1.5;
  flex-shrink: 0;
}

/* 工具栏 */
.code-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 4px 8px;
  background: var(--bg-elevated);
  border-bottom: 1px solid var(--border-default);
  flex-shrink: 0;
}
.code-lang {
  font-family: var(--font-mono);
  font-size: 10px;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
.code-tools { display: flex; gap: 4px; }
.tool-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 8px;
  font-size: 11px;
  background: transparent;
  border: 1px solid var(--border-default);
  border-radius: 4px;
  color: var(--text-secondary);
  transition: all var(--transition-fast);
}
.tool-btn:hover {
  color: var(--accent);
  border-color: var(--accent);
}
.tool-btn:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 1px;
}
.tool-primary {
  color: var(--accent);
  border-color: rgba(105, 195, 181, 0.4);
  background: var(--accent-soft);
}
.tool-primary:hover {
  background: rgba(105, 195, 181, 0.2);
  border-color: var(--accent);
}

/* 错误提示 */
.code-error {
  display: flex;
  align-items: flex-start;
  gap: 6px;
  padding: 8px 10px;
  font-size: 12px;
  color: var(--state-swap);
  background: rgba(217, 123, 114, 0.10);
  border-bottom: 1px solid rgba(217, 123, 114, 0.25);
  font-family: var(--font-mono);
  line-height: 1.5;
  flex-shrink: 0;
}
.code-error svg { flex-shrink: 0; margin-top: 1px; }

/* 查看模式 */
.code-view {
  margin: 0;
  padding: 10px 12px;
  background: transparent;
  font-family: var(--font-mono);
  font-size: 12.5px;
  line-height: 1.75;
  flex: 1;
  overflow: auto;
  min-height: 0;
}

/* 编辑模式 */
.code-edit {
  flex: 1;
  display: flex;
  min-height: 0;
  overflow: hidden;
}
.line-numbers {
  flex-shrink: 0;
  padding: 10px 8px 10px 10px;
  text-align: right;
  font-family: var(--font-mono);
  font-size: 12.5px;
  line-height: 1.75;
  color: var(--text-muted);
  background: var(--bg-elevated);
  border-right: 1px solid var(--border-default);
  overflow: hidden;
  user-select: none;
}
.line-numbers span { display: block; }
.code-textarea {
  flex: 1;
  padding: 10px 12px;
  background: transparent;
  border: none;
  outline: none;
  resize: none;
  font-family: var(--font-mono);
  font-size: 12.5px;
  line-height: 1.75;
  color: var(--text-primary);
  white-space: pre;
  overflow: auto;
  tab-size: 2;
}
.code-textarea:focus { outline: none; }
</style>
