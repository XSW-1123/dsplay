/**
 * 算法可视化模块：longestincreasing300
 *
 * @module algorithms/leetcode/longestincreasing300.js
 * @category LeetCode
 * @description 生成「longestincreasing300」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

import { clone } from '@/core/helpers.js'
/**
 * lengthOfLIS 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} data - 输入数据
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function lengthOfLIS(d, data, frameRenderer) {
  const a = [...data]
  const n = a.length
  if (n === 0) {
    d.add({ cloned: clone({ array: [], dp: [], result: 0 }) }, frameRenderer)
    return 0
  }
  const dp = new Array(n).fill(1)
  let max = 1
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < i; j++) {
      d.add({ cloned: clone({ array: [...a], dp: [...dp], i, j }) }, frameRenderer)
      if (a[j] < a[i]) {
        dp[i] = Math.max(dp[i], dp[j] + 1)
        d.add({ cloned: clone({ array: [...a], dp: [...dp], i, j }) }, frameRenderer)
      }
    }
    if (dp[i] > max) max = dp[i]
  }
  d.add({ cloned: clone({ array: [...a], dp: [...dp], result: max }) }, frameRenderer)
  return max
}
