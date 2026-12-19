/**
 * 算法可视化模块：binary
 *
 * @module algorithms/tree/binary.js
 * @category 树
 * @description 生成「binary」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

import { clone } from '@/core/helpers.js'

/**
 * buildBinaryTree 帧生成器
 * @param {*} array - 输入数组
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function buildBinaryTree(array) {
  const newArray = array.map(e => (e && e !== 'n' ? { txt: String(e), status: 0, left: null, right: null } : null))
  const size = array.length
  for (let i = size - 1; i > 0; i--) {
    const pi = (i - 1) >> 1
    const parent = newArray[pi]
    if (parent != null && newArray[i] != null) {
      const left = 2 * pi + 1
      const right = left + 1
      if (left === i) parent.left = newArray[i]
      if (right === i) parent.right = newArray[i]
    }
  }
  return newArray[0]
}

/**
 * preOrder 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} root - 根节点
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function preOrder(d, root, frameRenderer) {
  if (!root) return
  root.status |= 1
  d.add({ cloned: clone(root) }, frameRenderer)
  preOrder(d, root.left, frameRenderer)
  root.status |= 2
  d.add({ cloned: clone(root) }, frameRenderer)
  preOrder(d, root.right, frameRenderer)
  root.status |= 4
  d.add({ cloned: clone(root) }, frameRenderer)
}

/**
 * inOrder 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} root - 根节点
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function inOrder(d, root, frameRenderer) {
  if (!root) return
  inOrder(d, root.left, frameRenderer)
  root.status |= 2
  d.add({ cloned: clone(root) }, frameRenderer)
  root.status |= 1
  d.add({ cloned: clone(root) }, frameRenderer)
  inOrder(d, root.right, frameRenderer)
  root.status |= 4
  d.add({ cloned: clone(root) }, frameRenderer)
}

/**
 * postOrder 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} root - 根节点
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function postOrder(d, root, frameRenderer) {
  if (!root) return
  postOrder(d, root.left, frameRenderer)
  root.status |= 2
  d.add({ cloned: clone(root) }, frameRenderer)
  postOrder(d, root.right, frameRenderer)
  root.status |= 4
  d.add({ cloned: clone(root) }, frameRenderer)
  root.status |= 1
  d.add({ cloned: clone(root) }, frameRenderer)
}

/**
 * clearStatus 帧生成器
 * @param {*} node - 当前节点
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function clearStatus(node) {
  if (!node) return
  node.status = 0
  clearStatus(node.left)
  clearStatus(node.right)
}

// ========== 非递归遍历（栈实现）- 严格对齐 资料/tree_binary2.html ==========
// frame 数据: { cloned, array(栈中文本), curr, left, right, pop }

/**
 * preOrderNonRec 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} root - 根节点
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function preOrderNonRec(d, root, frameRenderer) {
  if (!root) return
  const stack = []
  let curr = root
  let left = null
  let right = null
  while (stack.length > 0 || curr != null) {
    d.add({ cloned: clone(root), array: stack.map(e => e.txt), curr: curr ? curr.txt : 'null', left, right }, frameRenderer)
    if (curr) {
      stack.push(curr)
      curr.status |= 1
      d.add({ cloned: clone(root), array: stack.map(e => e.txt), curr: curr ? curr.txt : 'null' }, frameRenderer)
      left = curr.txt
      right = null
      curr = curr.left
    } else {
      const pop = stack.pop()
      curr = pop.right
      left = null
      right = pop.txt
    }
  }
  d.add({ cloned: clone(root), array: stack.map(e => e.txt), curr: curr ? curr.txt : 'null', left, right }, frameRenderer)
  d.add({ cloned: clone(root), array: stack.map(e => e.txt), curr: curr ? curr.txt : 'null' }, frameRenderer)
}

/**
 * inOrderNonRec 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} root - 根节点
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function inOrderNonRec(d, root, frameRenderer) {
  if (!root) return
  const stack = []
  let curr = root
  let left = null
  let right = null
  while (stack.length > 0 || curr != null) {
    d.add({ cloned: clone(root), array: stack.map(e => e.txt), curr: curr ? curr.txt : 'null', left, right }, frameRenderer)
    if (curr) {
      stack.push(curr)
      left = curr.txt
      right = null
      curr = curr.left
    } else {
      const pop = stack.pop()
      pop.status |= 1
      d.add({ cloned: clone(root), array: stack.map(e => e.txt), curr: curr ? curr.txt : 'null' }, frameRenderer)
      curr = pop.right
      left = null
      right = pop.txt
    }
  }
  d.add({ cloned: clone(root), array: stack.map(e => e.txt), curr: curr ? curr.txt : 'null', left, right }, frameRenderer)
  d.add({ cloned: clone(root), array: stack.map(e => e.txt), curr: curr ? curr.txt : 'null' }, frameRenderer)
}

/**
 * postOrderNonRec 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} root - 根节点
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function postOrderNonRec(d, root, frameRenderer) {
  if (!root) return
  const stack = []
  let curr = root
  let pop = null
  let left = null
  let right = null
  while (stack.length > 0 || curr != null) {
    d.add({ cloned: clone(root), array: stack.map(e => e.txt), curr: curr ? curr.txt : 'null', left, right, pop: pop ? pop.txt : 'null' }, frameRenderer)
    if (curr) {
      stack.push(curr)
      left = curr.txt
      right = null
      curr = curr.left
    } else {
      const peek = stack[stack.length - 1]
      left = null
      right = peek.txt
      if (peek.right && peek.right != pop) {
        curr = peek.right
      } else {
        d.add({ cloned: clone(root), array: stack.map(e => e.txt), curr: curr ? curr.txt : 'null', left, right, pop: pop ? pop.txt : 'null' }, frameRenderer)
        right = null
        pop = stack.pop()
        pop.status |= 1
      }
    }
  }
  d.add({ cloned: clone(root), array: stack.map(e => e.txt), curr: curr ? curr.txt : 'null', pop: pop ? pop.txt : 'null' }, frameRenderer)
}