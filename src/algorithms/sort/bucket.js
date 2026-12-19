/**
 * 算法可视化模块：bucket
 *
 * @module algorithms/sort/bucket.js
 * @category 排序
 * @description 生成「bucket」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

import { clone } from '@/core/helpers.js'

/**
 * bucketSort 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} a - 待处理数组（原地修改以生成连续帧）
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function bucketSort(d, a, frameRenderer) {
  const arr = [...a]
  const numBuckets = 5
  const min = Math.min(...arr)
  const max = Math.max(...arr)
  const range = max - min
  const buckets = Array.from({ length: numBuckets }, () => [])
  d.add({ cloned: clone({ array: [...arr], buckets: buckets.map(b => [...b]), numBuckets, min, max, phase: 'init', msg: `初始数组 [${arr}]，分${numBuckets}个桶` }) }, frameRenderer)
  for (let i = 0; i < arr.length; i++) {
    const bucketIdx = range === 0 ? 0 : Math.min(numBuckets - 1, Math.floor((arr[i] - min) / range * numBuckets))
    buckets[bucketIdx].push(arr[i])
    d.add({ cloned: clone({ array: [...arr], buckets: buckets.map(b => [...b]), numBuckets, min, max, phase: 'distribute', msg: `arr[${i}]=${arr[i]} → 桶${bucketIdx}`, currentIdx: i, bucketIdx }) }, frameRenderer)
  }
  d.add({ cloned: clone({ array: [...arr], buckets: buckets.map(b => [...b]), numBuckets, min, max, phase: 'distributed', msg: '分桶完成' }) }, frameRenderer)
  for (let i = 0; i < buckets.length; i++) {
    if (buckets[i].length === 0) continue
    buckets[i].sort((x, y) => x - y)
    d.add({ cloned: clone({ array: [...arr], buckets: buckets.map(b => [...b]), numBuckets, min, max, phase: 'sortBucket', msg: `桶${i}内排序: [${buckets[i]}]`, bucketIdx: i }) }, frameRenderer)
  }
  const output = []
  for (let i = 0; i < buckets.length; i++) {
    for (const v of buckets[i]) {
      output.push(v)
      d.add({ cloned: clone({ array: [...arr], buckets: buckets.map(b => [...b]), output: [...output], numBuckets, min, max, phase: 'merge', msg: `桶${i} → 合并: ${v}`, bucketIdx: i, outputIdx: output.length - 1 }) }, frameRenderer)
    }
  }
  for (let i = 0; i < arr.length; i++) arr[i] = output[i]
  d.add({ cloned: clone({ array: [...arr], buckets: buckets.map(b => [...b]), output: [...output], numBuckets, min, max, phase: 'done', msg: `排序完成 [${arr}]`, done: true }) }, frameRenderer)
  return arr
}
