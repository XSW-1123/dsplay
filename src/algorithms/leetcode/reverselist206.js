/**
 * 算法可视化模块：reverselist206
 *
 * @module algorithms/leetcode/reverselist206.js
 * @category LeetCode
 * @description 生成「reverselist206」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

class ListNode {
  constructor(value) {
    this.value = value
    this.next = null
  }
}

/**
 * createList 帧生成器
 * @param {*} values - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function createList(values) {
  if (!values || values.length === 0) return null
  const nodes = values.map(v => new ListNode(v))
  for (let i = 0; i < nodes.length - 1; i++) nodes[i].next = nodes[i + 1]
  return nodes[0]
}

/**
 * reverseList 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} head - 输入参数
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function reverseList(d, head, frameRenderer) {
  const allNodes = []
  let temp = head
  while (temp) { allNodes.push(temp); temp = temp.next }
  function snapshot() {
    return allNodes.map(n => ({ value: n.value, next: n.next ? n.next.value : null }))
  }
  function snap(n) { return n ? { value: n.value } : null }
  let prev = null
  let curr = head
  d.add({ cloned: snapshot(), prev: snap(prev), curr: snap(curr), msg: '初始: prev=null, curr=head', done: false }, frameRenderer)
  while (curr) {
    const next = curr.next
    d.add({ cloned: snapshot(), prev: snap(prev), curr: snap(curr), next: snap(next), msg: `保存 next=${next ? next.value : 'null'}`, done: false }, frameRenderer)
    curr.next = prev
    d.add({ cloned: snapshot(), prev: snap(prev), curr: snap(curr), next: snap(next), msg: `curr.next 指向 prev=${prev ? prev.value : 'null'}`, done: false }, frameRenderer)
    prev = curr
    curr = next
    d.add({ cloned: snapshot(), prev: snap(prev), curr: snap(curr), msg: `prev=curr, curr=next`, done: false }, frameRenderer)
  }
  d.add({ cloned: snapshot(), prev: snap(prev), curr: null, msg: `反转完成`, done: true }, frameRenderer)
  return prev
}

function cloneList(head) {
  const nodes = []
  let cur = head
  while (cur) {
    nodes.push({ value: cur.value, next: cur.next ? cur.next.value : null })
    cur = cur.next
  }
  return nodes
}
