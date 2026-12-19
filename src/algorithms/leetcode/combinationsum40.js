/**
 * 算法可视化模块：combinationsum40
 *
 * @module algorithms/leetcode/combinationsum40.js
 * @category LeetCode
 * @description 生成「combinationsum40」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

import { clone } from '@/core/helpers.js'
/**
 * combinationSum2 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} data - 输入数据
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function combinationSum2(d, data, frameRenderer) {
  const candidates = [...data.array].sort((a, b) => a - b)
  const target = data.target
  const result = []
  const path = []
  function backtrack(start, remain) {
    d.add({ cloned: clone({ array: [...candidates], path: [...path], remain }) }, frameRenderer)
    if (remain === 0) {
      result.push([...path])
      d.add({ cloned: clone({ array: [...candidates], path: [...path], remain, found: true }) }, frameRenderer)
      return
    }
    for (let i = start; i < candidates.length; i++) {
      if (i > start && candidates[i] === candidates[i - 1]) continue
      if (candidates[i] > remain) break
      path.push(candidates[i])
      backtrack(i + 1, remain - candidates[i])
      path.pop()
    }
  }
  backtrack(0, target)
  d.add({ cloned: clone({ array: [...candidates], path: [], remain: 0, result }) }, frameRenderer)
  return result
}
