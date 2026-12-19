/**
 * 算法可视化模块：twitter355
 *
 * @module algorithms/leetcode/twitter355.js
 * @category LeetCode
 * @description 生成「twitter355」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

import { clone } from '@/core/helpers.js'

// 多路归并 - 使用 MaxHeap 合并K个有序链表
// 对照资料/leetcode_355.html

class MaxHeap {
  constructor(comparator) {
    this.array = []
    this.comparator = comparator || (x => x)
  }
  offer(offered) {
    this.array.push(offered)
    let child = this.array.length - 1
    let parent = (child - 1) >> 1
    while (parent >= 0 && this.comparator(this.array[parent]) < this.comparator(this.array[child])) {
      [this.array[parent], this.array[child]] = [this.array[child], this.array[parent]]
      child = parent
      parent = (child - 1) >> 1
    }
  }
  poll() {
    const polled = this.array[0]
    const last = this.array.pop()
    if (this.array.length > 0) {
      this.array[0] = last
      this.down(0, this.array.length)
    }
    return polled
  }
  down(parent, size) {
    let max = parent
    const left = 2 * parent + 1
    const right = left + 1
    if (left < size && this.comparator(this.array[left]) > this.comparator(this.array[max])) max = left
    if (right < size && this.comparator(this.array[right]) > this.comparator(this.array[max])) max = right
    if (max !== parent) {
      [this.array[parent], this.array[max]] = [this.array[max], this.array[parent]]
      this.down(max, size)
    }
  }
  isEmpty() { return this.array.length === 0 }
}

// 默认的3个测试链表（按 time 降序）
/**
 * createDefaultLists 帧生成器
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function createDefaultLists() {
  return [
    { id: -1, time: -1, next: { id: 1, time: 10, next: { id: 2, time: 6, next: { id: 3, time: 5, next: { id: 4, time: 4, next: null } } } } },
    { id: -1, time: -1, next: { id: 5, time: 9, next: { id: 6, time: 8, next: { id: 7, time: 7, next: null } } } },
    { id: -1, time: -1, next: { id: 8, time: 3, next: { id: 9, time: 2, next: { id: 10, time: 1, next: null } } } }
  ]
}

// 执行多路归并并产生动画帧
/**
 * mergeK 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} lists - 输入参数
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function mergeK(d, lists, frameRenderer) {
  const heap = new MaxHeap(obj => obj.time)
  const result = []

  // 初始化：将每个链表的第一个真实节点放入堆
  for (let i = 0; i < lists.length; i++) {
    if (lists[i].next) heap.offer(lists[i].next)
  }
  d.add({ cloned: { lists: clone(lists), top: heap.array.map(e => e.id), polled: null, result: [] } }, frameRenderer)

  while (!heap.isEmpty()) {
    const max = heap.poll()
    result.push({ id: max.id, time: max.time })
    d.add({ cloned: { lists: clone(lists), top: heap.array.map(e => e.id), polled: max.id, result: clone(result) } }, frameRenderer)
    if (max.next) {
      heap.offer(max.next)
      d.add({ cloned: { lists: clone(lists), top: heap.array.map(e => e.id), polled: null, result: clone(result) } }, frameRenderer)
    }
  }
  d.add({ cloned: { lists: clone(lists), top: [], polled: null, result: clone(result) } }, frameRenderer)
  return result
}

// 创建多路归并渲染器
/**
 * createMergeKRenderer 帧生成器
 * @param {*} P5 - 输入参数
 * @param {*} RECT_WIDTH - 输入参数
 * @param {*} RECT_HEIGHT - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function createMergeKRenderer(P5, RECT_WIDTH, RECT_HEIGHT) {
  const W = RECT_WIDTH || 80
  const H = RECT_HEIGHT || 25
  return ({ cloned: { lists, top, polled, result } }) => {
    const p = P5
    if (!lists || lists.length === 0) return

    // 绘制3个链表列
    const startX = p.width / 2 - lists.length / 2 * (W + 10)
    const startY = p.height / 2
    let x = startX
    for (let i = 0; i < lists.length; i++) {
      let head = lists[i]
      let y = startY
      while (head) {
        p.stroke(0)
        p.strokeWeight(1)
        if (top.includes(head.id)) {
          p.fill('#f08d49')
        } else if (polled === head.id) {
          p.fill('#00FF99')
        } else {
          p.fill('black')
        }
        p.rect(x, y, W, H)
        p.noStroke()
        p.fill('#ffffff')
        p.textSize(12)
        p.text(head.time >= 0 ? head.time : '', x + W / 2, y + H / 2 + 4)
        head = head.next
        y += H
      }
      x += W + 10
    }

    // 绘制结果数组（上方）
    if (result && result.length > 0) {
      const rx = startX
      const ry = startY - H - 20
      p.fill('#666'); p.noStroke(); p.textSize(11)
      p.textAlign(p.LEFT)
      p.text('结果:', rx, ry - 5)
      p.textAlign(p.CENTER)
      for (let i = 0; i < result.length; i++) {
        p.stroke(0)
        p.fill('#67cdcc')
        p.rect(rx + i * (W + 4), ry, W, H)
        p.noStroke()
        p.fill('#ffffff')
        p.text(result[i].time, rx + i * (W + 4) + W / 2, ry + H / 2 + 4)
      }
    }
  }
}

// 初始化函数
/**
 * twitterInit 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function twitterInit(d, frameRenderer) {
  const lists = createDefaultLists()
  mergeK(d, lists, frameRenderer)
  return lists
}
