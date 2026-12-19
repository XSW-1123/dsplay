/**
 * 算法可视化模块：kmp28
 *
 * @module algorithms/leetcode/kmp28.js
 * @category LeetCode
 * @description 生成「kmp28」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

/**
 * kmpSearch 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} text - 文本串
 * @param {*} pattern - 模式串
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function kmpSearch(d, text, pattern, frameRenderer) {
  const textArr = typeof text === 'string' ? text.split('') : [...text]
  const patArr = typeof pattern === 'string' ? pattern.split('') : [...pattern]
  const next = new Array(patArr.length).fill(0)

  let j = 0
  let i = 1
  d.add({ phase: 'next', i, j, next: [...next], nv: -1, text: textArr, pattern: patArr }, frameRenderer)
  while (i < patArr.length) {
    if (patArr[i] === patArr[j]) {
      j++
      next[i] = j
      i++
      d.add({ phase: 'next', i, j, next: [...next], nv: -1, text: textArr, pattern: patArr }, frameRenderer)
    } else if (j === 0) {
      i++
      d.add({ phase: 'next', i, j, next: [...next], nv: -1, text: textArr, pattern: patArr }, frameRenderer)
    } else {
      d.add({ phase: 'next', i, j, next: [...next], nv: next[j - 1], text: textArr, pattern: patArr }, frameRenderer)
      j = next[j - 1]
      d.add({ phase: 'next', i, j, next: [...next], nv: -1, text: textArr, pattern: patArr }, frameRenderer)
    }
  }
  d.add({ phase: 'next', i, j: -1, next: [...next], nv: -1, text: textArr, pattern: patArr, nextDone: true }, frameRenderer)

  const n = textArr.length
  const m = patArr.length
  i = 0; j = 0
  let startj = 0
  d.add({ phase: 'match', i, j, startj, nv: -1, next: [...next], text: textArr, pattern: patArr }, frameRenderer)
  while (i < n) {
    if (textArr[i] === patArr[j]) {
      j++
      i++
      if (i < n)
        d.add({ phase: 'match', i, j, startj, nv: -1, next: [...next], text: textArr, pattern: patArr }, frameRenderer)
    } else if (j !== 0) {
      if (i < n)
        d.add({ phase: 'match', i, j, startj, nv: next[j - 1], next: [...next], text: textArr, pattern: patArr }, frameRenderer)
      j = next[j - 1]
      startj = (i - j)
      if (i < n)
        d.add({ phase: 'match', i, j, startj, nv: -1, next: [...next], text: textArr, pattern: patArr }, frameRenderer)
    } else {
      i++
      startj = (i - j)
      d.add({ phase: 'match', i, j, startj, nv: -1, next: [...next], text: textArr, pattern: patArr }, frameRenderer)
    }
    if (j === m) {
      d.add({ phase: 'match', i, j, startj, nv: -1, next: [...next], text: textArr, pattern: patArr, found: i - j }, frameRenderer)
      break
    }
  }
}
