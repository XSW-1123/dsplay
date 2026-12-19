/**
 * 算法可视化模块：coinchange322
 *
 * @module algorithms/leetcode/coinchange322.js
 * @category LeetCode
 * @description 生成「coinchange322」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

import { clone } from '@/core/helpers.js'

/**
 * coinChange 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} coins - 输入参数
 * @param {*} amount - 输入参数
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function coinChange(d, coins, amount, frameRenderer) {
  const INF = Infinity
  const dp = new Array(amount + 1).fill(INF)
  dp[0] = 0

  d.add({ cloned: clone({ dp, coins, amount, i: -1, coinIdx: -1, prev: -1, msg: '初始化 dp[0]=0, 其余=∞' }) }, frameRenderer)

  for (let i = 1; i <= amount; i++) {
    let bestCoin = -1, bestPrev = -1
    for (let k = 0; k < coins.length; k++) {
      const c = coins[k]
      if (i - c >= 0 && dp[i - c] !== INF) {
        if (dp[i - c] + 1 < dp[i]) {
          dp[i] = dp[i - c] + 1
          bestCoin = k
          bestPrev = i - c
        }
      }
    }
    if (bestCoin >= 0) {
      d.add({ cloned: clone({ dp, coins, amount, i, coinIdx: bestCoin, prev: bestPrev, msg: `dp[${i}] = dp[${bestPrev}]+1 = ${dp[i]} (用硬币${coins[bestCoin]})` }) }, frameRenderer)
    } else {
      d.add({ cloned: clone({ dp, coins, amount, i, coinIdx: -1, prev: -1, msg: `dp[${i}] = ∞ (无法凑出)` }) }, frameRenderer)
    }
  }

  const result = dp[amount] === INF ? -1 : dp[amount]
  d.add({ cloned: clone({ dp, coins, amount, i: amount, coinIdx: -1, prev: -1, done: true, msg: `最少硬币数 = ${result}` }) }, frameRenderer)
  return result
}
