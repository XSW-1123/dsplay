/**
 * 算法可视化模块：traprain42
 *
 * @module algorithms/leetcode/traprain42.js
 * @category LeetCode
 * @description 生成「traprain42」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

import { clone } from '@/core/helpers.js'
/**
 * trapRainWater 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} heights - 输入参数
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function trapRainWater(d, heights, frameRenderer) {
  const n = heights.length
  if (n === 0) return
  const stack = [] // 单调递减栈，存索引
  let total = 0
  const emptyWater = () => Array.from({ length: n }, () => 0)
  d.add({ cloned: clone({ array: [...heights], stack: [], water: emptyWater(), total: 0 }) }, frameRenderer)
  for (let i = 0; i < n; i++) {
    while (stack.length > 0 && heights[stack[stack.length - 1]] < heights[i]) {
      const mid = stack.pop()
      if (stack.length > 0) {
        const left = stack[stack.length - 1]
        const h = Math.min(heights[left], heights[i]) - heights[mid]
        const w = i - left - 1
        total += h * w
        const water = emptyWater()
        for (let j = left + 1; j < i; j++) water[j] = h
        d.add({ cloned: clone({ array: [...heights], stack: [...stack], mid, i, left, water, total }) }, frameRenderer)
      }
    }
    stack.push(i)
    d.add({ cloned: clone({ array: [...heights], stack: [...stack], i, water: emptyWater(), total }) }, frameRenderer)
  }
  // 最终结果
  const water = emptyWater()
  for (let j = 0; j < n; j++) {
    let leftMax = 0, rightMax = 0
    for (let k = 0; k <= j; k++) leftMax = Math.max(leftMax, heights[k])
    for (let k = j; k < n; k++) rightMax = Math.max(rightMax, heights[k])
    water[j] = Math.max(0, Math.min(leftMax, rightMax) - heights[j])
  }
  d.add({ cloned: clone({ array: [...heights], stack: [], water, total, done: true }) }, frameRenderer)
}
