/**
 * 算法可视化模块：queuestack225
 *
 * @module algorithms/leetcode/queuestack225.js
 * @category LeetCode
 * @description 生成「queuestack225」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

class MyStack {
  constructor() {
    this.queue = []
  }
  push(val) {
    this.queue.push(val)
    const n = this.queue.length
    for (let i = 0; i < n - 1; i++) this.queue.push(this.queue.shift())
  }
  pop() { return this.queue.shift() }
  top() { return this.queue[0] }
  clone() { return { queue: [...this.queue] } }
}

export { MyStack }

/**
 * queueStackDemo 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function queueStackDemo(d, frameRenderer) {
  const s = new MyStack()
  d.add({ cloned: s.clone(), msg: '初始化: queue=[]', done: false, action: 'init' }, frameRenderer)
  s.push(1)
  d.add({ cloned: s.clone(), msg: 'push(1): 入队后循环n-1次', done: false, action: 'push' }, frameRenderer)
  s.push(2)
  d.add({ cloned: s.clone(), msg: 'push(2): 入队后循环n-1次，2移到队首', done: false, action: 'push' }, frameRenderer)
  s.push(3)
  d.add({ cloned: s.clone(), msg: 'push(3): 入队后循环n-1次，3移到队首', done: false, action: 'push' }, frameRenderer)
  const top1 = s.top()
  d.add({ cloned: s.clone(), msg: `top()=${top1}: 队首即栈顶`, done: false, action: 'top' }, frameRenderer)
  const pop1 = s.pop()
  d.add({ cloned: s.clone(), msg: `pop()=${pop1}: 队首出队`, done: false, action: 'pop' }, frameRenderer)
  const pop2 = s.pop()
  d.add({ cloned: s.clone(), msg: `pop()=${pop2}: 队首出队`, done: false, action: 'pop' }, frameRenderer)
  d.add({ cloned: s.clone(), msg: '演示完成', done: true, action: 'done' }, frameRenderer)
  return s
}
