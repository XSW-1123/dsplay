/**
 * 算法可视化模块：fractionalknapsack
 *
 * @module algorithms/greedy/fractionalknapsack.js
 * @category 贪心
 * @description 生成「fractionalknapsack」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

import { clone } from '@/core/helpers.js'

/**
 * fractionalknapsack 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} data - 输入数据
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function fractionalknapsack(d, data, frameRenderer) {
  const { weights, values, capacity } = data
  const n = weights.length
  const items = []
  for (let i = 0; i < n; i++) {
    items.push({ index: i, weight: weights[i], value: values[i], ratio: values[i] / weights[i] })
  }
  items.sort((a, b) => b.ratio - a.ratio)

  let remaining = capacity
  let totalValue = 0
  const loaded = []

  d.add({ cloned: clone({ items, capacity, remaining, totalValue, loaded, current: -1, msg: '按性价比降序排序' }) }, frameRenderer)

  for (let i = 0; i < items.length; i++) {
    const item = items[i]
    if (remaining <= 0) {
      d.add({ cloned: clone({ items, capacity, remaining, totalValue, loaded, current: i, msg: `背包已满，跳过物品${item.index}` }) }, frameRenderer)
      continue
    }
    d.add({ cloned: clone({ items, capacity, remaining, totalValue, loaded, current: i, msg: `考察物品${item.index}(w=${item.weight},v=${item.value},r=${item.ratio.toFixed(2)})` }) }, frameRenderer)
    if (item.weight <= remaining) {
      loaded.push({ index: item.index, weight: item.weight, value: item.value, fraction: 1 })
      remaining -= item.weight
      totalValue += item.value
      d.add({ cloned: clone({ items, capacity, remaining, totalValue, loaded, current: i, msg: `全部装入物品${item.index}, 剩余容量=${remaining}, 总价值=${totalValue}` }) }, frameRenderer)
    } else {
      const fraction = remaining / item.weight
      loaded.push({ index: item.index, weight: remaining, value: item.value * fraction, fraction })
      totalValue += item.value * fraction
      remaining = 0
      d.add({ cloned: clone({ items, capacity, remaining, totalValue, loaded, current: i, msg: `装入物品${item.index}的${fraction.toFixed(2)}部分, 总价值=${totalValue}` }) }, frameRenderer)
    }
  }

  d.add({ cloned: clone({ items, capacity, remaining, totalValue, loaded, current: -1, done: true, msg: `最大价值 = ${totalValue}` }) }, frameRenderer)
  return totalValue
}
