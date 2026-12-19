/**
 * 算法可视化模块：knapsackcomplete
 *
 * @module algorithms/dp/knapsackcomplete.js
 * @category 动态规划
 * @description 生成「knapsackcomplete」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

import { clone } from '@/core/helpers.js'

/**
 * knapsackComplete 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} weights - 输入参数
 * @param {*} values - 输入参数
 * @param {*} capacity - 容量
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function knapsackComplete(d, weights, values, capacity, frameRenderer) {
  const n = weights.length
  const dp = Array.from({ length: n + 1 }, () => new Array(capacity + 1).fill(0))

  d.add({ cloned: clone({ dp, weights, values, capacity, i: -1, j: -1, prevI: -1, prevJ: -1, take: false, msg: '初始化 dp 表' }) }, frameRenderer)

  for (let i = 1; i <= n; i++) {
    const w = weights[i - 1], v = values[i - 1]
    for (let j = 0; j <= capacity; j++) {
      const noTake = dp[i - 1][j]
      let canTake = false, takeVal = -Infinity, prevJ = -1
      if (j >= w) {
        takeVal = dp[i][j - w] + v
        canTake = true
        prevJ = j - w
      }
      d.add({ cloned: clone({ dp, weights, values, capacity, i, j, prevI: i, prevJ, take: canTake, msg: `物品${i}(w=${w},v=${v}) 容量${j}: 不选=${noTake}${canTake ? ` 选=${takeVal}(同行)` : ''}` }) }, frameRenderer)
      dp[i][j] = Math.max(noTake, takeVal)
      d.add({ cloned: clone({ dp, weights, values, capacity, i, j, prevI: -1, prevJ: -1, take: false, msg: `dp[${i}][${j}]=${dp[i][j]}` }) }, frameRenderer)
    }
  }

  d.add({ cloned: clone({ dp, weights, values, capacity, i: n, j: capacity, prevI: -1, prevJ: -1, take: false, done: true, msg: `最大价值 = ${dp[n][capacity]}` }) }, frameRenderer)
  return dp[n][capacity]
}
