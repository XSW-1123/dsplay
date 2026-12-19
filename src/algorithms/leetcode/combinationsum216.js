/**
 * 算法可视化模块：combinationsum216
 *
 * @module algorithms/leetcode/combinationsum216.js
 * @category LeetCode
 * @description 生成「combinationsum216」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

import { clone } from '@/core/helpers.js'
/**
 * combinationSum3 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} data - 输入数据
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function combinationSum3(d, data, frameRenderer) {
  const k = data.k
  const n = data.n
  const result = []
  const path = []
  function backtrack(start, remain) {
    d.add({ cloned: clone({ path: [...path], remain, k }) }, frameRenderer)
    if (path.length === k) {
      if (remain === 0) {
        result.push([...path])
        d.add({ cloned: clone({ path: [...path], remain, k, found: true }) }, frameRenderer)
      }
      return
    }
    for (let i = start; i <= 9; i++) {
      if (i > remain) break
      path.push(i)
      backtrack(i + 1, remain - i)
      path.pop()
    }
  }
  backtrack(1, n)
  d.add({ cloned: clone({ path: [], remain: 0, k, result }) }, frameRenderer)
  return result
}
