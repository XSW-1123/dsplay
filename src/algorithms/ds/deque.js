/**
 * 算法可视化模块：deque
 *
 * @module algorithms/ds/deque.js
 * @category 数据结构
 * @description 生成「deque」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

import { clone } from '@/core/helpers.js'

class Deque {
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

  offerLast(value) {
    if (this.size === this.capacity) {
      this._record('offerLast_full', value)
      return false
    }
    this.array[this.tail] = value
    this.tail = (this.tail + 1) % this.capacity
    this.size++
    this._record('offerLast', value)
    return true
  }

  offerFirst(value) {
    if (this.size === this.capacity) {
      this._record('offerFirst_full', value)
      return false
    }
    this.head = (this.head - 1 + this.capacity) % this.capacity
    this.array[this.head] = value
    this.size++
    this._record('offerFirst', value)
    return true
  }

  pollFirst() {
    if (this.size === 0) {
      this._record('pollFirst_empty', null)
      return null
    }
    const value = this.array[this.head]
    this.array[this.head] = null
    this.head = (this.head + 1) % this.capacity
    this.size--
    this._record('pollFirst', value)
    return value
  }

  pollLast() {
    if (this.size === 0) {
      this._record('pollLast_empty', null)
      return null
    }
    this.tail = (this.tail - 1 + this.capacity) % this.capacity
    const value = this.array[this.tail]
    this.array[this.tail] = null
    this.size--
    this._record('pollLast', value)
    return value
  }

  peekFirst() {
    const value = this.size > 0 ? this.array[this.head] : null
    this._record('peekFirst', value)
    return value
  }

  peekLast() {
    if (this.size === 0) {
      this._record('peekLast', null)
      return null
    }
    const idx = (this.tail - 1 + this.capacity) % this.capacity
    const value = this.array[idx]
    this._record('peekLast', value)
    return value
  }
}

function createDequeFrames(d, frameRenderer, ops, capacity = 8) {
  const deque = new Deque(capacity)
  deque.setDraw(d, frameRenderer)
  deque._record('init', null)
  for (const op of ops) {
    if (op.type === 'offerFirst') deque.offerFirst(op.value)
    else if (op.type === 'offerLast') deque.offerLast(op.value)
    else if (op.type === 'pollFirst') deque.pollFirst()
    else if (op.type === 'pollLast') deque.pollLast()
    else if (op.type === 'peekFirst') deque.peekFirst()
    else if (op.type === 'peekLast') deque.peekLast()
  }
  return deque
}

export { Deque, createDequeFrames }
