/**
 * 算法可视化模块：medianfinder295
 *
 * @module algorithms/leetcode/medianfinder295.js
 * @category LeetCode
 * @description 生成「medianfinder295」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

import { clone } from '@/core/helpers.js'

class Heap {
  constructor(max) { this.max = max; this.array = [] }
  peek() { return this.array[0] }
  size() { return this.array.length }
  offer(v) {
    this.array.push(v)
    let c = this.array.length - 1
    while (c > 0) {
      const p = (c - 1) >> 1
      if (this._cmp(this.array[c], this.array[p]) > 0) {
        [this.array[c], this.array[p]] = [this.array[p], this.array[c]]; c = p
      } else break
    }
  }
  poll() {
    const top = this.array[0]
    this.array[0] = this.array[this.array.length - 1]
    this.array.pop()
    this._down(0)
    return top
  }
  _down(i) {
    const n = this.array.length
    while (true) {
      const l = i * 2 + 1, r = l + 1
      let t = i
      if (l < n && this._cmp(this.array[l], this.array[t]) > 0) t = l
      if (r < n && this._cmp(this.array[r], this.array[t]) > 0) t = r
      if (t === i) break
      [this.array[i], this.array[t]] = [this.array[t], this.array[i]]; i = t
    }
  }
  _cmp(a, b) { return this.max ? a - b : b - a }
}

/**
 * medianFinder 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} data - 输入数据
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function medianFinder(d, data, frameRenderer) {
  const stream = Array.isArray(data) ? data : [1, 5, 2, 3, 4]
  const left = new Heap(true)   // 大顶堆，存较小的一半
  const right = new Heap(false) // 小顶堆，存较大的一半
  for (const num of stream) {
    // 先加入 right 再平衡，保证 left.size >= right.size
    if (left.size() === 0 || num >= left.peek()) {
      right.offer(num)
    } else {
      left.offer(num)
    }
    // 平衡：left.size === right.size 或 left.size === right.size + 1
    while (left.size() > right.size() + 1) right.offer(left.poll())
    while (right.size() > left.size()) left.offer(right.poll())
    let median
    if (left.size() > right.size()) median = left.peek()
    else median = (left.peek() + right.peek()) / 2
    d.add({ cloned: clone({ left: [...left.array], right: [...right.array], stream: [...stream], current: num, median, msg: '添加 ' + num + '，中位数=' + median }) }, frameRenderer)
  }
  d.add({ cloned: clone({ left: [...left.array], right: [...right.array], stream: [...stream], current: null, median: 0, msg: '完成', done: true }) }, frameRenderer)
}
