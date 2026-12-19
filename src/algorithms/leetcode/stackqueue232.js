/**
 * 算法可视化模块：stackqueue232
 *
 * @module algorithms/leetcode/stackqueue232.js
 * @category LeetCode
 * @description 生成「stackqueue232」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

class MyQueue {
  constructor() {
    this.inStack = []
    this.outStack = []
  }
  push(val) { this.inStack.push(val) }
  pop() {
    if (this.outStack.length === 0) this.transfer()
    return this.outStack.pop()
  }
  peek() {
    if (this.outStack.length === 0) this.transfer()
    return this.outStack[this.outStack.length - 1]
  }
  transfer() {
    while (this.inStack.length > 0) this.outStack.push(this.inStack.pop())
  }
  clone() {
    return { inStack: [...this.inStack], outStack: [...this.outStack] }
  }
}

export { MyQueue }

/**
 * stackQueueDemo 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function stackQueueDemo(d, frameRenderer) {
  const q = new MyQueue()
  d.add({ cloned: q.clone(), msg: '初始化: inStack=[], outStack=[]', done: false, action: 'init' }, frameRenderer)
  q.push(1)
  d.add({ cloned: q.clone(), msg: 'push(1): 直接入 inStack', done: false, action: 'push' }, frameRenderer)
  q.push(2)
  d.add({ cloned: q.clone(), msg: 'push(2): 直接入 inStack', done: false, action: 'push' }, frameRenderer)
  const peek1 = q.peek()
  d.add({ cloned: q.clone(), msg: `peek()=${peek1}: outStack 空，倒入后取栈顶`, done: false, action: 'peek' }, frameRenderer)
  const pop1 = q.pop()
  d.add({ cloned: q.clone(), msg: `pop()=${pop1}: 从 outStack 弹出`, done: false, action: 'pop' }, frameRenderer)
  q.push(3)
  d.add({ cloned: q.clone(), msg: 'push(3): 直接入 inStack', done: false, action: 'push' }, frameRenderer)
  const pop2 = q.pop()
  d.add({ cloned: q.clone(), msg: `pop()=${pop2}: 从 outStack 弹出`, done: false, action: 'pop' }, frameRenderer)
  const pop3 = q.pop()
  d.add({ cloned: q.clone(), msg: `pop()=${pop3}: outStack 空，先倒入再弹出`, done: false, action: 'pop' }, frameRenderer)
  d.add({ cloned: q.clone(), msg: '演示完成', done: true, action: 'done' }, frameRenderer)
  return q
}
