/**
 * AI 助手 composable：LLM 调用 + 代码动态执行 + 帧引擎桥接
 * @module composables/useAiAssistant.js
 *
 * 设计要点：
 *  - LLM 走 OpenAI 兼容接口（baseURL + apiKey + model 三要素，存 localStorage）
 *  - 生成的代码用 new Function() 执行，注入 d / a / frameRenderer / clone 四个参数
 *  - 复用 DSPlay 现有 Draw 帧引擎与 createSortArrayRenderer，零侵入
 *  - 状态全部 ref 化，供 AiAssistantPage 直接消费
 */

import { ref, shallowRef } from 'vue'
import { Draw } from '@/core/Draw.js'
import { createSortArrayRenderer } from '@/core/arrayRenderers.js'
import { drawStandardTree } from '@/core/treeRenderers.js'
import { clone } from '@/core/helpers.js'
import { loadOptions, saveOptions, removeOptions } from '@/core/storage.js'
import { SYSTEM_PROMPT, buildUserMessage, buildSystemPrompt } from '@/data/aiPromptTemplate.js'
import { formatExamplesForPrompt } from '@/data/aiAlgoExamples.js'

const STORAGE_KEY = 'ai_assistant_config_v2'

/**
 * 默认配置（通过 Vite dev server proxy 转发到 ModelScope 推理 API，绕过 CORS）
 * apiKey 默认留空，由用户在 AI 助手页自行填写并存入 localStorage
 */
export const DEFAULT_LLM_CONFIG = {
  baseURL: '/llm-proxy/v1',
  apiKey: '',
  model: 'deepseek-ai/DeepSeek-V4-Pro-0813'
}

/**
 * 状态机：idle → loading → success / error → idle
 */
export function useAiAssistant() {
  // ===== LLM 配置（持久化） =====
  // localStorage 中若保存过空 apiKey，不覆盖默认内置 key
  // 若保存过直连智谱的旧 baseURL（http 开头），迁移到本地代理路径绕过 CORS
  const stored = loadOptions(STORAGE_KEY, {})
  const needMigrateBaseURL = typeof stored.baseURL === 'string' && /^https?:/.test(stored.baseURL)
  const llmConfig = ref({
    ...DEFAULT_LLM_CONFIG,
    ...stored,
    baseURL: needMigrateBaseURL ? DEFAULT_LLM_CONFIG.baseURL : (stored.baseURL || DEFAULT_LLM_CONFIG.baseURL),
    ...(stored.apiKey ? {} : { apiKey: DEFAULT_LLM_CONFIG.apiKey })
  })
  function saveLlmConfig(cfg) {
    llmConfig.value = { ...cfg }
    if (cfg.apiKey) saveOptions(STORAGE_KEY, cfg)
    else removeOptions(STORAGE_KEY)
  }

  // ===== 主流程状态 =====
  const status = ref('idle')          // idle | loading | success | error | running
  const errorMsg = ref('')
  const analysis = ref(null)          // { algorithmType, dataStructure, explanation, complexity }
  const visualizerType = ref('array') // array | tree | linkedlist
  const generatedCode = ref('')       // AI 生成的 generatedAlgo 源码（用于展示）
  const displayCode = ref('')         // 给用户看的代码（带行号）
  const stepDescs = ref({})
  const inputData = ref([])
  const inputHint = ref('')           // AI 声明的输入数据含义说明
  const currentMsg = ref('')          // 当前帧的 msg 说明文字（由渲染器回调更新）
  // ===== 帧引擎状态 =====
  const drawInstance = ref(new Draw(300))
  const currentFrame = ref(0)
  const isPlaying = ref(false)
  const currentLine = ref(0)
  const currentStepDesc = ref('')
  const p5Instance = shallowRef(null) // 由 visualizer 组件 emit('ready') 注入

  /**
   * 调用 LLM，返回解析后的 JSON 对象
   * @param {string} userCode 用户代码
   * @param {string} [feedback] 上次失败的错误反馈（用于重试）
   */
  async function callLLM(userCode, feedback = '') {
    const { baseURL, apiKey, model } = llmConfig.value
    if (!apiKey) throw new Error('请先配置 API Key')
    const url = `${baseURL.replace(/\/$/, '')}/chat/completions`
    // 超时控制：90 秒，避免复杂代码生成时无限等待
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 90000)
    let resp
    try {
      resp = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        signal: controller.signal,
        body: JSON.stringify({
          model: model || 'deepseek-ai/DeepSeek-V4-Pro-0813',
          messages: [
            { role: 'system', content: buildSystemPrompt(formatExamplesForPrompt()) },
            { role: 'user', content: buildUserMessage(userCode, feedback) }
          ],
          temperature: 0.1,
          max_tokens: 8192,
          response_format: { type: 'json_object' }
        })
      })
    } catch (e) {
      clearTimeout(timeoutId)
      // 超时
      if (e.name === 'AbortError') {
        throw new Error(
          '该 API 响应超时（90 秒未响应），当前 API 可能不可用或网络不稳定。\n' +
          '建议：\n' +
          '1. 检查网络连接是否正常\n' +
          '2. 更换 API 服务商或接口地址（在左侧配置面板修改 baseURL）\n' +
          '3. 精简代码后重试'
        )
      }
      // fetch 抛 TypeError("Failed to fetch")：连接不上
      if (e instanceof TypeError && /fetch/i.test(e.message)) {
        throw new Error(
          `该 API 连接失败，当前 API 不可用（${baseURL}）。\n` +
          `常见原因：API 地址错误、网络不通、或浏览器跨域拦截。\n` +
          `建议更换 API 接口地址：在左侧配置面板修改 baseURL，\n` +
          `或更换其他支持浏览器调用的 API 服务商。`
        )
      }
      throw e
    }
    clearTimeout(timeoutId)
    if (!resp.ok) {
      const text = await resp.text().catch(() => '')
      // 针对常见 HTTP 错误给出明确提示
      let hint = ''
      if (resp.status === 401) {
        hint = '该 API Key 无效或已过期，当前 API 不可用。\n请检查 API Key 是否正确，或更换其他 API Key。'
      } else if (resp.status === 403) {
        hint = '该 API 无访问权限（403），当前 API 不可用。\n可能原因：Key 无权限、账户欠费、或调用频率超限。\n建议更换 API Key 或联系服务商。'
      } else if (resp.status === 404) {
        hint = `该 API 接口地址不存在（404），当前 API 不可用。\n请检查 baseURL 是否正确（当前: ${baseURL}），或更换 API 接口地址。`
      } else if (resp.status >= 500) {
        hint = `该 API 服务端异常（${resp.status}），当前 API 不可用。\n建议稍后重试，或更换其他 API 服务商。`
      } else {
        hint = `该 API 请求失败（${resp.status}），当前 API 不可用。\n建议检查配置或更换 API 接口。`
      }
      throw new Error(hint + (text ? `\n服务端返回: ${text.slice(0, 150)}` : ''))
    }
    const data = await resp.json()
    const choice = data?.choices?.[0]
    const content = choice?.message?.content
    if (!content) throw new Error('LLM 返回为空')
    // 检测是否因 max_tokens 截断
    if (choice?.finish_reason === 'length') {
      throw new Error(
        'LLM 输出被截断（达到 max_tokens 上限）。生成的代码过长，建议：\n' +
        '1. 精简代码，只保留核心算法逻辑\n' +
        '2. 点击「让 AI 修正」重试，AI 会自动简化\n' +
        '3. 把长代码拆分成小函数逐个可视化'
      )
    }
    return normalizeLLMResult(parseJsonResponse(content), userCode)
  }

  /**
   * 规范化 LLM 返回：修正常见格式问题
   * - displayCode 应为字符串，若 LLM 返回 true/其它类型则回退到原用户代码
   * - inputData 必须是数组
   * - code 必须包含 generatedAlgo 函数定义
   * - visualizerType 限定为 array/tree/linkedlist，其它一律降级为 array
   */
  function normalizeLLMResult(result, fallbackUserCode = '') {
    if (!result || typeof result !== 'object') {
      throw new Error('LLM 返回不是对象')
    }
    // displayCode 回退到用户原始代码（带行号）
    if (typeof result.displayCode !== 'string' || !result.displayCode) {
      result.displayCode = addLineNumbers(fallbackUserCode)
    }
    if (!Array.isArray(result.inputData)) {
      result.inputData = []
    }
    // inputHint 兜底
    if (typeof result.inputHint !== 'string' || !result.inputHint) {
      result.inputHint = '输入数据数组'
    }
    // 简化后的契约：code 是必须的
    if (typeof result.code !== 'string' || !/generatedAlgo\s*\(/.test(result.code)) {
      if (typeof result.code !== 'string') {
        throw new Error(
          'LLM 返回缺少 code 字段。可能原因：\n' +
          '1. 输出被 max_tokens 截断（复杂代码生成内容过长）\n' +
          '2. LLM 未按约定格式返回\n' +
          `返回的字段: ${Object.keys(result).join(', ')}`
        )
      }
      throw new Error(
        'LLM 返回的 code 字段未定义 generatedAlgo 函数。\n' +
        '请确保 code 字段是完整的 generatedAlgo 函数源码，形如：\n' +
        'function generatedAlgo(d, a, frameRenderer) { ... }\n' +
        `code 字段前 200 字符: ${result.code.slice(0, 200)}`
      )
    }
    if (!['array', 'tree', 'linkedlist', 'table'].includes(result.visualizerType)) {
      result.visualizerType = 'array'
    }
    // stepDescs 如果不存在，从 code 中的 msg 字段自动提取
    if (!result.stepDescs || typeof result.stepDescs !== 'object') {
      result.stepDescs = extractStepDescsFromCode(result.code)
    }
    // analysis 简化兼容
    if (!result.analysis) {
      result.analysis = { algorithmType: 'AI 可视化', explanation: '' }
    } else if (typeof result.analysis === 'string') {
      result.analysis = { algorithmType: result.analysis, explanation: '' }
    }
    return result
  }

  /**
   * 给代码加行号前缀（用于 displayCode 展示）
   */
  function addLineNumbers(code) {
    if (!code) return ''
    return code.split('\n').map((line, i) => `${i + 1} | ${line}`).join('\n')
  }

  /**
   * 从生成的 code 中提取 msg 字段，构造 stepDescs
   * 提取 d.add({ ..., msg: 'xxx', lineNumber: N }, ...) 中的 msg 和 lineNumber
   */
  function extractStepDescsFromCode(code) {
    const descs = {}
    // 匹配 msg: '...' 和 lineNumber: N
    const re = /msg\s*:\s*['"`]([^'"`]+)['"`]\s*,\s*lineNumber\s*:\s*(\d+)/g
    const re2 = /lineNumber\s*:\s*(\d+)\s*,\s*[^}]*?msg\s*:\s*['"`]([^'"`]+)['"`]/g
    let m
    while ((m = re.exec(code)) !== null) {
      descs[parseInt(m[2], 10)] = m[1]
    }
    while ((m = re2.exec(code)) !== null) {
      descs[parseInt(m[1], 10)] = m[2]
    }
    return descs
  }

  /**
   * 静态校验 LLM 返回的 code 字段是否包含对应 visualizerType 必需的帧字段
   * 返回错误信息数组（空数组表示通过）
   */
  function validateResult(result) {
    const errors = []
    const code = result.code || ''
    const vType = result.visualizerType
    // 检查 d.add 调用次数（粗略估计帧数）
    const addCount = (code.match(/d\.add\s*\(/g) || []).length
    if (addCount < 3) {
      errors.push(`d.add 调用次数过少（${addCount} 次），无法展示完整算法过程，至少需要 3 次`)
    }
    // 检查对应类型必需的字段
    if (vType === 'table') {
      if (!/rows\s*:/.test(code)) {
        errors.push('table 类型 code 中未找到 rows 字段，必须用 rows: [{name, value}] 推帧')
      }
    } else if (vType === 'array') {
      if (!/array\s*:/.test(code)) {
        errors.push('array 类型 code 中未找到 array 字段')
      }
    } else if (vType === 'tree' || vType === 'linkedlist') {
      if (!/cloned\s*:/.test(code)) {
        errors.push(`${vType} 类型 code 中未找到 cloned 字段`)
      }
    }
    // 检查是否有 lineNumber 字段（用于代码联动）
    if (!/lineNumber\s*:/.test(code)) {
      errors.push('code 中未找到 lineNumber 字段，无法与代码联动')
    }
    // 检查 inputData 与 visualizerType 是否匹配
    if (vType === 'table' && result.inputData.length === 0) {
      errors.push('table 类型 inputData 为空，无法执行（需要让循环跑起来的输入值）')
    }
    // 检查 code 是否引用了参数 a（确保用户修改 inputData 后动画会跟着变）
    // 排除注释中的 a，检查实际代码中是否用了 a
    const codeWithoutComments = code.replace(/\/\/[^\n]*/g, '').replace(/\/\*[\s\S]*?\*\//g, '')
    if (!/\ba\b\s*[\[\.]/.test(codeWithoutComments) && !/\ba\b\s*\)/.test(codeWithoutComments) && !/\ba\b\s*,/.test(codeWithoutComments)) {
      errors.push('code 中未引用参数 a，用户修改 inputData 后动画不会变化。必须从 a 读取输入数据，禁止硬编码')
    }
    return errors
  }

  /**
   * 连通性测试：用一个极小的请求探测接口是否可达（用于 API 配置弹窗的"测试"按钮）
   * @returns {Promise<{ok: boolean, message: string}>}
   */
  async function testConnection() {
    const { baseURL, apiKey, model } = llmConfig.value
    if (!apiKey) return { ok: false, message: '未填写 API Key' }
    const url = `${baseURL.replace(/\/$/, '')}/chat/completions`
    try {
      const resp = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: model || 'deepseek-ai/DeepSeek-V4-Pro-0813',
          messages: [{ role: 'user', content: 'ping' }],
          max_tokens: 1
        })
      })
      if (!resp.ok) {
        const text = await resp.text().catch(() => '')
        return { ok: false, message: `HTTP ${resp.status}: ${text.slice(0, 120)}` }
      }
      return { ok: true, message: '连接成功' }
    } catch (e) {
      if (e instanceof TypeError && /fetch/i.test(e.message)) {
        return {
          ok: false,
          message: `Failed to fetch — 多为 CORS 拦截或网络不通。baseURL=${baseURL}`
        }
      }
      return { ok: false, message: e.message || String(e) }
    }
  }

  /**
   * 容错解析 LLM 返回：尝试直接 JSON.parse，失败则提取 { ... } 块
   */
  function parseJsonResponse(content) {
    // 1. 直接解析
    try { return JSON.parse(content) } catch (_) { /* fallthrough */ }
    // 2. 提取最外层 { ... }
    const m = content.match(/\{[\s\S]*\}/)
    if (m) {
      try { return JSON.parse(m[0]) } catch (e) { /* fallthrough to repair */ }
    }
    // 3. 尝试修复截断的 JSON（max_tokens 不足时常见）
    const repaired = repairTruncatedJson(content)
    if (repaired) {
      try { return JSON.parse(repaired) } catch (_) { /* still fail */ }
    }
    // 4. 终极兜底：从原始内容中提取 code 字段（即使 JSON 整体被截断）
    const codeExtracted = extractCodeFromRawContent(content)
    if (codeExtracted) {
      return codeExtracted
    }
    // 5. 都失败，报详细错误
    const snippet = content.length > 300 ? content.slice(0, 150) + ' ... ' + content.slice(-150) : content
    throw new Error(
      'LLM 返回的 JSON 无法解析。可能原因：\n' +
      '1. 输出被 max_tokens 截断（复杂代码生成内容过长）\n' +
      '2. LLM 返回了非 JSON 格式\n' +
      `内容片段: ${snippet}`
    )
  }

  /**
   * 终极兜底：从截断的 LLM 响应中提取 code 字段
   * 即使 JSON 整体被截断，只要 "code": "..." 部分存在就能提取
   */
  function extractCodeFromRawContent(content) {
    const result = { analysis: { algorithmType: 'AI 可视化', explanation: '' }, visualizerType: 'array', inputData: [], code: '' }
    let found = false

    // 提取 code 字段：匹配 "code": "..." （含转义引号）
    const codeMatch = content.match(/"code"\s*:\s*"((?:[^"\\]|\\.)*)"/s)
    if (codeMatch) {
      result.code = JSON.parse('"' + codeMatch[1] + '"')
      found = true
    }

    // 截断兜底：code 字段没有闭合引号（在 code 值中间被截断）
    if (!found) {
      const startMatch = content.match(/"code"\s*:\s*"/)
      if (startMatch) {
        const startIdx = startMatch.index + startMatch[0].length
        let endIdx = content.length
        // 尝试找到最后一个完整的 d.add(..., frameRenderer) 调用
        const lastComplete = content.lastIndexOf('}, frameRenderer)')
        if (lastComplete > startIdx) {
          endIdx = lastComplete + '}, frameRenderer)'.length
        }
        // 还要找到闭合的函数大括号
        const lastBrace = content.lastIndexOf('}')
        if (lastBrace > endIdx) endIdx = lastBrace + 1
        // 提取并反转义
        let rawCode = content.slice(startIdx, endIdx)
        // 反转义常见转义序列
        rawCode = rawCode.replace(/\\n/g, '\n').replace(/\\t/g, '\t').replace(/\\"/g, '"').replace(/\\\\/g, '\\')
        // 确保函数闭合
        let openBraces = 0
        for (const c of rawCode) {
          if (c === '{') openBraces++
          else if (c === '}') openBraces--
        }
        while (openBraces > 0) { rawCode += '\n}'; openBraces-- }
        if (openBraces < 0) {
          // 多余的闭合括号，截掉
          let fix = rawCode
          for (let i = 0; i < Math.abs(openBraces); i++) {
            const idx = fix.lastIndexOf('}')
            if (idx > 0) fix = fix.slice(0, idx)
          }
          rawCode = fix
        }
        result.code = rawCode
        found = true
      }
    }

    // 如果 code 字段用反引号包裹（LLM 偶尔这样）
    if (!found) {
      const codeMatch2 = content.match(/"code"\s*:\s*`([^`]*)`/s)
      if (codeMatch2) {
        result.code = codeMatch2[1]
        found = true
      }
    }

    if (!found) return null

    // 提取 visualizerType
    const vTypeMatch = content.match(/"visualizerType"\s*:\s*"(\w+)"/)
    if (vTypeMatch) result.visualizerType = vTypeMatch[1]

    // 提取 inputData
    const inputMatch = content.match(/"inputData"\s*:\s*\[([^\]]*)\]/)
    if (inputMatch) {
      try {
        result.inputData = JSON.parse('[' + inputMatch[1] + ']')
      } catch (_) { /* 用默认空数组 */ }
    }

    // 提取 analysis.algorithmType
    const algoMatch = content.match(/"algorithmType"\s*:\s*"([^"]*)"/)
    if (algoMatch) result.analysis.algorithmType = algoMatch[1]

    return result
  }

  /**
   * 尝试修复被截断的 JSON 字符串
   * 策略：补全缺失的引号、括号、大括号
   */
  function repairTruncatedJson(content) {
    // 提取从第一个 { 开始的部分
    const start = content.indexOf('{')
    if (start === -1) return null
    let s = content.slice(start)
    // 去掉末尾不完整的部分（未闭合的字符串值）
    // 找到最后一个完整的 key-value 或逗号
    // 简单策略：统计未闭合的 { 和 "
    let braces = 0
    let brackets = 0
    let inString = false
    let escape = false
    let lastValidPos = 0
    for (let i = 0; i < s.length; i++) {
      const c = s[i]
      if (escape) { escape = false; continue }
      if (c === '\\') { escape = true; continue }
      if (c === '"') { inString = !inString; continue }
      if (inString) continue
      if (c === '{') braces++
      else if (c === '}') braces--
      else if (c === '[') brackets++
      else if (c === ']') brackets--
      // 记录最后一个可能是完整值的位置（逗号或闭合括号后）
      if (c === ',' || c === '}' || c === ']') lastValidPos = i + 1
    }
    // 截断到最后一个完整位置
    if (lastValidPos > 0 && lastValidPos < s.length) {
      s = s.slice(0, lastValidPos)
    }
    // 如果在字符串中被截断，闭合字符串
    if (inString) s += '"'
    // 移除末尾可能的逗号（JSON 不允许尾逗号）
    s = s.replace(/,\s*$/, '')
    // 补全括号
    braces = 0; brackets = 0; inString = false; escape = false
    for (let i = 0; i < s.length; i++) {
      const c = s[i]
      if (escape) { escape = false; continue }
      if (c === '\\') { escape = true; continue }
      if (c === '"') { inString = !inString; continue }
      if (inString) continue
      if (c === '{') braces++
      else if (c === '}') braces--
      else if (c === '[') brackets++
      else if (c === ']') brackets--
    }
    // 移除末尾不完整的 key:（如 "code": 后面没有值）
    s = s.replace(/,\s*"[^"]+"\s*:\s*$/, '')
    s = s.replace(/"[^"]+"\s*:\s*$/, '')
    // 再次移除尾逗号
    s = s.replace(/,\s*$/, '')
    for (let i = 0; i < brackets; i++) s += ']'
    for (let i = 0; i < braces; i++) s += '}'
    return s
  }

  /**
   * 创建链表 frameRenderer（支持单链表和多链表场景）
   * 帧字段：cloned [{value, next}], cloned2?, merged?, highlights/markers/labels?, msg?, lineNumber?
   */
  function createLinkedListRenderer(p5, onLineChange, onMsgChange, title = '') {
    const NODE_W = 44
    const ARROW_W = 24
    const NODE_H = 30
    const COLOR_DEFAULT = [103, 205, 204]   // 青绿 #67cdcc
    const COLOR_HIGHLIGHT = [240, 141, 73]  // 橙 #f08d49
    const COLOR_DONE = [0, 255, 153]        // 绿 #00FF99
    const COLOR_MARK = [255, 99, 99]        // 红 #ff6363（匹配/替换标记）
    const COLOR_TEXT = [255, 255, 255]
    const COLOR_LABEL = [102, 102, 102]
    const COLOR_ARROW = [153, 153, 153]
    const ROW_H = 70

    return (frame) => {
      const {
        cloned, cloned2, merged,
        highlights = [], highlights2 = null, highlights3 = null,
        markers = [], markers2 = [], markers3 = [],
        labels = [], mergedDone = true, msg, lineNumber
      } = frame

      // 清空画布
      p5.clear()

      // 画一条链表
      const drawList = (nodes, startY, label, highlightIdxs = [], opts = {}) => {
        const { done = false, markIdxs = [] } = opts
        // 画标签
        p5.fill(...COLOR_LABEL)
        p5.textSize(12)
        p5.textAlign(p5.LEFT, p5.BOTTOM)
        p5.text(label, 16, startY - 4)

        if (!nodes || nodes.length === 0) {
          p5.fill(153, 153, 153)
          p5.textSize(12)
          p5.textAlign(p5.LEFT, p5.CENTER)
          p5.text('null', 60, startY)
          return
        }

        const startX = 60
        const totalW = nodes.length * (NODE_W + ARROW_W)
        // 如果太宽，缩小节点
        let nw = NODE_W, aw = ARROW_W
        const maxW = (p5.width || 800) - 80
        if (totalW > maxW) {
          const scale = maxW / totalW
          nw = Math.max(20, NODE_W * scale)
          aw = Math.max(8, ARROW_W * scale)
        }

        nodes.forEach((node, i) => {
          const x = startX + i * (nw + aw)
          const isHi = highlightIdxs.includes(i)
          const isMark = markIdxs.includes(i)
          let color = COLOR_DEFAULT
          if (done) color = COLOR_DONE
          else if (isHi) color = COLOR_HIGHLIGHT
          else if (isMark) color = COLOR_MARK

          // 节点矩形
          p5.fill(...color)
          p5.stroke(204, 204, 204)
          p5.strokeWeight(1)
          p5.rect(x, startY - NODE_H / 2, nw, NODE_H, 4)
          if (isMark) {
            p5.noFill()
            p5.stroke(...COLOR_MARK)
            p5.strokeWeight(2)
            p5.rect(x, startY - NODE_H / 2, nw, NODE_H, 4)
          }

          // 值文本
          p5.fill(...COLOR_TEXT)
          p5.noStroke()
          p5.textSize(13)
          p5.textAlign(p5.CENTER, p5.CENTER)
          p5.text(String(node.value), x + nw / 2, startY)

          // 箭头到下一节点
          if (i < nodes.length - 1) {
            p5.stroke(...COLOR_ARROW)
            p5.strokeWeight(1.5)
            p5.line(x + nw, startY, x + nw + aw, startY)
            // 箭头头
            p5.line(x + nw + aw - 4, startY - 3, x + nw + aw, startY)
            p5.line(x + nw + aw - 4, startY + 3, x + nw + aw, startY)
          } else {
            // 末节点 -> null
            p5.fill(153, 153, 153)
            p5.noStroke()
            p5.textSize(11)
            p5.textAlign(p5.LEFT, p5.CENTER)
            p5.text('null', x + nw + 5, startY)
          }
        })
      }

      // 布局：多链表分多行，整体垂直居中
      const totalRows = (cloned ? 1 : 0) + (cloned2 ? 1 : 0) + (merged ? 1 : 0)
      const totalH = totalRows * ROW_H
      let y = Math.max(60, (p5.height - totalH) / 2 + 20)
      const hasMulti = cloned2 || merged
      const customLabels = Array.isArray(labels) && labels.length
      const l0 = customLabels && labels[0] ? labels[0] : (hasMulti ? 'list1' : 'list')
      const l1 = customLabels && labels[1] ? labels[1] : 'list2'
      const l2 = customLabels && labels[2] ? labels[2] : 'merged'
      if (cloned) {
        drawList(cloned, y, l0, highlights, { markIdxs: markers })
        y += ROW_H
      }
      if (cloned2) {
        drawList(cloned2, y, l1, highlights2 !== null ? highlights2 : highlights, { markIdxs: markers2 })
        y += ROW_H
      }
      if (merged) {
        drawList(merged, y, l2, highlights3 !== null ? highlights3 : [], { done: mergedDone, markIdxs: markers3 })
        y += ROW_H
      }

      // msg 通过回调传给 HTML 层
      if (onMsgChange) onMsgChange(msg || '')
      if (lineNumber) {
        onLineChange(lineNumber)
      }
    }
  }

  /**
   * 创建变量状态表 frameRenderer（用于纯计算/数学/DP/字符串遍历类算法）
   * 帧字段：rows: [{name, value}], highlights: [idx], msg, lineNumber
   * 渲染：表格每行一个变量，高亮行橙色，底部显示 msg
   */
  function createTableRenderer(p5, onLineChange, onMsgChange, title = '') {
    const COLOR_DEFAULT = [103, 205, 204]   // 青绿
    const COLOR_HIGHLIGHT = [240, 141, 73]  // 橙
    const COLOR_TEXT = [255, 255, 255]
    const COLOR_LABEL = [102, 102, 102]
    const ROW_H = 32
    const NAME_W = 100
    const VAL_W = 80
    const TOTAL_W = NAME_W + VAL_W

    return (frame) => {
      const { rows = [], highlights = [], msg, lineNumber } = frame

      p5.clear()

      // 表格水平垂直居中
      const tableH = rows.length * ROW_H
      const TABLE_X = Math.max(40, (p5.width - TOTAL_W) / 2)
      const startY = Math.max(40, (p5.height - tableH) / 2)

      // 表头
      p5.fill(...COLOR_LABEL)
      p5.noStroke()
      p5.textSize(11)
      p5.textAlign(p5.LEFT, p5.BOTTOM)
      p5.text('变量', TABLE_X, startY - 4)
      p5.text('值', TABLE_X + NAME_W, startY - 4)

      // 表格行
      rows.forEach((row, i) => {
        const y = startY + i * ROW_H
        const isHi = highlights.includes(i)
        const color = isHi ? COLOR_HIGHLIGHT : COLOR_DEFAULT

        // 变量名格子
        p5.fill(...color)
        p5.stroke(204, 204, 204)
        p5.strokeWeight(1)
        p5.rect(TABLE_X, y, NAME_W, ROW_H - 4, 4, 0, 0, 4)
        p5.fill(...COLOR_TEXT)
        p5.noStroke()
        p5.textSize(13)
        p5.textAlign(p5.CENTER, p5.CENTER)
        p5.text(String(row.name), TABLE_X + NAME_W / 2, y + (ROW_H - 4) / 2)

        // 值格子
        p5.fill(255)
        p5.stroke(204, 204, 204)
        p5.strokeWeight(1)
        p5.rect(TABLE_X + NAME_W, y, VAL_W, ROW_H - 4, 0, 4, 4, 0)
        p5.fill(isHi ? [240, 141, 73] : [51, 51, 51])
        p5.noStroke()
        p5.textSize(13)
        p5.textAlign(p5.CENTER, p5.CENTER)
        p5.text(String(row.value), TABLE_X + NAME_W + VAL_W / 2, y + (ROW_H - 4) / 2)
      })

      // msg 通过回调传给 HTML 层
      if (onMsgChange) onMsgChange(msg || '')
      if (lineNumber) {
        onLineChange(lineNumber)
      }
    }
  }

  /**
   * 动态执行 AI 生成的代码，把帧推入 drawInstance
   * @param {string} code 生成的 generatedAlgo 函数源码
   * @param {any[]} data 输入数据
   * @param {string} vType visualizerType
   */
  function executeGeneratedCode(code, data, vType) {
    // 重建 Draw 实例，绑定帧回调
    const draw = new Draw(300)
    draw.onFrameChange = (idx) => {
      currentFrame.value = idx
      // 同步行号与步骤说明（从帧闭包里读 lineNumber，但闭包已封装，这里用 stepDescs 当索引）
      // 实际上 createSortArrayRenderer 内部会调用 onLineChange，那里更新 currentLine
    }
    drawInstance.value = draw

    // 根据可视化类型构造 frameRenderer
    const onMsgChange = (msg) => { currentMsg.value = msg || '' }
    let frameRenderer
    if (vType === 'array') {
      if (!p5Instance.value) throw new Error('画布未就绪，无法创建数组渲染器')
      const inner = createSortArrayRenderer(
        p5Instance.value,
        (ln) => { currentLine.value = ln; currentStepDesc.value = stepDescs.value[ln] || '' },
        30, 20, false, '' // title 传空，由 HTML 层显示
      )
      // 包装层：提取 msg 和 data.label 传给 HTML 层
      frameRenderer = (frame) => {
        inner(frame)
        const msg = frame.msg || (frame.data && frame.data.label) || ''
        onMsgChange(msg)
      }
    } else if (vType === 'tree') {
      if (!p5Instance.value) throw new Error('画布未就绪，无法创建树渲染器')
      const treeParams = { DIAMETER: 25, treeDepth: 5 }
      frameRenderer = (frame) => {
        if (frame.cloned) {
          drawStandardTree(p5Instance.value, frame.cloned, treeParams, {
            textYOffset: 4,
            startY: 12,
            ...(frame.ancestorFromLeft != null ? { ancestorFromLeft: frame.ancestorFromLeft } : {}),
            ...(frame.ancestorFromRight != null ? { ancestorFromRight: frame.ancestorFromRight } : {})
          })
        }
        if (frame.lineNumber) {
          currentLine.value = frame.lineNumber
          currentStepDesc.value = stepDescs.value[frame.lineNumber] || ''
        }
        onMsgChange(frame.msg || '')
      }
    } else if (vType === 'linkedlist') {
      if (!p5Instance.value) throw new Error('画布未就绪，无法创建链表渲染器')
      frameRenderer = createLinkedListRenderer(
        p5Instance.value,
        (ln) => { currentLine.value = ln; currentStepDesc.value = stepDescs.value[ln] || '' },
        onMsgChange,
        analysis.value?.algorithmType || '链表可视化'
      )
    } else if (vType === 'table') {
      if (!p5Instance.value) throw new Error('画布未就绪，无法创建表格渲染器')
      frameRenderer = createTableRenderer(
        p5Instance.value,
        (ln) => { currentLine.value = ln; currentStepDesc.value = stepDescs.value[ln] || '' },
        onMsgChange,
        analysis.value?.algorithmType || '变量状态'
      )
    } else {
      throw new Error('暂不支持 ' + vType + ' 类型可视化，请尝试数组、树或链表相关算法')
    }

    // 用 new Function 执行（注入 clone 作为参数）
    // code 形如：function generatedAlgo(d, a, frameRenderer) { ... }
    // 包装为：(function(){ <code>; return generatedAlgo; })() 然后调用
    const wrapper = `
      ${code}
      return typeof generatedAlgo === 'function' ? generatedAlgo : null;
    `
    // eslint-disable-next-line no-new-func
    const getFn = new Function('clone', wrapper)
    const fn = getFn(clone)
    if (typeof fn !== 'function') {
      throw new Error('生成的代码未定义 generatedAlgo 函数')
    }

    // 拷贝输入数据（避免被算法原地修改后丢失原值）
    const inputDataCopy = Array.isArray(data) ? [...data] : data
    try {
      fn(draw, inputDataCopy, frameRenderer)
    } catch (e) {
      throw new Error('生成代码执行失败: ' + e.message)
    }

    if (draw.totalFrames === 0) {
      throw new Error('生成的代码未产生任何帧')
    }
    // 跳到首帧并播放
    currentFrame.value = 0
    isPlaying.value = false
  }

  // 保存最近一次用户代码，用于失败后重试
  const lastUserCode = ref('')
  // 重试次数上限
  const MAX_RETRY = 2

  /**
   * 主入口：分析用户代码并生成可视化
   * 内置静态校验 + 失败重试机制：
   *   - 调用 LLM 后用 validateResult 静态校验 code 字段
   *   - 校验不通过则带 feedback 重试，最多 MAX_RETRY 次
   */
  async function analyzeAndVisualize(userCode) {
    if (!userCode || !userCode.trim()) {
      errorMsg.value = '请输入算法代码'
      status.value = 'error'
      return
    }
    lastUserCode.value = userCode
    status.value = 'loading'
    errorMsg.value = ''
    analysis.value = null

    let feedback = ''
    let result = null
    for (let attempt = 0; attempt <= MAX_RETRY; attempt++) {
      try {
        result = await callLLM(userCode, feedback)
        if (!result.code) throw new Error('LLM 返回缺少 code 字段')
        if (!result.visualizerType) throw new Error('LLM 返回缺少 visualizerType 字段')

        // 静态校验
        const errors = validateResult(result)
        if (errors.length > 0) {
          // 校验失败：构造 feedback 进入下一轮重试
          feedback = errors.map((e, i) => `${i + 1}. ${e}`).join('\n')
          if (attempt < MAX_RETRY) {
            // 继续重试
            continue
          }
          // 重试次数用尽，仍然带病接受（让用户看到结果，后续 runGeneratedCode 会再报动态错误）
        }

        // 校验通过（或重试用尽）
        analysis.value = result.analysis || {}
        visualizerType.value = result.visualizerType
        generatedCode.value = result.code
        displayCode.value = result.displayCode || userCode
        stepDescs.value = result.stepDescs || {}
        inputData.value = result.inputData || []
        inputHint.value = result.inputHint || '输入数据数组'
        status.value = 'success'
        return
      } catch (e) {
        if (attempt < MAX_RETRY) {
          feedback = `执行异常: ${e.message || String(e)}`
          continue
        }
        status.value = 'error'
        errorMsg.value = e.message || String(e)
        return
      }
    }
  }

  /**
   * 用上次的错误反馈手动重试一次（暴露给页面的"重试"按钮）
   */
  async function retryWithFeedback(feedback) {
    if (!lastUserCode.value) {
      errorMsg.value = '没有可重试的代码'
      status.value = 'error'
      return
    }
    status.value = 'loading'
    errorMsg.value = ''
    try {
      const result = await callLLM(lastUserCode.value, feedback)
      const errors = validateResult(result)
      analysis.value = result.analysis || {}
      visualizerType.value = result.visualizerType
      generatedCode.value = result.code
      displayCode.value = result.displayCode || lastUserCode.value
      stepDescs.value = result.stepDescs || {}
      inputData.value = result.inputData || []
      inputHint.value = result.inputHint || '输入数据数组'
      status.value = 'success'
      if (errors.length > 0) {
        // 静态校验仍有问题，但不阻塞，提示用户
        errorMsg.value = '静态校验提示：' + errors.join('；')
      }
    } catch (e) {
      status.value = 'error'
      errorMsg.value = e.message || String(e)
    }
  }

  /**
   * 在 p5 就绪后调用：执行生成的代码并开始播放
   */
  function runGeneratedCode() {
    if (!generatedCode.value) return
    status.value = 'running'
    try {
      executeGeneratedCode(generatedCode.value, inputData.value, visualizerType.value)
      isPlaying.value = true
      drawInstance.value.play()
    } catch (e) {
      status.value = 'error'
      errorMsg.value = e.message || String(e)
    }
  }

  // ===== 播放控制（代理 Draw 实例） =====
  function play() {
    drawInstance.value.play()
    isPlaying.value = true
  }
  function pause() {
    drawInstance.value.pause()
    isPlaying.value = false
  }
  function stop() {
    drawInstance.value.stop()
    isPlaying.value = false
    currentFrame.value = 0
  }
  function prev() {
    drawInstance.value.prev()
    currentFrame.value = drawInstance.value.currentFrame
  }
  function next() {
    drawInstance.value.next()
    currentFrame.value = drawInstance.value.currentFrame
  }
  function goTo(idx) {
    drawInstance.value.goTo(idx)
    currentFrame.value = idx
  }

  /**
   * 重置全部状态（切换示例或重试时调用）
   */
  function reset() {
    status.value = 'idle'
    errorMsg.value = ''
    analysis.value = null
    generatedCode.value = ''
    displayCode.value = ''
    stepDescs.value = {}
    inputData.value = []
    inputHint.value = ''
    currentMsg.value = ''
    currentFrame.value = 0
    currentLine.value = 0
    currentStepDesc.value = ''
    isPlaying.value = false
    drawInstance.value = new Draw(300)
  }

  return {
    // 配置
    llmConfig, saveLlmConfig,
    // 状态
    status, errorMsg, analysis, visualizerType,
    generatedCode, displayCode, stepDescs, inputData, inputHint,
    lastUserCode,
    // 帧引擎
    drawInstance, currentFrame, isPlaying, currentLine, currentStepDesc, currentMsg,
    p5Instance,
    // 操作
    analyzeAndVisualize, runGeneratedCode, reset, testConnection, retryWithFeedback,
    play, pause, stop, prev, next, goTo
  }
}
