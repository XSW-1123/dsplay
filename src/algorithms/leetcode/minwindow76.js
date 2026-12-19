/**
 * 算法可视化模块：minwindow76
 *
 * @module algorithms/leetcode/minwindow76.js
 * @category LeetCode
 * @description 生成「minwindow76」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

import { clone } from '@/core/helpers.js'
/**
 * minWindow 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} data - 输入数据
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function minWindow(d, data, frameRenderer) {
  const s = 'ADOBECODEBANC', t = 'ABC'
  const need = {}, window = {}
  for (const c of t) need[c] = (need[c] || 0) + 1
  let left = 0, right = 0, valid = 0, start = 0, minLen = Infinity
  while (right < s.length) {
    const c = s[right]
    if (need[c]) { window[c] = (window[c] || 0) + 1; if (window[c] === need[c]) valid++ }
    d.add({ cloned: clone({ s, t, left, right, valid, need, window: {...window}, minLen: minLen === Infinity ? '∞' : minLen, start, msg: '右扩 ' + c }) }, frameRenderer)
    right++
    while (valid === Object.keys(need).length) {
      if (right - left < minLen) { start = left; minLen = right - left }
      const d2 = s[left]
      if (need[d2]) { if (window[d2] === need[d2]) valid--; window[d2]-- }
      d.add({ cloned: clone({ s, t, left, right, valid, need, window: {...window}, minLen, start, msg: '左缩 ' + d2 }) }, frameRenderer)
      left++
    }
  }
  const result = minLen === Infinity ? '' : s.substring(start, start + minLen)
  d.add({ cloned: clone({ s, t, left: start, right: start + minLen, valid: 0, need, window: {}, minLen, start, result, msg: '结果: ' + result, done: true }) }, frameRenderer)
}
