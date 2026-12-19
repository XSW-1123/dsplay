/**
 * 算法可视化模块：maxprofit123
 *
 * @module algorithms/leetcode/maxprofit123.js
 * @category LeetCode
 * @description 生成「maxprofit123」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

import { clone } from '@/core/helpers.js'
/**
 * maxProfit3 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} prices - 输入参数
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function maxProfit3(d, prices, frameRenderer) {
  const a = Array.isArray(prices) ? [...prices] : [3, 3, 5, 0, 0, 3, 1, 4]
  if (a.length < 2) { d.add({ cloned: clone({ array: a, i: 0, buy1: [], sell1: [], buy2: [], sell2: [], done: true }) }, frameRenderer); return }
  const buy1 = [{ max: -a[0], wait: -a[0], buy: -a[0], action: '买' }]
  const sell1 = [{ max: 0, wait: 0, sell: 0, action: '卖' }]
  const buy2 = [{ max: -a[0], wait: -a[0], buy: -a[0], action: '买' }]
  const sell2 = [{ max: 0, wait: 0, sell: 0, action: '卖' }]
  d.add({ cloned: clone({ array: a, i: 0, buy1: clone(buy1), sell1: clone(sell1), buy2: clone(buy2), sell2: clone(sell2) }) }, frameRenderer)
  for (let i = 1; i < a.length; i++) {
    const o1 = { wait: buy1[i - 1].max, buy: -a[i] }
    o1.max = Math.max(o1.wait, o1.buy); o1.action = o1.wait > o1.buy ? '等' : '买'
    buy1[i] = o1
    const o2 = { wait: sell1[i - 1].max, sell: buy1[i - 1].max + a[i] }
    o2.max = Math.max(o2.wait, o2.sell); o2.action = o2.wait > o2.sell ? '等' : '卖'
    sell1[i] = o2
    const o3 = { wait: buy2[i - 1].max, buy: sell1[i - 1].max - a[i] }
    o3.max = Math.max(o3.wait, o3.buy); o3.action = o3.wait > o3.buy ? '等' : '买'
    buy2[i] = o3
    const o4 = { wait: sell2[i - 1].max, sell: buy2[i - 1].max + a[i] }
    o4.max = Math.max(o4.wait, o4.sell); o4.action = o4.wait > o4.sell ? '等' : '卖'
    sell2[i] = o4
    d.add({ cloned: clone({ array: a, i, buy1: clone(buy1), sell1: clone(sell1), buy2: clone(buy2), sell2: clone(sell2) }) }, frameRenderer)
  }
  d.add({ cloned: clone({ array: a, i: a.length, buy1: clone(buy1), sell1: clone(sell1), buy2: clone(buy2), sell2: clone(sell2), done: true }) }, frameRenderer)
}
