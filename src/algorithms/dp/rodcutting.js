/**
 * 算法可视化模块：rodcutting
 *
 * @module algorithms/dp/rodcutting.js
 * @category 动态规划
 * @description 生成「rodcutting」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

import { clone } from '@/core/helpers.js'

/**
 * rodcutting 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} data - 输入数据
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function rodcutting(d, data, frameRenderer) {
  const { n, prices } = data
  const dp = new Array(n + 1).fill(0)

  d.add({ cloned: clone({ dp, prices, n, i: -1, j: -1, maxVal: -1, msg: '初始化 dp[0]=0' }) }, frameRenderer)

  for (let i = 1; i <= n; i++) {
    let maxVal = -Infinity
    for (let j = 1; j <= i; j++) {
      const cur = prices[j] + dp[i - j]
      d.add({ cloned: clone({ dp, prices, n, i, j, maxVal, cur, msg: `i=${i}, j=${j}: prices[${j}]+dp[${i - j}]=${prices[j]}+${dp[i - j]}=${cur}` }) }, frameRenderer)
      if (cur > maxVal) maxVal = cur
    }
    dp[i] = maxVal
    d.add({ cloned: clone({ dp, prices, n, i, j: -1, maxVal, msg: `dp[${i}]=${maxVal}` }) }, frameRenderer)
  }

  d.add({ cloned: clone({ dp, prices, n, i: n, j: -1, maxVal: dp[n], done: true, msg: `最大收益 = ${dp[n]}` }) }, frameRenderer)
  return dp[n]
}
