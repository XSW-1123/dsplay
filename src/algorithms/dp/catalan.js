/**
 * 算法可视化模块：catalan
 *
 * @module algorithms/dp/catalan.js
 * @category 动态规划
 * @description 生成「catalan」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

import { clone } from '@/core/helpers.js'

/**
 * catalan 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} data - 输入数据
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function catalan(d, data, frameRenderer) {
  const { n } = data
  const dp = new Array(n + 1).fill(0)
  dp[0] = 1

  d.add({ cloned: clone({ dp, n, i: 0, j: -1, sum: 0, product: 0, msg: '初始化 C[0]=1' }) }, frameRenderer)

  for (let i = 1; i <= n; i++) {
    let sum = 0
    for (let j = 0; j < i; j++) {
      const product = dp[j] * dp[i - 1 - j]
      d.add({ cloned: clone({ dp, n, i, j, sum, product, msg: `C[${i}] += C[${j}]*C[${i - 1 - j}] = ${dp[j]}*${dp[i - 1 - j]} = ${product}` }) }, frameRenderer)
      sum += product
    }
    dp[i] = sum
    d.add({ cloned: clone({ dp, n, i, j: -1, sum, product: 0, msg: `C[${i}]=${sum}` }) }, frameRenderer)
  }

  d.add({ cloned: clone({ dp, n, i: n, j: -1, sum: dp[n], product: 0, done: true, msg: `第${n}个Catalan数 = ${dp[n]}` }) }, frameRenderer)
  return dp[n]
}
