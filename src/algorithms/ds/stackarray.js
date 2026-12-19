/**
 * 算法可视化模块：stackarray
 *
 * @module algorithms/ds/stackarray.js
 * @category 数据结构
 * @description 生成「stackarray」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

import { clone } from '@/core/helpers.js'

class StackArray {
  constructor(capacity = 8) {
    this.capacity = capacity
    this.array = new Array(capacity).fill(null)
    this.top = -1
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
      top: this.top,
      capacity: this.capacity,
      operation,
      value
    }
  }

  push(value) {
    if (this.top + 1 === this.capacity) {
      this._record('push_full', value)
      return false
    }
    this.array[++this.top] = value
    this._record('push', value)
    return true
  }

  pop() {
    if (this.top === -1) {
      this._record('pop_empty', null)
      return null
    }
    const value = this.array[this.top]
    this.array[this.top] = null
    this.top--
    this._record('pop', value)
    return value
  }

  peek() {
    const value = this.top >= 0 ? this.array[this.top] : null
    this._record('peek', value)
    return value
  }

  get size() {
    return this.top + 1
  }
}

function createStackArrayFrames(d, frameRenderer, ops, capacity = 8) {
  const stack = new StackArray(capacity)
  stack.setDraw(d, frameRenderer)
  stack._record('init', null)
  for (const op of ops) {
    if (op.type === 'push') stack.push(op.value)
    else if (op.type === 'pop') stack.pop()
    else if (op.type === 'peek') stack.peek()
  }
  return stack
}

export { StackArray, createStackArrayFrames }
