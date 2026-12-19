/**
 * 算法可视化模块：redblack
 *
 * @module algorithms/tree/redblack.js
 * @category 树
 * @description 生成「redblack」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

class RBNode {
  constructor(key) {
    this.key = key
    this.left = null
    this.right = null
    this.color = 'red'
    this.parent = null
    this.status = 0
    this.height = 0
  }
  isLeftChild() {
    return this.parent && this === this.parent.left
  }
  uncle() {
    if (this.parent == null || this.parent.parent == null) {
      return null
    }
    if (this.isLeftChild()) {
      return this.parent.parent.right
    } else {
      return this.parent.parent.left
    }
  }
  sibling() {
    if (this.parent == null) {
      return null
    }
    if (this.isLeftChild()) {
      return this.parent.right
    } else {
      return this.parent.left
    }
  }
}

// 从嵌套结构构建红黑树节点
// spec 格式: [key, color, leftSpec|null, rightSpec|null]
// 例如: [6, 'black', [2, 'red', [1, 'red'], null], [8, 'red']]
/**
 * buildRBNode 帧生成器
 * @param {*} spec - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function buildRBNode(spec) {
  if (!spec) return null
  const [key, color, leftSpec, rightSpec] = spec
  const node = new RBNode(key)
  node.color = color ?? 'red'
  const left = buildRBNode(leftSpec)
  const right = buildRBNode(rightSpec)
  node.left = left
  node.right = right
  if (left) left.parent = node
  if (right) right.parent = node
  return node
}

export class RedBlackTree {
  constructor() {
    this.root = null
    this._draw = null
    this._frameRenderer = null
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

  // 静态加载一棵红黑树并记录一帧（不自动播放）
  loadTree(root) {
    this.root = root
    this.updateHeights(this.root)
    this._record()
  }

  insert(key) {
    this.put(key)
  }

  insertAnimated(key) {
    this.put(key)
  }

  put(key) {
    let node = this.root
    let parent = null
    while (node) {
      parent = node
      if (key < node.key) {
        node = node.left
      } else if (node.key < key) {
        node = node.right
      } else {
        return
      }
    }
    const inserted = new RBNode(key)
    if (parent == null) {
      this.root = inserted
    } else if (key < parent.key) {
      parent.left = inserted
      inserted.parent = parent
    } else {
      parent.right = inserted
      inserted.parent = parent
    }
    this.updateHeights(this.root)
    this._record()
    this.fixRedRed(inserted)
  }

  fixRedRed(x) {
    while (x != this.root && x.parent.color === 'red') {
      let parent = x.parent
      let grandparent = parent.parent
      if (parent == grandparent.left) {
        const uncle = grandparent.right
        if (uncle && uncle.color === 'red') {
          x = grandparent
          this.setBlack(parent)
          this._record()
          this.setBlack(uncle)
          this._record()
          this.setRed(grandparent)
          this._record()
        } else {
          if (x == parent.right) {
            x = parent
            this.leftRotate(parent)
          }
          this.setBlack(x.parent)
          this._record()
          this.setRed(x.parent.parent)
          this._record()
          this.rightRotate(x.parent.parent)
        }
      } else {
        const uncle = grandparent.left
        if (uncle && uncle.color === 'red') {
          x = grandparent
          this.setBlack(parent)
          this._record()
          this.setBlack(uncle)
          this._record()
          this.setRed(grandparent)
          this._record()
        } else {
          if (x == parent.left) {
            x = parent
            this.rightRotate(x)
          }
          this.setBlack(x.parent)
          this._record()
          this.setRed(x.parent.parent)
          this._record()
          this.leftRotate(x.parent.parent)
        }
      }
    }
    const old = this.root.color
    this.setBlack(this.root)
    if (old === 'red') {
      this.updateHeights(this.root)
      this._record()
    }
  }

  removeAnimated(key) {
    this.remove(key)
  }

  remove(key) {
    let p = this.root
    while (p) {
      if (key < p.key) {
        p = p.left
      } else if (p.key < key) {
        p = p.right
      } else {
        break
      }
    }
    if (!p) {
      return
    }
    p.status |= 8
    this.updateHeights(this.root)
    this._record()
    this.doRemove(p)
  }

  replace(x) {
    if (!x.left && !x.right) {
      return null
    }
    if (!x.left) {
      return x.right
    }
    if (!x.right) {
      return x.left
    }
    let s = x.right
    while (s.left) {
      s = s.left
    }
    return s
  }

  fixDoubleBlack(x) {
    if (x === this.root) {
      return
    }
    const sibling = x.sibling()
    const parent = x.parent
    if (!sibling) {
      this.fixDoubleBlack(parent)
    } else {
      if (this.isRed(sibling)) {
        if (sibling.isLeftChild()) {
          this.rightRotate(parent)
        } else {
          this.leftRotate(parent)
        }
        this.setRed(parent)
        this.setBlack(sibling)
        this.updateHeights(this.root)
        this._record()
        this.fixDoubleBlack(x)
      } else {
        if (this.isRed(sibling.left) || this.isRed(sibling.right)) {
          if (sibling.isLeftChild() && this.isRed(sibling.left)) {
            this.rightRotate(parent)
            this.setBlack(sibling.left)
            this._record()
            sibling.color = parent.color
            this._record()
          } else if (sibling.isLeftChild() && this.isRed(sibling.right)) {
            const redChild = sibling.right
            this.leftRotate(sibling)
            this.rightRotate(parent)
            redChild.color = parent.color
            this._record()
          } else if (!sibling.isLeftChild() && this.isRed(sibling.left)) {
            const redChild = sibling.left
            this.rightRotate(sibling)
            this.leftRotate(parent)
            redChild.color = parent.color
            this._record()
          } else {
            this.leftRotate(parent)
            this.setBlack(sibling.right)
            this._record()
            sibling.color = parent.color
            this._record()
          }
          this.setBlack(parent)
          this._record()
        } else {
          if (this.isBlack(parent)) {
            this.setRed(sibling)
            this.updateHeights(this.root)
            this._record()
            this.fixDoubleBlack(parent)
          } else {
            this.setRed(sibling)
            this._record()
            this.setBlack(parent)
            this.updateHeights(this.root)
            this._record()
          }
        }
      }
    }
  }

  doRemove(deleted) {
    const replaced = this.replace(deleted)
    const doubleBlack = this.isBlack(deleted) && this.isBlack(replaced)
    const parent = deleted.parent
    if (!replaced) {
      if (!parent) {
        this.root = null
      } else {
        if (doubleBlack) {
          this.fixDoubleBlack(deleted)
        }
        if (deleted.isLeftChild()) {
          parent.left = null
        } else {
          parent.right = null
        }
      }
      this.updateHeights(this.root)
      this._record()
      return
    }
    if (!deleted.left || !deleted.right) {
      if (!parent) {
        deleted.key = replaced.key
        this._record()
        deleted.left = deleted.right = null
      } else {
        if (deleted.isLeftChild()) {
          parent.left = replaced
        } else {
          parent.right = replaced
        }
        replaced.parent = parent
        if (doubleBlack) {
          this.fixDoubleBlack(replaced)
        } else {
          this._record()
          this.setBlack(replaced)
        }
      }
      this.updateHeights(this.root)
      this._record()
      return
    }

    if (replaced) {
      deleted.status &= 0xfff7
      replaced.status |= 8
      this.updateHeights(this.root)
    }
    const t = deleted.key
    deleted.key = replaced.key
    replaced.key = t
    this._record()
    this.doRemove(replaced)
  }

  isBlack(node) {
    return !this.isRed(node)
  }
  isRed(node) {
    return node && node.color === 'red'
  }
  setRed(node) {
    node.color = 'red'
  }
  setBlack(node) {
    node.color = 'black'
  }

  updateHeight(node) {
    if (!node) return
    node.height = Math.max(this.height(node.left), this.height(node.right)) + (node.color === 'red' ? 0 : 1)
  }
  updateHeights(node) {
    if (!node) {
      return
    }
    this.updateHeights(node.left)
    this.updateHeights(node.right)
    this.updateHeight(node)
  }
  height(node) {
    return (node === null || node === undefined) ? 0 : node.height
  }

  leftRotate(red) {
    const parent = red.parent
    const yellow = red.right
    const green = yellow.left
    red.status |= 1
    yellow.status |= 2
    if (green) {
      green.status |= 4
      green.parent = red
    }
    this.updateHeights(this.root)
    this._record()
    red.right = green
    red.parent = yellow
    yellow.left = red
    yellow.parent = parent
    if (parent == null) {
      this.root = yellow
    } else if (parent.left == red) {
      parent.left = yellow
    } else {
      parent.right = yellow
    }
    this.updateHeights(this.root)
    this._record()
    red.status &= 0xfffe
    yellow.status &= 0xfffd
    if (green) {
      green.status &= 0xfffb
    }
    this._record()
  }

  rightRotate(red) {
    const parent = red.parent
    const yellow = red.left
    const green = yellow.right
    red.status |= 1
    yellow.status |= 2
    if (green) {
      green.status |= 4
      green.parent = red
    }
    this.updateHeights(this.root)
    this._record()
    red.left = green
    red.parent = yellow
    yellow.right = red
    yellow.parent = parent
    if (parent == null) {
      this.root = yellow
    } else if (parent.left == red) {
      parent.left = yellow
    } else {
      parent.right = yellow
    }
    this.updateHeights(this.root)
    this._record()
    red.status &= 0xfffe
    yellow.status &= 0xfffd
    if (green) {
      green.status &= 0xfffb
    }
    this._record()
  }

  clone() {
    return this._cloneNode(this.root)
  }
  _cloneNode(node) {
    if (!node) return null
    return {
      key: node.key,
      color: node.color,
      height: node.height,
      status: node.status,
      left: this._cloneNode(node.left),
      right: this._cloneNode(node.right)
    }
  }
}
