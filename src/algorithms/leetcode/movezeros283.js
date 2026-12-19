/**
 * 算法可视化模块：movezeros283
 *
 * @module algorithms/leetcode/movezeros283.js
 * @category LeetCode
 * @description 生成「movezeros283」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

import { clone } from '@/core/helpers.js'
/**
 * moveZeroes 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} arr - 输入数组
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function moveZeroes(d, arr, frameRenderer) {
  const a = [...arr]
  let i = 0, j = 0
  while (j < a.length) {
    d.add({ cloned: clone({ array: [...a], i, j }) }, frameRenderer)
    if (a[j] !== 0) {
      const t = a[j]; a[j] = a[i]; a[i] = t
      d.add({ cloned: clone({ array: [...a], i, j }) }, frameRenderer)
      i++
    }
    j++
  }
  d.add({ cloned: clone({ array: [...a], i, j }) }, frameRenderer)
}
