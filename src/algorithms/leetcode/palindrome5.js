/**
 * 算法可视化模块：palindrome5
 *
 * @module algorithms/leetcode/palindrome5.js
 * @category LeetCode
 * @description 生成「palindrome5」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

import { clone } from '@/core/helpers.js'
/**
 * longestPalindrome 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} s - 输入字符串
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function longestPalindrome(d, s, frameRenderer) {
  const chars = typeof s === 'string' ? s.split('') : s
  const str = chars.join('')
  let maxSub = { i: 0, length: 1 }

  d.add({ cloned: clone({ maxSub: { ...maxSub }, i: 0, j: 0, chars, done: false }) }, frameRenderer)

  // 偶数长度回文
  for (let i = 0; i < str.length - 1; i++) {
    d.add({ cloned: clone({ maxSub: { ...maxSub }, i, j: i + 1, chars, done: false }) }, frameRenderer)
    extend(str, i, i + 1)
  }
  // 奇数长度回文
  for (let i = 0; i < str.length - 1; i++) {
    d.add({ cloned: clone({ maxSub: { ...maxSub }, i, j: i, chars, done: false }) }, frameRenderer)
    extend(str, i, i)
  }

  d.add({ cloned: clone({ maxSub: { ...maxSub }, i: maxSub.i, j: maxSub.i + maxSub.length - 1, chars, done: true }) }, frameRenderer)
  return str.substr(maxSub.i, maxSub.length)

  function extend(str, i, j) {
    while (i >= 0 && j < str.length && str[i] === str[j]) {
      i--
      j++
      if (i >= 0 && j < str.length && str[i] === str[j]) {
        d.add({ cloned: clone({ maxSub: { ...maxSub }, i, j, chars, done: false }) }, frameRenderer)
      }
    }
    i++
    if (j - i > maxSub.length) {
      maxSub = { i, length: j - i }
    }
  }
}
