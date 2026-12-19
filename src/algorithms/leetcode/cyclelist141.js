/**
 * 算法可视化模块：cyclelist141
 *
 * @module algorithms/leetcode/cyclelist141.js
 * @category LeetCode
 * @description 生成「cyclelist141」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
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
 * createCycleList 帧生成器
 * @param {*} values - 输入参数
 * @param {*} cycleEntry - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function createCycleList(values, cycleEntry) {
  if (!values || values.length === 0) return null
  const nodes = values.map(v => new ListNode(v))
  for (let i = 0; i < nodes.length - 1; i++) nodes[i].next = nodes[i + 1]
  if (cycleEntry >= 0 && cycleEntry < nodes.length) {
    nodes[nodes.length - 1].next = nodes[cycleEntry]
  }
  return nodes[0]
}

/**
 * hasCycle 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} head - 输入参数
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function hasCycle(d, head, frameRenderer) {
  if (!head) {
    d.add({ cloned: { nodes: [], cycleEntry: -1 }, slow: null, fast: null, msg: '空链表，无环', done: true, hasCycle: false }, frameRenderer)
    return false
  }
  let slow = head
  let fast = head
  let step = 0
  d.add({ cloned: cloneForFrame(head), slow, fast, msg: '初始: slow=fast=head', done: false, hasCycle: false }, frameRenderer)
  while (fast && fast.next) {
    slow = slow.next
    fast = fast.next.next
    step++
    d.add({ cloned: cloneForFrame(head), slow, fast, msg: `step=${step}: slow走1步, fast走2步`, done: false, hasCycle: false }, frameRenderer)
    if (slow === fast) {
      d.add({ cloned: cloneForFrame(head), slow, fast, msg: `slow === fast，相遇！检测到环`, done: true, hasCycle: true }, frameRenderer)
      return true
    }
  }
  d.add({ cloned: cloneForFrame(head), slow: null, fast: null, msg: `fast到达链表末尾，无环`, done: true, hasCycle: false }, frameRenderer)
  return false
}

function cloneForFrame(head) {
  const nodes = []
  const visited = new Set()
  let cur = head
  let cycleEntry = -1
  while (cur && !visited.has(cur)) {
    visited.add(cur)
    nodes.push({ value: cur.value })
    cur = cur.next
  }
  if (cur) {
    const entryIdx = nodes.findIndex(n => n === cur)
    if (entryIdx >= 0) cycleEntry = entryIdx
  }
  return { nodes, cycleEntry }
}
