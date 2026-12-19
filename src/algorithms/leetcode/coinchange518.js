/**
 * 算法可视化模块：coinchange518
 *
 * @module algorithms/leetcode/coinchange518.js
 * @category LeetCode
 * @description 生成「coinchange518」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

import { clone } from '@/core/helpers.js'

/**
 * coinChange518 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} coins - 输入参数
 * @param {*} amount - 输入参数
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function coinChange518(d, coins, amount, frameRenderer) {
  const n = coins.length
  const dp = Array.from({ length: n + 1 }, () => new Array(amount + 1).fill(0))
  for (let i = 0; i <= n; i++) dp[i][0] = 1

  d.add({ cloned: clone({ dp, coins, amount, i: -1, j: -1, prevI: -1, prevJ: -1, take: false, msg: '初始化 dp[i][0]=1 (凑0元有1种方案)' }) }, frameRenderer)

  for (let i = 1; i <= n; i++) {
    const c = coins[i - 1]
    for (let j = 0; j <= amount; j++) {
      const noTake = dp[i - 1][j]
      let canTake = false, takeVal = 0, prevJ = -1
      if (j >= c) {
        takeVal = dp[i][j - c]
        canTake = true
        prevJ = j - c
      }
      d.add({ cloned: clone({ dp, coins, amount, i, j, prevI: i - 1, prevJ, take: canTake, msg: `硬币${c} 金额${j}: 不用=${noTake}${canTake ? ` 用=${takeVal}` : ''}` }) }, frameRenderer)
      dp[i][j] = noTake + (canTake ? takeVal : 0)
      d.add({ cloned: clone({ dp, coins, amount, i, j, prevI: -1, prevJ: -1, take: false, msg: `dp[${i}][${j}]=${dp[i][j]}` }) }, frameRenderer)
    }
  }

  d.add({ cloned: clone({ dp, coins, amount, i: n, j: amount, prevI: -1, prevJ: -1, take: false, done: true, msg: `组合数 = ${dp[n][amount]}` }) }, frameRenderer)
  return dp[n][amount]
}
