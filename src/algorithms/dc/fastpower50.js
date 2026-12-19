/**
 * 算法可视化模块：fastpower50
 *
 * @module algorithms/dc/fastpower50.js
 * @category 分治
 * @description 生成「fastpower50」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

import { clone } from '@/core/helpers.js'

/**
 * fastpower50 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} data - 输入数据
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function fastpower50(d, data, frameRenderer) {
  const { x, n } = data

  function pow(base, exp) {
    if (exp === 0) {
      d.add({ cloned: clone({ x, n, curX: base, curN: exp, result: 1, msg: `exp=0, 返回 1` }) }, frameRenderer)
      return 1
    }
    d.add({ cloned: clone({ x, n, curX: base, curN: exp, result: -1, msg: `计算 ${base}^${exp}` }) }, frameRenderer)
    const half = pow(base, Math.floor(exp / 2))
    let result = half * half
    if (exp % 2 === 1) result *= base
    d.add({ cloned: clone({ x, n, curX: base, curN: exp, result, msg: `${base}^${exp} = ${half}*${half}${exp % 2 === 1 ? `*${base}` : ''} = ${result}` }) }, frameRenderer)
    return result
  }

  d.add({ cloned: clone({ x, n, curX: x, curN: n, result: -1, msg: `计算 ${x}^${n}` }) }, frameRenderer)
  const absN = Math.abs(n)
  const raw = pow(x, absN)
  const final = n < 0 ? 1 / raw : raw
  d.add({ cloned: clone({ x, n, curX: x, curN: n, result: final, done: true, msg: `${x}^${n} = ${final}` }) }, frameRenderer)
  return final
}
