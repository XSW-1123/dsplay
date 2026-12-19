/**
 * 算法可视化模块：btree
 *
 * @module algorithms/tree/btree.js
 * @category 树
 * @description 生成「btree」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

import { clone } from '@/core/helpers.js'

const subs = ['₀', '₁', '₂', '₃', '₄', '₅', '₆', '₇', '₈', '₉']

class Node {
  constructor() {
    this.keys = []
    this.children = []
    this.leaf = true
    this.height = 1
  }

  insertKey(key, index) {
    this.keys.splice(index, 0, key)
  }

  insertChild(child, index) {
    this.children.splice(index, 0, child)
  }

  removeKey(index) {
    return this.keys.splice(index, 1).pop()
  }

  removeLeftmostKey() {
    return this.keys.shift()
  }

  removeRightmostKey() {
    return this.keys.pop()
  }

  removeChild(index) {
    return this.children.splice(index, 1).pop()
  }

  removeLeftmostChild() {
    return this.children.shift()
  }

  removeRightmostChild() {
    return this.children.pop()
  }

  moveToLeft(left) {
    if (!this.leaf) {
      left.children.push(...this.children)
    }
    left.keys.push(...this.keys)
  }

  leftSibling(index) {
    return index > 0 ? this.children[index - 1] : null
  }

  rightSibling(index) {
    return index === this.keys.length ? null : this.children[index + 1]
  }
}

function notFound(node, key, i) {
  return i >= node.keys.length || (i < node.keys.length && node.keys[i] !== key)
}

export class BTree {
  constructor(t = 3) {
    this.root = new Node()
    this.t = t
    this._all = [this.root]
    this._draw = null
    this._frameRenderer = null
  }

  setDraw(draw, frameRenderer) {
    this._draw = draw
    this._frameRenderer = frameRenderer
  }

  get all() {
    return this._all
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
    while (i >= 0 && key < node.keys[i]) {
      i--
    }
    if (i >= 0 && node.keys[i] === key) {
      return
    }
    i++
    if (node.leaf) {
      node.insertKey(key, i)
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
      const newRoot = new Node()
      newRoot.leaf = false
      newRoot.height = this.root.height + 1
      newRoot.insertChild(this.root, 0)
      this.root = newRoot
      parent = newRoot
      this._all.pop()
      this._all.push(this.root)
    }
    const right = new Node()
    right.leaf = node.leaf
    right.height = node.height
    this._all.push(right)
    this._record()
    right.keys.push(...node.keys.splice(this.t))
    this._record()
    if (!node.leaf) {
      right.children.push(...node.children.splice(this.t))
      this._record()
    }
    const mid = node.keys.pop()
    parent.insertKey(mid, index)
    this._record()
    parent.insertChild(right, index + 1)
    this._all.pop()
    this._record()
  }

  remove(key) {
    this._doRemove(null, this.root, 0, key)
  }

  _doRemove(parent, node, index, key) {
    let i = 0
    while (i < node.keys.length) {
      if (node.keys[i] >= key) {
        break
      }
      i++
    }
    if (node.leaf) {
      if (notFound(node, key, i)) {
        return
      }
      node.removeKey(i)
      this._record()
    } else {
      if (notFound(node, key, i)) {
        this._doRemove(node, node.children[i], i, key)
      } else {
        let s = node.children[i + 1]
        while (!s.leaf) {
          s = s.children[0]
        }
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
      if (node.keys.length === 0) {
        if (node.children.length > 0) {
          this.root = node.children[0]
          this._all.pop()
          this._all.push(this.root)
          this._record()
        }
      }
      return
    }
    let left = parent.leftSibling(index)
    let right = parent.rightSibling(index)
    if (left && left.keys.length > this.t - 1) {
      node.insertKey(parent.keys[index - 1], 0)
      this._record()
      if (!left.leaf) {
        node.insertChild(left.removeRightmostChild(), 0)
        this._record()
      }
      parent.keys[index - 1] = left.removeRightmostKey()
      this._record()
      return
    }
    if (right && right.keys.length > this.t - 1) {
      node.insertKey(parent.keys[index], node.keys.length)
      this._record()
      if (!right.leaf) {
        node.insertChild(right.removeLeftmostChild(), node.keys.length + 1)
        this._record()
      }
      parent.keys[index] = right.removeLeftmostKey()
      this._record()
      return
    }
    if (left) {
      right = parent.removeChild(index)
      this._all.push(right)
      this._record()
      left.insertKey(parent.removeKey(index - 1), left.keys.length)
      this._record()
      right.moveToLeft(left)
    } else {
      right = parent.removeChild(index + 1)
      this._all.push(right)
      this._record()
      node.insertKey(parent.removeKey(index), node.keys.length)
      this._record()
      right.moveToLeft(node)
    }
    this._all.pop()
    this._record()
  }

  clone() {
    return this._cloneNode(this.root)
  }

  _cloneNode(node) {
    if (!node) return null
    return {
      keys: [...node.keys],
      leaf: node.leaf,
      height: node.height,
      children: node.children.map(c => this._cloneNode(c))
    }
  }
}