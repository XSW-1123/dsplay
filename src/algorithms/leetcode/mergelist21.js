/**
 * 算法可视化模块：mergelist21
 *
 * @module algorithms/leetcode/mergelist21.js
 * @category LeetCode
 * @description 生成「mergelist21」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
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
 * mergeTwoLists 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} l1Data - 输入参数
 * @param {*} l2Data - 输入参数
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function mergeTwoLists(d, l1Data, l2Data, frameRenderer) {
  const arr1 = Array.isArray(l1Data) ? l1Data : [1, 2, 4]
  const arr2 = Array.isArray(l2Data) ? l2Data : [1, 3, 4]
  let list1 = createList(arr1)
  let list2 = createList(arr2)
  const dummy = new ListNode(null)
  let tail = dummy
  let p1 = list1
  let p2 = list2
  function snap(n) { return n ? { value: n.value } : null }
  d.add({ cloned: cloneList(list1), cloned2: cloneList(list2), merged: cloneList(dummy.next), p1: snap(p1), p2: snap(p2), msg: '初始: 创建dummy头节点', done: false }, frameRenderer)
  while (p1 && p2) {
    d.add({ cloned: cloneList(list1), cloned2: cloneList(list2), merged: cloneList(dummy.next), p1: snap(p1), p2: snap(p2), msg: `比较 ${p1.value} 和 ${p2.value}`, done: false }, frameRenderer)
    if (p1.value <= p2.value) {
      const n = p1
      p1 = p1.next
      n.next = null
      list1 = p1
      tail.next = n
      tail = n
      d.add({ cloned: cloneList(list1), cloned2: cloneList(list2), merged: cloneList(dummy.next), p1: snap(p1), p2: snap(p2), msg: `${n.value} <= ${p2 ? p2.value : 'null'}，接入${n.value}`, done: false }, frameRenderer)
    } else {
      const n = p2
      p2 = p2.next
      n.next = null
      list2 = p2
      tail.next = n
      tail = n
      d.add({ cloned: cloneList(list1), cloned2: cloneList(list2), merged: cloneList(dummy.next), p1: snap(p1), p2: snap(p2), msg: `${p1 ? p1.value : 'null'} > ${n.value}，接入${n.value}`, done: false }, frameRenderer)
    }
  }
  while (p1) {
    const n = p1
    p1 = p1.next
    n.next = null
    list1 = p1
    tail.next = n
    tail = n
    d.add({ cloned: cloneList(list1), cloned2: cloneList(list2), merged: cloneList(dummy.next), p1: snap(p1), p2: snap(p2), msg: `list2已空，接入list1剩余`, done: false }, frameRenderer)
  }
  while (p2) {
    const n = p2
    p2 = p2.next
    n.next = null
    list2 = p2
    tail.next = n
    tail = n
    d.add({ cloned: cloneList(list1), cloned2: cloneList(list2), merged: cloneList(dummy.next), p1: snap(p1), p2: snap(p2), msg: `list1已空，接入list2剩余`, done: false }, frameRenderer)
  }
  d.add({ cloned: cloneList(list1), cloned2: cloneList(list2), merged: cloneList(dummy.next), p1: null, p2: null, msg: `完成合并`, done: true }, frameRenderer)
  return dummy.next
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
