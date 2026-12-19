/**
 * 算法可视化模块：bst
 *
 * @module algorithms/tree/bst.js
 * @category 树
 * @description 生成「bst」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

import { clone } from '@/core/helpers.js'

// status 位掩码：1=找到, 2=向左走, 4=向右走, 7=1|2|4找到, 8=前驱/后继标记

export class BST {
  constructor() {
    this.root = null
  }

  _clearStatus(node) {
    if (!node) return
    node.status = 0
    this._clearStatus(node.left)
    this._clearStatus(node.right)
  }

  _shift(n1Parent, n1, n2) {
    if (!n1Parent) {
      this.root = n2
    } else if (n1Parent.left === n1) {
      n1Parent.left = n2
    } else {
      n1Parent.right = n2
    }
  }

  // 静态插入（无动画，用于初始化）
  insert(key) {
    if (!this.root) {
      this.root = { txt: key, status: 0, left: null, right: null }
      return
    }
    let node = this.root
    while (true) {
      if (key < node.txt) {
        if (!node.left) { node.left = { txt: key, status: 0, left: null, right: null }; return }
        node = node.left
      } else if (key > node.txt) {
        if (!node.right) { node.right = { txt: key, status: 0, left: null, right: null }; return }
        node = node.right
      } else {
        return
      }
    }
  }

  // 查找动画 - 严格按资料 doGet 实现
  getAnimated(d, frameRenderer, key) {
    this._clearStatus(this.root)
    let node = this.root
    while (node != null) {
      if (key < node.txt) {
        node.status |= 2
        d.add({ cloned: clone(this.root) }, frameRenderer)
        node = node.left
      } else if (node.txt < key) {
        node.status |= 4
        d.add({ cloned: clone(this.root) }, frameRenderer)
        node = node.right
      } else {
        node.status |= 7
        d.add({ cloned: clone(this.root) }, frameRenderer)
        return node
      }
    }
    return null
  }

  // 插入动画 - 严格按资料 doPut 实现
  putAnimated(d, frameRenderer, key) {
    this._clearStatus(this.root)
    let node = this.root
    let parent = null
    while (node != null) {
      parent = node
      if (key < node.txt) {
        node.status |= 2
        d.add({ cloned: clone(this.root) }, frameRenderer)
        node = node.left
      } else if (node.txt < key) {
        node.status |= 4
        d.add({ cloned: clone(this.root) }, frameRenderer)
        node = node.right
      } else {
        node.status |= 7
        d.add({ cloned: clone(this.root) }, frameRenderer)
        return
      }
    }
    if (parent == null) {
      this.root = { txt: key, status: 0, left: null, right: null }
    } else if (parent.txt < key) {
      parent.right = { txt: key, status: 0, left: null, right: null }
    } else {
      parent.left = { txt: key, status: 0, left: null, right: null }
    }
    d.add({ cloned: clone(this.root) }, frameRenderer)
  }

  // 删除动画 - 严格按资料 doDelete 实现
  removeAnimated(d, frameRenderer, key) {
    this._clearStatus(this.root)
    let node = this.root
    let parent = null
    while (node != null) {
      if (key < node.txt) {
        node.status |= 2
        d.add({ cloned: clone(this.root) }, frameRenderer)
        parent = node
        node = node.left
      } else if (node.txt < key) {
        node.status |= 4
        d.add({ cloned: clone(this.root) }, frameRenderer)
        parent = node
        node = node.right
      } else {
        node.status |= 7
        d.add({ cloned: clone(this.root) }, frameRenderer)
        break
      }
    }
    if (node == null) return null
    if (!node.left) {
      this._shift(parent, node, node.right)
    } else if (!node.right) {
      this._shift(parent, node, node.left)
    } else {
      let sparent = node
      let s = node.right
      while (s.left) {
        sparent = s
        s = s.left
      }
      s.status |= 8
      d.add({ cloned: clone(this.root) }, frameRenderer)
      if (sparent !== node) {
        this._shift(sparent, s, s.right)
        s.right = node.right
        d.add({ cloned: clone(this.root) }, frameRenderer)
      }
      this._shift(parent, node, s)
      s.left = node.left
    }
    d.add({ cloned: clone(this.root) }, frameRenderer)
  }

  // 最小值动画 - 严格按资料 doMin 实现
  minAnimated(d, frameRenderer) {
    this._clearStatus(this.root)
    let node = this.root
    while (node.left != null) {
      node.status |= 2
      d.add({ cloned: clone(this.root) }, frameRenderer)
      node = node.left
    }
    node.status |= 7
    d.add({ cloned: clone(this.root) }, frameRenderer)
    return node.txt
  }

  // 最大值动画 - 严格按资料 doMax 实现
  maxAnimated(d, frameRenderer) {
    this._clearStatus(this.root)
    let node = this.root
    while (node.right != null) {
      node.status |= 4
      d.add({ cloned: clone(this.root) }, frameRenderer)
      node = node.right
    }
    node.status |= 7
    d.add({ cloned: clone(this.root) }, frameRenderer)
    return node.txt
  }

  // 前驱动画 - 严格按资料 doPredecessor 实现
  predecessorAnimated(d, frameRenderer, key) {
    this._clearStatus(this.root)
    let ancestorFromLeft = null
    let p = this.root
    while (p) {
      if (key < p.txt) {
        p.status |= 2
        p = p.left
        d.add({ cloned: clone(this.root), ancestorFromLeft: ancestorFromLeft ? ancestorFromLeft.txt : '' }, frameRenderer)
      } else if (p.txt < key) {
        ancestorFromLeft = p
        p.status |= 4
        p = p.right
        d.add({ cloned: clone(this.root), ancestorFromLeft: ancestorFromLeft ? ancestorFromLeft.txt : '' }, frameRenderer)
      } else {
        break
      }
    }
    if (!p) return
    p.status |= 7
    d.add({ cloned: clone(this.root), ancestorFromLeft: ancestorFromLeft ? ancestorFromLeft.txt : '' }, frameRenderer)
    if (p.left) {
      let successor = p.left
      while (successor.right != null) {
        successor = successor.right
      }
      successor.status |= 8
      d.add({ cloned: clone(this.root) }, frameRenderer)
      return successor
    }
    if (ancestorFromLeft) {
      ancestorFromLeft.status |= 8
      d.add({ cloned: clone(this.root) }, frameRenderer)
      return ancestorFromLeft
    }
    return null
  }

  // 后继动画 - 严格按资料 doSuccessor 实现
  successorAnimated(d, frameRenderer, key) {
    this._clearStatus(this.root)
    let ancestorFromRight = null
    let p = this.root
    while (p) {
      if (key < p.txt) {
        ancestorFromRight = p
        p.status |= 2
        p = p.left
        d.add({ cloned: clone(this.root), ancestorFromRight: ancestorFromRight ? ancestorFromRight.txt : '' }, frameRenderer)
      } else if (p.txt < key) {
        p.status |= 4
        p = p.right
        d.add({ cloned: clone(this.root), ancestorFromRight: ancestorFromRight ? ancestorFromRight.txt : '' }, frameRenderer)
      } else {
        break
      }
    }
    if (!p) return
    p.status |= 7
    d.add({ cloned: clone(this.root), ancestorFromRight: ancestorFromRight ? ancestorFromRight.txt : '' }, frameRenderer)
    if (p.right) {
      let successor = p.right
      while (successor.left != null) {
        successor = successor.left
      }
      successor.status |= 8
      d.add({ cloned: clone(this.root) }, frameRenderer)
      return successor
    }
    if (ancestorFromRight) {
      ancestorFromRight.status |= 8
      d.add({ cloned: clone(this.root) }, frameRenderer)
      return ancestorFromRight
    }
    return null
  }

  clone() {
    return clone(this.root)
  }
}
