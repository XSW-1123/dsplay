/**
 * 算法可视化模块：counting
 *
 * @module algorithms/sort/counting.js
 * @category 排序
 * @description 生成「counting」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

import { clone } from '@/core/helpers.js'

/**
 * countingSort 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} a - 待处理数组（原地修改以生成连续帧）
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function countingSort(d, a, frameRenderer) {
  const arr = [...a]
  const max = Math.max(...arr)
  const min = Math.min(...arr)
  const range = max - min + 1
  const count = new Array(range).fill(0)
  const output = new Array(arr.length).fill(null)
  d.add({ cloned: clone({ array: [...arr], count: [...count], output: [...output], min, max, phase: 'init', msg: `初始数组 [${arr}]，范围[${min}, ${max}]` }) }, frameRenderer)
  for (let i = 0; i < arr.length; i++) {
    count[arr[i] - min]++
    d.add({ cloned: clone({ array: [...arr], count: [...count], output: [...output], min, max, phase: 'count', msg: `统计 arr[${i}]=${arr[i]}，count[${arr[i] - min}]++`, currentIdx: i, countIdx: arr[i] - min }) }, frameRenderer)
  }
  d.add({ cloned: clone({ array: [...arr], count: [...count], output: [...output], min, max, phase: 'counted', msg: '统计完成' }) }, frameRenderer)
  for (let i = 1; i < count.length; i++) {
    count[i] += count[i - 1]
    d.add({ cloned: clone({ array: [...arr], count: [...count], output: [...output], min, max, phase: 'prefix', msg: `前缀和: count[${i}] += count[${i - 1}] = ${count[i]}`, countIdx: i }) }, frameRenderer)
  }
  d.add({ cloned: clone({ array: [...arr], count: [...count], output: [...output], min, max, phase: 'prefixed', msg: '前缀和完成，count[i]表示值i在输出中的最后位置+1' }) }, frameRenderer)
  for (let i = arr.length - 1; i >= 0; i--) {
    const val = arr[i]
    const pos = --count[val - min]
    output[pos] = val
    d.add({ cloned: clone({ array: [...arr], count: [...count], output: [...output], min, max, phase: 'place', msg: `arr[${i}]=${val} → output[${pos}]=${val}`, currentIdx: i, outputIdx: pos }) }, frameRenderer)
  }
  for (let i = 0; i < arr.length; i++) arr[i] = output[i]
  d.add({ cloned: clone({ array: [...arr], count: [...count], output: [...output], min, max, phase: 'done', msg: `排序完成 [${arr}]`, done: true }) }, frameRenderer)
  return arr
}
