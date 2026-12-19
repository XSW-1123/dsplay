/**
 * 算法可视化模块：maxprofit122
 *
 * @module algorithms/leetcode/maxprofit122.js
 * @category LeetCode
 * @description 生成「maxprofit122」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

import { clone } from '@/core/helpers.js'
/**
 * maxProfit2 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} prices - 输入参数
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function maxProfit2(d, prices, frameRenderer) {
  const a = [...prices]
  const profits = []
  let i = 0, j = 1, max = 0
  while (j < a.length) {
    d.add({ cloned: clone({ array: a, i, j, profit: a[j] - a[i], profits: [...profits], max }) }, frameRenderer)
    if (a[j] - a[i] > 0) {
      profits.push({ low: a[i], high: a[j], j })
      max = Math.max(max, a[j] - a[i])
    }
    i = j
    j++
  }
  if (j < a.length) {
    d.add({ cloned: clone({ array: a, i, j, profit: a[j] - a[i], profits: [...profits], max }) }, frameRenderer)
  }
  d.add({ cloned: clone({ array: a, i: a.length - 1, j: a.length, profit: 0, profits: [...profits], max, done: true }) }, frameRenderer)
}
