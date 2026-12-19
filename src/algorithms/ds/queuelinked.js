/**
 * 算法可视化模块：queuelinked
 *
 * @module algorithms/ds/queuelinked.js
 * @category 数据结构
 * @description 生成「queuelinked」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

import { clone } from '@/core/helpers.js'

class QueueLinked {
  constructor() {
    this.head = { value: null, next: null }
    this.tail = this.head
    this._draw = null
    this._frameRenderer = null
  }

  setDraw(d, frameRenderer) {
    this._draw = d
    this._frameRenderer = frameRenderer
  }

  _record(operation, value) {
    if (this._draw && this._frameRenderer) {
      this._draw.add({ cloned: clone(this._snapshot(operation, value)) }, this._frameRenderer)
    }
  }

  _snapshot(operation, value) {
    const nodes = []
    let cur = this.head.next
    let headIdx = -1
    let tailIdx = -1
    let i = 0
    while (cur !== null) {
      nodes.push({ value: cur.value, next: cur.next ? cur.next.value : null })
      if (cur === this.head.next) headIdx = i
      if (cur === this.tail) tailIdx = i
      cur = cur.next
      i++
    }
    return {
      nodes,
      head: headIdx,
      tail: tailIdx,
      operation,
      value
    }
  }

  offer(value) {
    const node = { value, next: null }
    this.tail.next = node
    this.tail = node
    this._record('offer', value)
    return true
  }

  poll() {
    if (this.head.next === null) {
      this._record('poll', null)
      return null
    }
    const value = this.head.next.value
    this.head.next = this.head.next.next
    if (this.head.next === null) {
      this.tail = this.head
    }
    this._record('poll', value)
    return value
  }

  peek() {
    const value = this.head.next ? this.head.next.value : null
    this._record('peek', value)
    return value
  }

  get size() {
    let n = 0
    let cur = this.head.next
    while (cur !== null) { n++; cur = cur.next }
    return n
  }
}

function createQueueLinkedFrames(d, frameRenderer, ops) {
  const queue = new QueueLinked()
  queue.setDraw(d, frameRenderer)
  queue._record('init', null)
  for (const op of ops) {
    if (op.type === 'offer') queue.offer(op.value)
    else if (op.type === 'poll') queue.poll()
    else if (op.type === 'peek') queue.peek()
  }
  return queue
}

export { QueueLinked, createQueueLinkedFrames }
