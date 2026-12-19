/**
 * 算法可视化模块：avl
 *
 * @module algorithms/tree/avl.js
 * @category 树
 * @description 生成「avl」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

const subs = ['₀', '₁', '₂', '₃', '₄', '₅', '₆', '₇', '₈', '₉']

class AVLNode {
  constructor(key, height, left, right) {
    this.key = key
    this.height = height ?? 1
    this.left = left ?? null
    this.right = right ?? null
    this.status = 0
  }
}

export { AVLNode }

export class AVLTree {
  constructor() {
    this.root = null
    this._draw = null
    this._frameRenderer = null
  }

  setRoot(node) {
    this.root = node
  }

  // 公开旋转方法（对当前 root 执行），用于"左旋/右旋/左右旋/右左旋"按钮
  leftRotateRoot() {
    if (!this.root || !this.root.right) return
    this._clearStatus(this.root)
    const newRoot = this._leftRotate(this.root)
    this.root = newRoot
    this._clearStatus(this.root)
    this._record()
  }

  rightRotateRoot() {
    if (!this.root || !this.root.left) return
    this._clearStatus(this.root)
    const newRoot = this._rightRotate(this.root)
    this.root = newRoot
    this._clearStatus(this.root)
    this._record()
  }

  leftRightRotateRoot() {
    if (!this.root || !this.root.left) return
    this._clearStatus(this.root)
    const newRoot = this._leftRightRotate(this.root)
    this.root = newRoot
    this._clearStatus(this.root)
    this._record()
  }

  rightLeftRotateRoot() {
    if (!this.root || !this.root.right) return
    this._clearStatus(this.root)
    const newRoot = this._rightLeftRotate(this.root)
    this.root = newRoot
    this._clearStatus(this.root)
    this._record()
  }

  // 静态加载一棵树并记录一帧（不自动播放）
  loadTree(root) {
    this.root = root
    this._clearStatus(this.root)
    this._record()
  }

  setDraw(d, frameRenderer) {
    this._draw = d
    this._frameRenderer = frameRenderer
  }

  _record() {
    if (this._draw && this._frameRenderer) {
      this._draw.add({ cloned: this.clone() }, this._frameRenderer)
    }
  }

  _clearStatus(node) {
    if (!node) return
    node.status = 0
    this._clearStatus(node.left)
    this._clearStatus(node.right)
  }

  _height(node) {
    return (node === null || node === undefined) ? 0 : node.height
  }

  _updateHeight(node) {
    node.height = Math.max(this._height(node.left), this._height(node.right)) + 1
  }

  _bf(node) {
    return this._height(node.left) - this._height(node.right)
  }

  // 静态插入（无动画，用于初始化）
  insert(key) {
    this.root = this._doPut(this.root, key)
  }

  // 插入动画 - 严格按资料 put 实现
  insertAnimated(key) {
    this._clearStatus(this.root)
    const newRoot = this._doPut(this.root, key)
    this.root = newRoot
    this._record()
    this._clearStatus(this.root)
    this._record()
  }

  _doPut(node, key) {
    if (!node) return new AVLNode(key)
    if (key < node.key) {
      node.left = this._doPut(node.left, key)
    } else if (node.key < key) {
      node.right = this._doPut(node.right, key)
    }
    this._updateHeight(node)
    return this._balance(node)
  }

  _balance(node) {
    if (node == null) return null
    const bf = this._bf(node)
    if (bf > 1 && this._bf(node.left) >= 0) {
      return this._rightRotate(node)
    }
    if (bf > 1 && this._bf(node.left) < 0) {
      return this._leftRightRotate(node)
    }
    if (bf < -1 && this._bf(node.right) <= 0) {
      return this._leftRotate(node)
    }
    if (bf < -1 && this._bf(node.right) > 0) {
      return this._rightLeftRotate(node)
    }
    return node
  }

  // 左旋 - 严格按资料 leftRotate 实现
  _leftRotate(r) {
    const a = r.right
    const b = a.left
    r.status |= 1
    a.status |= 2
    if (b) b.status |= 4
    this._record()
    a.left = r
    r.right = b
    this._updateHeight(r)
    this._updateHeight(a)
    return a
  }

  // 右旋 - 严格按资料 rightRotate 实现
  _rightRotate(r) {
    const a = r.left
    const b = a.right
    r.status |= 1
    a.status |= 2
    if (b) b.status |= 4
    this._record()
    a.right = r
    r.left = b
    this._updateHeight(r)
    this._updateHeight(a)
    return a
  }

  // 左右旋 - 严格按资料 leftRightRotate 实现
  _leftRightRotate(p) {
    p.left = this._leftRotate(p.left)
    this._record()
    this._clearStatus(p)
    return this._rightRotate(p)
  }

  // 右左旋 - 严格按资料 rightLeftRotate 实现
  _rightLeftRotate(p) {
    p.right = this._rightRotate(p.right)
    this._record()
    this._clearStatus(p)
    return this._leftRotate(p)
  }

  // 删除动画 - 严格按资料 remove 实现
  removeAnimated(key) {
    this._clearStatus(this.root)
    const newRoot = this._doRemove(this.root, key)
    this.root = newRoot
    this._record()
    this._clearStatus(this.root)
    this._record()
  }

  _doRemove(node, key) {
    if (node == null) return null
    if (key < node.key) {
      node.left = this._doRemove(node.left, key)
    } else if (node.key < key) {
      node.right = this._doRemove(node.right, key)
    } else {
      if (node.left == null) {
        node = node.right
      } else if (node.right == null) {
        node = node.left
      } else {
        let s = node.right
        while (s.left != null) {
          s = s.left
        }
        s.right = this._doRemove(node.right, s.key)
        s.left = node.left
        node.status |= 1
        node = s
      }
    }
    if (node == null) return null
    this._updateHeight(node)
    return this._balance(node)
  }

  clone() {
    return this._cloneNode(this.root)
  }

  _cloneNode(node) {
    if (!node) return null
    const h = node.height || 1
    const subIdx = Math.min(h, subs.length - 1)
    return {
      key: node.key,
      txt: `${node.key}_${subs[subIdx]}`,
      height: node.height,
      status: node.status,
      left: this._cloneNode(node.left),
      right: this._cloneNode(node.right)
    }
  }
}
