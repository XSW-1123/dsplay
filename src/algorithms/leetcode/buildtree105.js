/**
 * 算法可视化模块：buildtree105
 *
 * @module algorithms/leetcode/buildtree105.js
 * @category LeetCode
 * @description 生成「buildtree105」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

import { clone } from '@/core/helpers.js'

class TreeNode {
  constructor(val) {
    this.key = val
    this.txt = String(val)
    this.status = 0
    this.highlight = false
    this.left = null
    this.right = null
  }
}

/**
 * buildTree 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} preorderData - 输入参数
 * @param {*} inorderData - 输入参数
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function buildTree(d, preorderData, inorderData, frameRenderer) {
  const preorder = Array.isArray(preorderData) ? [...preorderData] : [3, 9, 20, 15, 7]
  const inorder = Array.isArray(inorderData) ? [...inorderData] : [9, 3, 15, 20, 7]
  let preIdx = 0
  let root = null
  d.add({ cloned: null, preorder, inorder, preIdx: 0, inStart: 0, inEnd: inorder.length - 1, msg: `开始: preorder=[${preorder}], inorder=[${inorder}]`, done: false }, frameRenderer)

  function build(inStart, inEnd, depth) {
    if (inStart > inEnd || preIdx >= preorder.length) return null
    const rootVal = preorder[preIdx]
    d.add({ cloned: root ? clone(root) : null, preorder, inorder, preIdx, inStart, inEnd, msg: `preIdx=${preIdx}, 取根=${rootVal}, inorder区间[${inStart},${inEnd}]`, done: false, highlightPre: preIdx }, frameRenderer)
    preIdx++
    const node = new TreeNode(rootVal)
    node.highlight = true
    const inIdx = inorder.indexOf(rootVal, inStart, inEnd + 1)
    if (root === null && depth === 0) root = node
    d.add({ cloned: clone(root), preorder, inorder, preIdx: preIdx - 1, inStart, inEnd, inIdx, msg: `根${rootVal}在inorder位置${inIdx}，划分左右子树`, done: false, highlightIn: inIdx }, frameRenderer)
    node.left = build(inStart, inIdx - 1, depth + 1)
    if (node.left) {
      d.add({ cloned: clone(root), preorder, inorder, preIdx, msg: `${rootVal}.left = ${node.left.key}`, done: false }, frameRenderer)
    }
    node.right = build(inIdx + 1, inEnd, depth + 1)
    if (node.right) {
      d.add({ cloned: clone(root), preorder, inorder, preIdx, msg: `${rootVal}.right = ${node.right.key}`, done: false }, frameRenderer)
    }
    node.highlight = false
    return node
  }

  root = build(0, inorder.length - 1, 0)
  d.add({ cloned: clone(root), preorder, inorder, preIdx, msg: `构造完成`, done: true }, frameRenderer)
  return root
}
