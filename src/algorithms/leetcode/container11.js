/**
 * 算法可视化模块：container11
 *
 * @module algorithms/leetcode/container11.js
 * @category LeetCode
 * @description 生成「container11」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

import { clone } from '@/core/helpers.js'
/**
 * maxArea 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} height - 高度数组
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function maxArea(d, height, frameRenderer) {
  const a = [...height]
  let i = 0, j = a.length - 1, max = 0, maxi = i, maxj = j
  while (i < j) {
    let area
    if (a[i] < a[j]) {
      area = (j - i) * a[i]
      if (area > max) { max = area; maxi = i; maxj = j }
      d.add({ cloned: clone({ array: a, i, j, area, maxi, maxj, max }) }, frameRenderer)
      i++
    } else {
      area = (j - i) * a[j]
      if (area > max) { max = area; maxi = i; maxj = j }
      d.add({ cloned: clone({ array: a, i, j, area, maxi, maxj, max }) }, frameRenderer)
      j--
    }
  }
  d.add({ cloned: clone({ array: a, i: maxi, j: maxj, area: max, maxi, maxj, max, done: true }) }, frameRenderer)
}
