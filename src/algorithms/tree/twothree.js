/**
 * 算法可视化模块：twothree
 *
 * @module algorithms/tree/twothree.js
 * @category 树
 * @description 生成「twothree」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

import { clone } from '@/core/helpers.js'

class TwoThreeNode {
  constructor() {
    this.keys = []
    this.children = []
    this.leaf = true
  }
}

export class TwoThreeTree {
  constructor() {
    this.root = new TwoThreeNode()
    this.t = 2
    this._all = [this.root]
    this._draw = null
    this._frameRenderer = null
  }

  setDraw(draw, frameRenderer) {
    this._draw = draw
    this._frameRenderer = frameRenderer
  }

  _record() {
    if (this._draw && this._frameRenderer) {
      this._draw.add({ cloned: clone(this._all) }, this._frameRenderer)
    }
  }

  insert(key) {
    this._doInsert(null, this.root, key, 0)
  }

  _doInsert(parent, node, key, index) {
    let i = node.keys.length - 1
    while (i >= 0 && key < node.keys[i]) i--
    if (i >= 0 && node.keys[i] === key) return
    i++
    if (node.leaf) {
      node.keys.splice(i, 0, key)
      this._record()
    } else {
      this._doInsert(node, node.children[i], key, i)
    }
    if (node.keys.length === 2 * this.t - 1) {
      this._split(parent, node, index)
    }
  }

  _split(parent, node, index) {
    if (parent == null) {
      const newRoot = new TwoThreeNode()
      newRoot.leaf = false
      newRoot.children.push(this.root)
      this.root = newRoot
      parent = newRoot
      this._all.pop()
      this._all.push(this.root)
    }
    // 帧1: 创建 right 节点（空）
    const right = new TwoThreeNode()
    right.leaf = node.leaf
    this._all.push(right)
    this._record()
    // 帧2: 移动 keys 到 right
    right.keys.push(...node.keys.splice(this.t))
    this._record()
    // 帧3: 移动 children 到 right（非叶节点）
    if (!node.leaf) {
      right.children.push(...node.children.splice(this.t))
      this._record()
    }
    // 帧4: 弹出 mid 并插入 parent
    const mid = node.keys.pop()
    parent.keys.splice(index, 0, mid)
    this._record()
    // 帧5: 将 right 作为 parent 的子节点插入
    parent.children.splice(index + 1, 0, right)
    this._all.pop()
    this._record()
  }

  remove(key) {
    this._doRemove(null, this.root, 0, key)
  }

  _doRemove(parent, node, index, key) {
    let i = 0
    while (i < node.keys.length && node.keys[i] < key) i++
    if (node.leaf) {
      if (i >= node.keys.length || node.keys[i] !== key) return
      node.keys.splice(i, 1)
      this._record()
    } else {
      if (i >= node.keys.length || node.keys[i] !== key) {
        this._doRemove(node, node.children[i], i, key)
      } else {
        let s = node.children[i + 1]
        while (!s.leaf) s = s.children[0]
        const k = s.keys[0]
        node.keys[i] = k
        this._record()
        this._doRemove(node, node.children[i + 1], i + 1, k)
      }
    }
    if (node.keys.length < this.t - 1) {
      this._fix(parent, node, index)
    }
  }

  _fix(parent, node, index) {
    if (!parent) {
      if (node.keys.length === 0 && node.children.length > 0) {
        this.root = node.children[0]
        this._all[0] = this.root
        this._record()
      }
      return
    }
    const left = index > 0 ? parent.children[index - 1] : null
    const right = index < parent.children.length - 1 ? parent.children[index + 1] : null
    // 向左兄弟借
    if (left && left.keys.length > this.t - 1) {
      node.keys.unshift(parent.keys[index - 1])
      this._record()
      if (!node.leaf) {
        node.children.unshift(left.children.pop())
        this._record()
      }
      parent.keys[index - 1] = left.keys.pop()
      this._record()
      return
    }
    // 向右兄弟借
    if (right && right.keys.length > this.t - 1) {
      node.keys.push(parent.keys[index])
      this._record()
      if (!node.leaf) {
        node.children.push(right.children.shift())
        this._record()
      }
      parent.keys[index] = right.keys.shift()
      this._record()
      return
    }
    // 与左兄弟合并
    if (left) {
      const removed = parent.children.splice(index, 1)[0]
      this._all.push(removed)
      this._record()
      left.keys.push(parent.keys.splice(index - 1, 1)[0])
      this._record()
      left.keys.push(...removed.keys)
      if (!removed.leaf) left.children.push(...removed.children)
      this._all.pop()
      this._record()
    } else {
      // 与右兄弟合并
      const removed = parent.children.splice(index + 1, 1)[0]
      this._all.push(removed)
      this._record()
      node.keys.push(parent.keys.splice(index, 1)[0])
      this._record()
      node.keys.push(...removed.keys)
      if (!removed.leaf) node.children.push(...removed.children)
      this._all.pop()
      this._record()
    }
  }

  clone() {
    return clone(this._all)
  }
}
