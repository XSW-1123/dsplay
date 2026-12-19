/**
 * 算法可视化模块：isvalidbst98
 *
 * @module algorithms/leetcode/isvalidbst98.js
 * @category LeetCode
 * @description 生成「isvalidbst98」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

import { clone, buildTreeFromArray } from '@/core/helpers.js'
/**
 * isValidBST 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} root - 根节点
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function isValidBST(d, root, frameRenderer) {
  const tree = buildTreeFromArray(Array.isArray(root) ? root : [5, 1, 4, null, null, 3, 6])
  let valid = true
  const MIN = -Number.MAX_VALUE
  let prev = MIN
  d.add({ cloned: clone(tree), valid, msg: '开始验证' }, frameRenderer)
  isValid(tree)
  d.add({ cloned: clone(tree), valid, msg: valid ? '是有效BST' : '不是有效BST', done: true }, frameRenderer)

  function isValid(node) {
    if (!node) return true
    const a = isValid(node.left)
    if (!a) return false
    node.highlight = true
    const self = `${prev === MIN ? 'MIN' : prev} < ${node.key} ${prev >= node.key ? '失败' : '通过'}`
    d.add({ cloned: clone(tree), valid, msg: self }, frameRenderer)
    if (prev >= node.key) {
      valid = false
      node.status = 2
      return false
    }
    prev = node.key
    node.status = 1
    const b = isValid(node.right)
    d.add({ cloned: clone(tree), valid, msg: node.key + ' ' + (a && b ? '通过' : '失败') }, frameRenderer)
    return a && b
  }
}
