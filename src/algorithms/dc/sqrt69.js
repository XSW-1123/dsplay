/**
 * 算法可视化模块：sqrt69
 *
 * @module algorithms/dc/sqrt69.js
 * @category 分治
 * @description 生成「sqrt69」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

import { clone } from '@/core/helpers.js'

/**
 * sqrt69 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} data - 输入数据
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function sqrt69(d, data, frameRenderer) {
  const { x } = data
  if (x === 0) {
    d.add({ cloned: clone({ x, left: 0, right: 0, mid: 0, done: true, msg: 'sqrt(0)=0' }) }, frameRenderer)
    return 0
  }
  let left = 0, right = x
  while (left < right) {
    const mid = Math.floor((left + right + 1) / 2)
    d.add({ cloned: clone({ x, left, right, mid, msg: `left=${left}, right=${right}, mid=${mid}` }) }, frameRenderer)
    if (mid * mid <= x) {
      left = mid
      d.add({ cloned: clone({ x, left, right, mid, msg: `mid*mid=${mid * mid} <= ${x}, left=mid=${mid}` }) }, frameRenderer)
    } else {
      right = mid - 1
      d.add({ cloned: clone({ x, left, right, mid, msg: `mid*mid=${mid * mid} > ${x}, right=mid-1=${mid - 1}` }) }, frameRenderer)
    }
  }
  d.add({ cloned: clone({ x, left, right, mid: left, done: true, msg: `sqrt(${x})整数部分 = ${left}` }) }, frameRenderer)
  return left
}
