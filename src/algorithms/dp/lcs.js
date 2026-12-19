/**
 * 算法可视化模块：lcs
 *
 * @module algorithms/dp/lcs.js
 * @category 动态规划
 * @description 生成「lcs」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

import { clone } from '@/core/helpers.js'

/**
 * lcs 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} data - 输入数据
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function lcs(d, data, frameRenderer) {
  const { s1, s2 } = data
  const m = s1.length, n = s2.length
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0))

  d.add({ cloned: clone({ dp, s1, s2, i: -1, j: -1, match: false, msg: '初始化 dp 表，第0行/列为0' }) }, frameRenderer)

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const match = s1[i - 1] === s2[j - 1]
      d.add({ cloned: clone({ dp, s1, s2, i, j, match, msg: `s1[${i - 1}]='${s1[i - 1]}' vs s2[${j - 1}]='${s2[j - 1]}' ${match ? '匹配' : '不匹配'}` }) }, frameRenderer)
      if (match) {
        dp[i][j] = dp[i - 1][j - 1] + 1
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1])
      }
      d.add({ cloned: clone({ dp, s1, s2, i, j, match, msg: `dp[${i}][${j}]=${dp[i][j]}` }) }, frameRenderer)
    }
  }

  d.add({ cloned: clone({ dp, s1, s2, i: m, j: n, match: false, done: true, msg: `LCS长度 = ${dp[m][n]}` }) }, frameRenderer)
  return dp[m][n]
}
