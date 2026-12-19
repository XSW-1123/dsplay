/**
 * 算法可视化模块：validparentheses20
 *
 * @module algorithms/leetcode/validparentheses20.js
 * @category LeetCode
 * @description 生成「validparentheses20」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

import { clone } from '@/core/helpers.js'

const PAIR = { ')': '(', ']': '[', '}': '{' }
const OPEN = new Set(['(', '[', '{'])

/**
 * isValid 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} s - 输入字符串
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function isValid(d, s, frameRenderer) {
  const stack = []
  d.add({ cloned: clone({ stack, s, i: -1, ch: '', msg: '初始空栈', done: false, valid: true }) }, frameRenderer)

  for (let i = 0; i < s.length; i++) {
    const ch = s[i]
    if (OPEN.has(ch)) {
      stack.push(ch)
      d.add({ cloned: clone({ stack, s, i, ch, msg: `'${ch}' 入栈`, done: false, valid: true }) }, frameRenderer)
    } else if (PAIR[ch] !== undefined) {
      if (stack.length === 0) {
        d.add({ cloned: clone({ stack, s, i, ch, msg: `'${ch}' 无匹配左括号 → 无效`, done: false, valid: false }) }, frameRenderer)
        d.add({ cloned: clone({ stack, s, i, ch, msg: '结果: false', done: true, valid: false }) }, frameRenderer)
        return false
      }
      const top = stack[stack.length - 1]
      if (top === PAIR[ch]) {
        stack.pop()
        d.add({ cloned: clone({ stack, s, i, ch, msg: `'${ch}' 匹配栈顶 '${top}'，出栈`, done: false, valid: true }) }, frameRenderer)
      } else {
        d.add({ cloned: clone({ stack, s, i, ch, msg: `'${ch}' 期望 '${PAIR[ch]}' 但栈顶为 '${top}' → 无效`, done: false, valid: false }) }, frameRenderer)
        d.add({ cloned: clone({ stack, s, i, ch, msg: '结果: false', done: true, valid: false }) }, frameRenderer)
        return false
      }
    }
  }

  const valid = stack.length === 0
  d.add({ cloned: clone({ stack, s, i: s.length - 1, ch: '', msg: valid ? '栈空，结果: true' : `栈未空，剩余 ${stack.length} 个 → false`, done: true, valid }) }, frameRenderer)
  return valid
}
