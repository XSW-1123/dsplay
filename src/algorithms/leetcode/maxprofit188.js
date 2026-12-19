/**
 * 算法可视化模块：maxprofit188
 *
 * @module algorithms/leetcode/maxprofit188.js
 * @category LeetCode
 * @description 生成「maxprofit188」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

import { clone } from '@/core/helpers.js'
/**
 * maxProfit 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} data - 输入数据
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function maxProfit(d, data, frameRenderer) {
  const k = data.k
  const prices = [...data.prices]
  const n = prices.length
  if (n === 0) {
    d.add({ cloned: clone({ prices: [...prices], result: 0 }) }, frameRenderer)
    return 0
  }
  const dp = []
  for (let t = 0; t <= k; t++) {
    dp.push({ buy: -Infinity, sell: 0 })
  }
  for (let i = 0; i < n; i++) {
    for (let t = 1; t <= k; t++) {
      dp[t].buy = Math.max(dp[t].buy, dp[t - 1].sell - prices[i])
      dp[t].sell = Math.max(dp[t].sell, dp[t].buy + prices[i])
      d.add({ cloned: clone({ prices: [...prices], i, t, buy: dp[t].buy, sell: dp[t].sell }) }, frameRenderer)
    }
  }
  d.add({ cloned: clone({ prices: [...prices], result: dp[k].sell }) }, frameRenderer)
  return dp[k].sell
}
