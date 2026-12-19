/**
 * 算法可视化模块：issymmetric101
 *
 * @module algorithms/leetcode/issymmetric101.js
 * @category LeetCode
 * @description 生成「issymmetric101」算法的可视化帧序列。本模块为纯逻辑层，仅按算法步骤
 *   向 Draw 帧引擎追加帧（d.add(...)）；具体绘制由 core/arrayRenderers.js 或对应渲染器完成。
 *   由 useAlgorithmOps 按算法 key 动态 import 后调用。
 * @output 帧经 Draw 渲染为画布动画；时间/空间复杂度见 src/data/algorithmMeta.js 的 COMPLEXITY。
 * @see 配置见 src/data/menu.js 的 algorithmConfigs；操作入口见 src/composables/useAlgorithmOps.js
 */

import { clone, buildTreeFromArray } from '@/core/helpers.js'
/**
 * isSymmetric 帧生成器
 * @param {Object} d - Draw 帧引擎实例，调用 d.add(frame, renderer) 追加一帧
 * @param {*} root - 根节点
 * @param {*} frameRenderer - 输入参数
 * @returns {void} 无返回值，结果通过 d 追加的帧体现
 */
export function isSymmetric(d, root, frameRenderer) {
  const tree = buildTreeFromArray(Array.isArray(root) ? root : [1,2,2,3,4,4,3])
  let symmetric = true
  function check(a, b) {
    if (!a && !b) return true
    if (!a || !b) { symmetric = false; return false }
    a.highlight = true; b.highlight = true
    d.add({ cloned: clone(tree), symmetric, msg: '比较 ' + a.key + ' 和 ' + b.key }, frameRenderer)
    if (a.key !== b.key) { symmetric = false; a.status = 2; b.status = 2; d.add({ cloned: clone(tree), symmetric, msg: a.key + ' != ' + b.key }, frameRenderer); return false }
    a.status = 1; b.status = 1
    return check(a.left, b.right) && check(a.right, b.left)
  }
  d.add({ cloned: clone(tree), symmetric, msg: '开始检查对称性' }, frameRenderer)
  check(tree.left, tree.right)
  d.add({ cloned: clone(tree), symmetric, msg: symmetric ? '是对称树' : '不是对称树', done: true }, frameRenderer)
}
