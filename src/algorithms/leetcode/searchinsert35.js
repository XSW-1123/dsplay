/**
 * 算法可视化模块：searchinsert35
 *
 * @module algorithms/leetcode/searchinsert35.js
 * @category LeetCode
 * @description 生成「searchinsert35」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

import { clone } from '@/core/helpers.js'
/**
 * searchInsert 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} data - 输入数据
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function searchInsert(d, data, frameRenderer) {
  const a = [...data.array]
  const target = data.target
  let i = 0, j = a.length - 1
  while (i <= j) {
    const m = Math.floor((i + j) / 2)
    d.add({ cloned: clone({ array: [...a], target, i, j, m }) }, frameRenderer)
    if (a[m] === target) {
      d.add({ cloned: clone({ array: [...a], target, i, j, m, result: m }) }, frameRenderer)
      return m
    } else if (a[m] < target) {
      i = m + 1
    } else {
      j = m - 1
    }
  }
  d.add({ cloned: clone({ array: [...a], target, i, j, result: i }) }, frameRenderer)
  return i
}
