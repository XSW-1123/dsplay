/**
 * 算法可视化模块：stacklinked
 *
 * @module algorithms/ds/stacklinked.js
 * @category 数据结构
 * @description 生成「stacklinked」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

import { clone } from '@/core/helpers.js'

class StackLinked {
  constructor() {
    this.head = { value: null, next: null }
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
    while (cur !== null) {
      nodes.push({ value: cur.value, next: cur.next ? cur.next.value : null })
      cur = cur.next
    }
    return {
      nodes,
      head: this.head.next ? this.head.next.value : null,
      operation,
      value
    }
  }

  push(value) {
    const node = { value, next: this.head.next }
    this.head.next = node
    this._record('push', value)
    return true
  }

  pop() {
    if (this.head.next === null) {
      this._record('pop', null)
      return null
    }
    const value = this.head.next.value
    this.head.next = this.head.next.next
    this._record('pop', value)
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

function createStackLinkedFrames(d, frameRenderer, ops) {
  const stack = new StackLinked()
  stack.setDraw(d, frameRenderer)
  stack._record('init', null)
  for (const op of ops) {
    if (op.type === 'push') stack.push(op.value)
    else if (op.type === 'pop') stack.pop()
    else if (op.type === 'peek') stack.peek()
  }
  return stack
}

export { StackLinked, createStackLinkedFrames }
