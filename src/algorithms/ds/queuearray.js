/**
 * 算法可视化模块：queuearray
 *
 * @module algorithms/ds/queuearray.js
 * @category 数据结构
 * @description 生成「queuearray」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

import { clone } from '@/core/helpers.js'

class QueueArray {
  constructor(capacity = 8) {
    this.capacity = capacity
    this.array = new Array(capacity).fill(null)
    this.head = 0
    this.tail = 0
    this.size = 0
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
    return {
      array: [...this.array],
      head: this.head,
      tail: this.tail,
      size: this.size,
      capacity: this.capacity,
      operation,
      value
    }
  }

  offer(value) {
    if (this.size === this.capacity) {
      this._record('offer_full', value)
      return false
    }
    this.array[this.tail] = value
    this.tail = (this.tail + 1) % this.capacity
    this.size++
    this._record('offer', value)
    return true
  }

  poll() {
    if (this.size === 0) {
      this._record('poll_empty', null)
      return null
    }
    const value = this.array[this.head]
    this.array[this.head] = null
    this.head = (this.head + 1) % this.capacity
    this.size--
    this._record('poll', value)
    return value
  }

  peek() {
    const value = this.size > 0 ? this.array[this.head] : null
    this._record('peek', value)
    return value
  }
}

function createQueueArrayFrames(d, frameRenderer, ops, capacity = 8) {
  const queue = new QueueArray(capacity)
  queue.setDraw(d, frameRenderer)
  queue._record('init', null)
  for (const op of ops) {
    if (op.type === 'offer') queue.offer(op.value)
    else if (op.type === 'poll') queue.poll()
    else if (op.type === 'peek') queue.peek()
  }
  return queue
}

export { QueueArray, createQueueArrayFrames }
