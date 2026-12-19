/**
 * 算法可视化模块：bstfrompreorder1008
 *
 * @module algorithms/leetcode/bstfrompreorder1008.js
 * @category LeetCode
 * @description 生成「bstfrompreorder1008」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

import { clone } from '@/core/helpers.js'
/**
 * bstFromPreorder 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} preorder - 输入参数
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function bstFromPreorder(d, preorder, frameRenderer) {
  const arr = Array.isArray(preorder) ? [...preorder] : [8,5,1,7,10,12]
  let idx = 0
  let root = null
  function build(parent, isLeft, min, max) {
    if (idx >= arr.length) return null
    const val = arr[idx]
    if (val < min || val > max) return null
    idx++
    const node = { txt: String(val), key: val, left: null, right: null, highlight: true }
    if (parent) {
      if (isLeft) parent.left = node
      else parent.right = node
    } else {
      root = node
    }
    d.add({ cloned: clone(root), msg: '插入 ' + val + ' (范围: ' + (min === -Infinity ? '-∞' : min) + '~' + (max === Infinity ? '∞' : max) + ')' }, frameRenderer)
    node.highlight = false
    node.status = 1
    build(node, true, min, val)
    d.add({ cloned: clone(root), msg: val + ' 左子树完成' }, frameRenderer)
    build(node, false, val, max)
    d.add({ cloned: clone(root), msg: val + ' 右子树完成' }, frameRenderer)
    return node
  }
  d.add({ cloned: null, msg: '开始构造BST' }, frameRenderer)
  build(null, false, -Infinity, Infinity)
  d.add({ cloned: clone(root), msg: '构造完成', done: true }, frameRenderer)
}
