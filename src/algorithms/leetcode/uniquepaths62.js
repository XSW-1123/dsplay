/**
 * 算法可视化模块：uniquepaths62
 *
 * @module algorithms/leetcode/uniquepaths62.js
 * @category LeetCode
 * @description 生成「uniquepaths62」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

import { clone } from '@/core/helpers.js'

/**
 * uniquePaths 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} m - 行数 m
 * @param {*} n - 规模参数 n
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function uniquePaths(d, m, n, frameRenderer) {
  const dp = Array.from({ length: m }, () => new Array(n).fill(0))
  for (let i = 0; i < m; i++) dp[i][0] = 1
  for (let j = 0; j < n; j++) dp[0][j] = 1

  d.add({ cloned: clone({ dp, m, n, i: -1, j: -1, fromUp: false, fromLeft: false, msg: '初始化：第一行/第一列=1' }) }, frameRenderer)

  for (let i = 1; i < m; i++) {
    for (let j = 1; j < n; j++) {
      d.add({ cloned: clone({ dp, m, n, i, j, fromUp: true, fromLeft: true, msg: `dp[${i}][${j}] = dp[${i - 1}][${j}](=${dp[i - 1][j]}) + dp[${i}][${j - 1}](=${dp[i][j - 1]})` }) }, frameRenderer)
      dp[i][j] = dp[i - 1][j] + dp[i][j - 1]
      d.add({ cloned: clone({ dp, m, n, i, j, fromUp: false, fromLeft: false, msg: `dp[${i}][${j}]=${dp[i][j]}` }) }, frameRenderer)
    }
  }

  d.add({ cloned: clone({ dp, m, n, i: m - 1, j: n - 1, fromUp: false, fromLeft: false, done: true, msg: `路径数 = ${dp[m - 1][n - 1]}` }) }, frameRenderer)
  return dp[m - 1][n - 1]
}
