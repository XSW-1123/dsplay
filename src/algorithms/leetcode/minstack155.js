/**
 * 算法可视化模块：minstack155
 *
 * @module algorithms/leetcode/minstack155.js
 * @category LeetCode
 * @description 生成「minstack155」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

import { clone } from '@/core/helpers.js'
export class MinStack {
  constructor() { this.stack = []; this.minStack = [Infinity] }
  push(val) { this.stack.push(val); this.minStack.push(Math.min(val, this.minStack[this.minStack.length - 1])) }
  pop() { this.stack.pop(); this.minStack.pop() }
  top() { return this.stack[this.stack.length - 1] }
  getMin() { return this.minStack[this.minStack.length - 1] }
  clone() { return { stack: [...this.stack], minStack: [...this.minStack] } }
}
/**
 * minStackInit 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function minStackInit(d, frameRenderer) {
  const ms = new MinStack()
  d.add({ cloned: ms.clone() }, frameRenderer)
  return ms
}
/**
 * minStackOp 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} ms - 输入参数
 * @param {*} op - 输入参数
 * @param {*} val - 输入参数
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function minStackOp(d, ms, op, val, frameRenderer) {
  if (op === 'push') ms.push(val)
  else if (op === 'pop') ms.pop()
  d.add({ cloned: ms.clone() }, frameRenderer)
}
