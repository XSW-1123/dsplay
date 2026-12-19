/**
 * 算法可视化模块：combinationsum39
 *
 * @module algorithms/leetcode/combinationsum39.js
 * @category LeetCode
 * @description 生成「combinationsum39」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

import { clone } from '@/core/helpers.js'
/**
 * combinationSum 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} data - 输入数据
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function combinationSum(d, data, frameRenderer) {
  const candidates = Array.isArray(data) ? [...data].sort((a, b) => a - b) : [2,3,6,7]
  const target = 7
  const results = []
  const path = []
  function backtrack(start, remain) {
    if (remain === 0) { results.push([...path]); d.add({ cloned: clone({ candidates, path: [...path], results: [...results], remain, msg: '找到组合' }) }, frameRenderer); return }
    for (let i = start; i < candidates.length; i++) {
      if (candidates[i] > remain) break
      path.push(candidates[i])
      d.add({ cloned: clone({ candidates, path: [...path], results: [...results], remain: remain - candidates[i], currentIdx: i, msg: '选择 ' + candidates[i] }) }, frameRenderer)
      backtrack(i, remain - candidates[i])
      path.pop()
      d.add({ cloned: clone({ candidates, path: [...path], results: [...results], remain, currentIdx: i, msg: '回溯' }) }, frameRenderer)
    }
  }
  d.add({ cloned: clone({ candidates, path: [], results: [], remain: target, msg: '开始' }) }, frameRenderer)
  backtrack(0, target)
  d.add({ cloned: clone({ candidates, path: [], results: [...results], remain: 0, msg: '完成', done: true }) }, frameRenderer)
}
