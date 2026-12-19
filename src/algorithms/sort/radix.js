/**
 * 算法可视化模块：radix
 *
 * @module algorithms/sort/radix.js
 * @category 排序
 * @description 生成「radix」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

import { clone } from '@/core/helpers.js'

/**
 * radixSort 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} a - 待处理数组（原地修改以生成连续帧）
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function radixSort(d, a, frameRenderer) {
  const arr = [...a]
  const max = Math.max(...arr)
  const maxDigits = String(max).length
  d.add({ cloned: clone({ array: [...arr], buckets: [], phase: 'init', digit: 0, maxDigits, msg: `初始数组 [${arr}]，最大值=${max}，共${maxDigits}位` }) }, frameRenderer)
  for (let digit = 0; digit < maxDigits; digit++) {
    const buckets = Array.from({ length: 10 }, () => [])
    const divisor = Math.pow(10, digit)
    d.add({ cloned: clone({ array: [...arr], buckets: buckets.map(b => [...b]), phase: 'distribute_start', digit, maxDigits, divisor, msg: `第${digit + 1}轮: 按${digit === 0 ? '个' : digit === 1 ? '十' : '百'}位排序，除数=${divisor}` }) }, frameRenderer)
    for (let i = 0; i < arr.length; i++) {
      const digitVal = Math.floor(arr[i] / divisor) % 10
      buckets[digitVal].push(arr[i])
      d.add({ cloned: clone({ array: [...arr], buckets: buckets.map(b => [...b]), phase: 'distribute', digit, maxDigits, divisor, msg: `arr[${i}]=${arr[i]}，${digit === 0 ? '个' : digit === 1 ? '十' : '百'}位=${digitVal} → 桶${digitVal}`, currentIdx: i, bucketIdx: digitVal }) }, frameRenderer)
    }
    d.add({ cloned: clone({ array: [...arr], buckets: buckets.map(b => [...b]), phase: 'distributed', digit, maxDigits, divisor, msg: `分桶完成` }) }, frameRenderer)
    let idx = 0
    for (let b = 0; b < 10; b++) {
      for (const v of buckets[b]) {
        arr[idx] = v
        d.add({ cloned: clone({ array: [...arr], buckets: buckets.map(b => [...b]), phase: 'collect', digit, maxDigits, divisor, msg: `桶${b} → arr[${idx}]=${v}`, outputIdx: idx, bucketIdx: b }) }, frameRenderer)
        idx++
      }
    }
    d.add({ cloned: clone({ array: [...arr], buckets: buckets.map(b => [...b]), phase: 'collected', digit, maxDigits, divisor, msg: `第${digit + 1}轮收集完成: [${arr}]` }) }, frameRenderer)
  }
  d.add({ cloned: clone({ array: [...arr], buckets: [], phase: 'done', digit: maxDigits, maxDigits, msg: `排序完成 [${arr}]`, done: true }) }, frameRenderer)
  return arr
}
