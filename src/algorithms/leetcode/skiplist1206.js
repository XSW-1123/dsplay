/**
 * 算法可视化模块：skiplist1206
 *
 * @module algorithms/leetcode/skiplist1206.js
 * @category LeetCode
 * @description 生成「skiplist1206」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

import { clone } from '@/core/helpers.js'
const MAX_LEVEL = 4
class SkipNode {
  constructor(val, level) { this.val = val; this.forward = new Array(level).fill(null) }
}
export class SkipList {
  constructor() { this.head = new SkipNode(-Infinity, MAX_LEVEL); this.level = 1 }
  randomLevel() { let lv = 1; while (Math.random() < 0.5 && lv < MAX_LEVEL) lv++; return lv }
  search(val, d, fr) {
    const pathNodes = new Map()
    let cur = this.head
    for (let i = this.level - 1; i >= 0; i--) {
      while (cur.forward[i] && cur.forward[i].val < val) {
        cur = cur.forward[i]
        pathNodes.set(i, cur.val)
        if (d && fr) d.add({ cloned: this.clone(pathNodes), step: `L${i}: 向右移动到 ${this.fmt(cur.val)}` }, fr)
      }
      pathNodes.set(i, cur.val)
      if (d && fr) d.add({ cloned: this.clone(pathNodes), step: `L${i}: 在 ${this.fmt(cur.val)} 处下降` }, fr)
    }
    cur = cur.forward[0]
    const found = cur && cur.val === val
    if (d && fr) d.add({ cloned: this.clone(pathNodes), step: found ? `找到 ${val}` : `未找到 ${val}` }, fr)
    return found
  }
  add(val, d, fr) {
    const update = new Array(MAX_LEVEL).fill(this.head)
    const pathNodes = new Map()
    let cur = this.head
    for (let i = this.level - 1; i >= 0; i--) {
      while (cur.forward[i] && cur.forward[i].val < val) {
        cur = cur.forward[i]
        pathNodes.set(i, cur.val)
        if (d && fr) d.add({ cloned: this.clone(pathNodes), step: `插入 ${val}: L${i} 向右移动到 ${this.fmt(cur.val)}` }, fr)
      }
      update[i] = cur
      pathNodes.set(i, cur.val)
      if (d && fr) d.add({ cloned: this.clone(pathNodes), step: `插入 ${val}: L${i} 在 ${this.fmt(cur.val)} 处下降` }, fr)
    }
    const lv = this.randomLevel()
    if (lv > this.level) this.level = lv
    const node = new SkipNode(val, lv)
    for (let i = 0; i < lv; i++) { node.forward[i] = update[i].forward[i]; update[i].forward[i] = node }
    if (d && fr) d.add({ cloned: this.clone(), step: `插入 ${val} 完成 (随机层数=${lv})` }, fr)
  }
  erase(val, d, fr) {
    const update = new Array(MAX_LEVEL).fill(null)
    const pathNodes = new Map()
    let cur = this.head
    for (let i = this.level - 1; i >= 0; i--) {
      while (cur.forward[i] && cur.forward[i].val < val) {
        cur = cur.forward[i]
        pathNodes.set(i, cur.val)
        if (d && fr) d.add({ cloned: this.clone(pathNodes), step: `删除 ${val}: L${i} 向右移动到 ${this.fmt(cur.val)}` }, fr)
      }
      update[i] = cur
      pathNodes.set(i, cur.val)
      if (d && fr) d.add({ cloned: this.clone(pathNodes), step: `删除 ${val}: L${i} 在 ${this.fmt(cur.val)} 处下降` }, fr)
    }
    cur = cur.forward[0]
    if (!cur || cur.val !== val) {
      if (d && fr) d.add({ cloned: this.clone(), step: `未找到 ${val}, 无法删除` }, fr)
      return false
    }
    for (let i = 0; i < this.level; i++) { if (update[i].forward[i] !== cur) break; update[i].forward[i] = cur.forward[i] }
    while (this.level > 1 && !this.head.forward[this.level - 1]) this.level--
    if (d && fr) d.add({ cloned: this.clone(), step: `删除 ${val} 完成` }, fr)
    return true
  }
  fmt(v) { return v === -Infinity ? 'HEAD' : v }
  clone(pathNodes) {
    const level0Vals = []
    let cur = this.head.forward[0]
    while (cur) { level0Vals.push(cur.val); cur = cur.forward[0] }
    const levels = []
    for (let i = MAX_LEVEL - 1; i >= 0; i--) {
      const nodes = []
      let cur = this.head.forward[i]
      while (cur) {
        nodes.push({ val: cur.val, pos: level0Vals.indexOf(cur.val) })
        cur = cur.forward[i]
      }
      levels.push({ levelIdx: i, nodes })
    }
    const path = []
    if (pathNodes) {
      for (const [li, val] of pathNodes) {
        const pos = val === -Infinity ? -1 : level0Vals.indexOf(val)
        path.push({ levelIdx: li, val, pos })
      }
    }
    return { levels, level: this.level, path, count: level0Vals.length }
  }
}
/**
 * skipListInit 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function skipListInit(d, frameRenderer) {
  const sl = new SkipList()
  d.add({ cloned: sl.clone() }, frameRenderer)
  return sl
}
/**
 * skipListOp 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} sl - 输入参数
 * @param {*} op - 输入参数
 * @param {*} val - 输入参数
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function skipListOp(d, sl, op, val, frameRenderer) {
  if (op === 'add') sl.add(val, d, frameRenderer)
  else if (op === 'search') sl.search(val, d, frameRenderer)
  else if (op === 'erase') sl.erase(val, d, frameRenderer)
}
